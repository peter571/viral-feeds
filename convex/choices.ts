import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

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
