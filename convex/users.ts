import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const createOrUpdateUser = mutation({
  args: {
    email: v.optional(v.string()),
    authProvider: v.union(
      v.literal("email"),
      v.literal("apple"),
      v.literal("google"),
    ),
    authId: v.string(),
    username: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    // Check if user exists
    const existingUser = await ctx.db
      .query("users")
      .withIndex("by_authId", (q) =>
        q.eq("authProvider", args.authProvider).eq("authId", args.authId),
      )
      .first();

    if (existingUser) {
      // Update last login
      await ctx.db.patch(existingUser._id, {
        lastLoginAt: Date.now(),
        updatedAt: Date.now(),
      });
      return existingUser._id;
    }

    // Create new user
    const userId = await ctx.db.insert("users", {
      email: args.email,
      authProvider: args.authProvider,
      authId: args.authId,
      username: args.username,
      isActive: true,
      totalVotes: 0,
      profileCompleted: false,
      lastLoginAt: Date.now(),
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });

    // Create user profile
    await ctx.db.insert("userProfiles", {
      userId,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });

    // Create user vote stats
    await ctx.db.insert("userVoteStats", {
      userId,
      totalVotes: 0,
      majorityVotes: 0,
      minorityVotes: 0,
      identityVotes: 0,
      lifestyleVotes: 0,
      tasteVotes: 0,
      funVotes: 0,
      lastComputedAt: Date.now(),
    });

    return userId;
  },
});

export const getCurrentUser = query({
  args: {
    userId: v.id("users"),
  },
  handler: async (ctx, args) => {
    const user = await ctx.db.get(args.userId);
    return user;
  },
});

export const updateUserProfile = mutation({
  args: {
    userId: v.id("users"),
    displayName: v.optional(v.string()),
    avatarUrl: v.optional(v.string()),
    bio: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const { userId, ...profileData } = args;

    const profile = await ctx.db
      .query("userProfiles")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .first();

    if (!profile) {
      return await ctx.db.insert("userProfiles", {
        userId,
        ...profileData,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      });
    }

    await ctx.db.patch(profile._id, {
      ...profileData,
      updatedAt: Date.now(),
    });

    return profile._id;
  },
});

export const getUserStats = query({
  args: {
    userId: v.id("users"),
  },
  handler: async (ctx, args) => {
    const stats = await ctx.db
      .query("userVoteStats")
      .withIndex("by_user", (q) => q.eq("userId", args.userId))
      .first();

    return stats;
  },
});
