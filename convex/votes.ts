import { getAuthUserId } from "@convex-dev/auth/server";
import { v } from "convex/values";
import type { Id } from "./_generated/dataModel";
import { mutation, query } from "./_generated/server";

export const recordVote = mutation({
  args: {
    choiceId: v.id("choices"),
    userId: v.optional(v.id("users")),
    sessionId: v.optional(v.string()),
    votedOption: v.union(v.literal("A"), v.literal("B")),
    deviceFingerprint: v.optional(v.string()),
    ipAddress: v.optional(v.string()),
    userAgent: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    // Check if user already voted on this choice (prevent duplicates)
    if (args.userId) {
      const existingVote = await ctx.db
        .query("votes")
        .withIndex("by_user_choice", (q) =>
          q.eq("userId", args.userId).eq("choiceId", args.choiceId),
        )
        .first();

      if (existingVote) {
        throw new Error("User has already voted on this choice");
      }
    }

    // Record the vote
    const voteId = await ctx.db.insert("votes", {
      choiceId: args.choiceId,
      userId: args.userId,
      sessionId: args.sessionId,
      votedOption: args.votedOption,
      deviceFingerprint: args.deviceFingerprint,
      ipAddress: args.ipAddress,
      userAgent: args.userAgent,
      createdAt: Date.now(),
    });

    // Update choice vote counts
    const choice = await ctx.db.get(args.choiceId);
    if (!choice) throw new Error("Choice not found");

    const updatedChoice =
      args.votedOption === "A"
        ? {
            votesForA: choice.votesForA + 1,
            totalVotes: choice.totalVotes + 1,
          }
        : {
            votesForB: choice.votesForB + 1,
            totalVotes: choice.totalVotes + 1,
          };

    await ctx.db.patch(args.choiceId, {
      ...updatedChoice,
      lastResultComputedAt: Date.now(),
    });

    // Update user vote count
    if (args.userId) {
      const user = await ctx.db.get(args.userId);
      if (user) {
        await ctx.db.patch(args.userId, {});
      }
    }

    return voteId;
  },
});

export const getChoiceResults = query({
  args: {
    choiceId: v.id("choices"),
  },
  handler: async (ctx, args) => {
    const choice = await ctx.db.get(args.choiceId);
    if (!choice) return null;

    const percentageA =
      choice.totalVotes === 0
        ? 50
        : Math.round((choice.votesForA / choice.totalVotes) * 100);
    const percentageB = 100 - percentageA;

    return {
      id: choice._id,
      optionA: choice.optionA,
      optionB: choice.optionB,
      votesA: choice.votesForA,
      votesB: choice.votesForB,
      totalVotes: choice.totalVotes,
      percentageA,
      percentageB,
      category: choice.category,
    };
  },
});

export const getMyVoteForChoice = query({
  args: { choiceId: v.id("choices") },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return null;
    const vote = await ctx.db
      .query("votes")
      .withIndex("by_user_choice", (q) =>
        q.eq("userId", userId).eq("choiceId", args.choiceId),
      )
      .first();
    return vote?.votedOption ?? null;
  },
});

export const getUserVotes = query({
  args: {
    userId: v.id("users"),
  },
  handler: async (ctx, args) => {
    const votes = await ctx.db
      .query("votes")
      .withIndex("by_user", (q) => q.eq("userId", args.userId))
      .collect();

    return votes;
  },
});

function resultLabel(pct: number): string {
  if (pct >= 70) return "MAJOR";
  if (pct <= 30 && pct >= 15) return "MINORITY";
  if (pct < 15) return "RARE";
  if (pct >= 45 && pct <= 55) return "SPLIT";
  return pct > 50 ? "MAJOR" : "MINORITY";
}

export const getVotedChoicesWithResults = query({
  args: { userId: v.id("users") },
  handler: async (ctx, args) => {
    const votes = await ctx.db
      .query("votes")
      .withIndex("by_user", (q) => q.eq("userId", args.userId))
      .collect();
    votes.sort((a, b) => b.createdAt - a.createdAt);

    const items: {
      choiceId: Id<"choices">;
      optionA: string;
      optionB: string;
      votedOption: "A" | "B";
      pct: number;
      label: string;
    }[] = [];

    for (const vote of votes) {
      const choice = await ctx.db.get(vote.choiceId);
      if (!choice) continue;
      const total = choice.totalVotes;
      const pctA =
        total === 0 ? 50 : Math.round((choice.votesForA / total) * 100);
      const pct = vote.votedOption === "A" ? pctA : 100 - pctA;
      items.push({
        choiceId: vote.choiceId,
        optionA: choice.optionA,
        optionB: choice.optionB,
        votedOption: vote.votedOption,
        pct,
        label: resultLabel(pct),
      });
    }

    return items;
  },
});
