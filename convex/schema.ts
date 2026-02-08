import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  battles: defineTable({
    value: v.object({
      mode: v.string(),
      player1Id: v.string(),
      player2Id: v.string(),
      player1Score: v.number(),
      player2Score: v.number(),
      currentQuestion: v.optional(v.string()),
      state: v.union(
        v.literal("waiting"),
        v.literal("active"),
        v.literal("finished")
      ),
      firstResponderId: v.optional(v.string()),
      createdAt: v.number(),
    }),
  }),
  queue: defineTable({
    value: v.object({
      userId: v.string(),
      createdAt: v.number(),
    }),
  }),
});
