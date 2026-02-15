import { defineSchema, defineTable } from 'convex/server';
import { v } from 'convex/values';

export default defineSchema({
  battles: defineTable({
    mode: v.string(),
    status: v.union(
      v.literal('waiting'),
      v.literal('active'),
      v.literal('finished')
    ),
    player1: v.object({
      id: v.string(),
      username: v.string(),
      score: v.number(),
    }),
    player2: v.object({
      id: v.string(),
      username: v.string(),
      score: v.number(),
    }),
    firstResponderId: v.optional(v.string()),
    questions: v.array(
      v.object({
        equation: v.string(), // "12 * 4"
        answer: v.number(),   // 48
        winnerId: v.optional(v.string()), // Who got it right?
      })
    ),
    currentQuestionIndex: v.number(), // 0, 1, 2...
  })
  .index('by_status', ['status'])
  .index("by_p1_status", ["player1.id", "status"])
  .index("by_p2_status", ["player2.id", "status"]),

  queue: defineTable({
    userId: v.string(),
    mode: v.string(),
  })
  .index('by_user', ['userId'])
  .index('by_mode', ['mode']),
});
