import { getAuthUserId } from "@convex-dev/auth/server";
import { paginationOptsValidator } from "convex/server";
import { v } from "convex/values";
import type { Id } from "./_generated/dataModel";
import { mutation, query } from "./_generated/server";

const FEED_PAGE_SIZE = 10;
const FEED_OVER_FETCH = 30;

export const listFeedPage = query({
  args: { paginationOpts: paginationOptsValidator },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    const votedChoiceIds = new Set<Id<"choices">>();
    if (userId) {
      const votes = await ctx.db
        .query("votes")
        .withIndex("by_user", (q) => q.eq("userId", userId))
        .collect();
      votes.forEach((vote) => votedChoiceIds.add(vote.choiceId));
    }

    const result = await ctx.db
      .query("choices")
      .withIndex("by_active", (q) => q.eq("isActive", true))
      .order("desc")
      .paginate({
        cursor: args.paginationOpts.cursor,
        numItems: FEED_OVER_FETCH,
      });

    const unvoted = result.page.filter((c) => !votedChoiceIds.has(c._id));
    const page = unvoted.slice(0, FEED_PAGE_SIZE).map((choice) => ({
      id: choice._id,
      category: choice.category,
      question: `${choice.optionA} or ${choice.optionB}?`,
      pollId: choice._id,
      optionA: choice.optionA,
      optionB: choice.optionB,
    }));

    return {
      page,
      continueCursor: result.continueCursor,
      isDone: result.isDone,
    };
  },
});

export const getNextChoices = query({
  args: {
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const limit = args.limit || 10;

    const choices = await ctx.db
      .query("choices")
      .withIndex("by_active", (q) => q.eq("isActive", true))
      .order("desc")
      .take(limit);

    return choices.map((choice) => ({
      id: choice._id,
      optionA: choice.optionA,
      optionB: choice.optionB,
      category: choice.category,
      votesA: choice.votesForA,
      votesB: choice.votesForB,
      totalVotes: choice.totalVotes,
    }));
  },
});

export const getChoicesByCategory = query({
  args: {
    category: v.union(
      v.literal("identity"),
      v.literal("lifestyle"),
      v.literal("taste"),
      v.literal("fun"),
    ),
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const limit = args.limit || 10;

    const choices = await ctx.db
      .query("choices")
      .withIndex("by_category", (q) =>
        q.eq("category", args.category).eq("isActive", true),
      )
      .order("desc")
      .take(limit);

    return choices;
  },
});

export const createChoice = mutation({
  args: {
    question: v.string(),
    optionA: v.string(),
    optionB: v.string(),
    category: v.union(
      v.literal("identity"),
      v.literal("lifestyle"),
      v.literal("taste"),
      v.literal("fun"),
    ),
  },
  handler: async (ctx, args) => {
    const choiceId = await ctx.db.insert("choices", {
      question: args.question,
      optionA: args.optionA,
      optionB: args.optionB,
      category: args.category,
      isActive: true,
      votesForA: 0,
      votesForB: 0,
      totalVotes: 0,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });

    return choiceId;
  },
});
