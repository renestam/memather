import { defineSchema, defineTable } from 'convex/server';
import { v } from 'convex/values';

export default defineSchema({
  battles: defineTable({
    mode: v.union(v.literal('survival'), v.literal('quickfire')),
    status: v.union(v.literal('active'), v.literal('finished')),
    player1: v.object({
      id: v.string(),
      username: v.string(),
      answers: v.array(v.array(v.object({ text: v.string(), time: v.number()}))),
      score: v.number(),
      strikes: v.number(),
      hasLeft: v.boolean(),
    }),
    player2: v.object({
      id: v.string(),
      username: v.string(),
      answers: v.array(v.array(v.object({ text: v.string(), time: v.number()}))),
      score: v.number(),
      strikes: v.number(),
      hasLeft: v.boolean(),
    }),
    firstToRespondId: v.optional(v.string()),
    winnerId: v.optional(v.string()),
    questions: v.array(
      v.object({
        expression: v.string(),
        answer: v.string(),
        winnerId: v.optional(v.string()),
      })
    ),
    currentQuestionIndex: v.number(),
  })
  .index('by_mode', ['mode'])
  .index('by_status', ['status'])
  .index('by_status_mode', ['status', 'mode'])
  .index("by_p1_status", ["player1.id", "player1.hasLeft"])
  .index("by_p2_status", ["player2.id", "player2.hasLeft"]),

  queue: defineTable({
    userId: v.string(),
    username: v.string(),
    mode: v.string(),
  })
  .index('by_user', ['userId'])
  .index('by_mode', ['mode']),
});
