import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    email: v.optional(v.string()),
    authProvider: v.union(
      v.literal("email"),
      v.literal("apple"),
      v.literal("google"),
    ),
    authId: v.string(),
    username: v.optional(v.string()),
    isActive: v.boolean(),
    lastLoginAt: v.optional(v.number()), // timestamp
    totalVotes: v.number(),
    profileCompleted: v.boolean(),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_email", ["email"])
    .index("by_authId", ["authProvider", "authId"])
    .index("by_created", ["createdAt"]),

  choices: defineTable({
    optionA: v.string(),
    optionB: v.string(),
    category: v.union(
      v.literal("identity"),
      v.literal("lifestyle"),
      v.literal("taste"),
      v.literal("fun"),
    ),
    isActive: v.boolean(),
    votesForA: v.number(),
    votesForB: v.number(),
    totalVotes: v.number(),
    lastResultComputedAt: v.optional(v.number()),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_active", ["isActive", "createdAt"])
    .index("by_category", ["category", "isActive"]),

  votes: defineTable({
    choiceId: v.id("choices"),
    userId: v.optional(v.id("users")),
    sessionId: v.optional(v.string()),
    votedOption: v.union(v.literal("A"), v.literal("B")),
    deviceFingerprint: v.optional(v.string()),
    ipAddress: v.optional(v.string()),
    userAgent: v.optional(v.string()),
    createdAt: v.number(),
  })
    .index("by_choice", ["choiceId"])
    .index("by_user", ["userId"])
    .index("by_user_choice", ["userId", "choiceId"])
    .index("by_session", ["sessionId"]),

  sessions: defineTable({
    deviceFingerprint: v.string(),
    expiresAt: v.number(),
    createdAt: v.number(),
    lastActivityAt: v.number(),
  })
    .index("by_device", ["deviceFingerprint"])
    .index("by_expires", ["expiresAt"]),

  userProfiles: defineTable({
    userId: v.id("users"),
    displayName: v.optional(v.string()),
    avatarUrl: v.optional(v.string()),
    bio: v.optional(v.string()),
    createdAt: v.number(),
    updatedAt: v.number(),
  }).index("by_user", ["userId"]),

  userVoteStats: defineTable({
    userId: v.id("users"),
    totalVotes: v.number(),
    majorityVotes: v.number(),
    minorityVotes: v.number(),
    identityVotes: v.number(),
    lifestyleVotes: v.number(),
    tasteVotes: v.number(),
    funVotes: v.number(),
    lastComputedAt: v.number(),
  }).index("by_user", ["userId"]),
});
