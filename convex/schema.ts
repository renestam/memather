import { defineSchema, defineTable } from 'convex/server';
import { v } from 'convex/values';

export default defineSchema({
  battles: defineTable({
    mode: v.string(),
    player1Id: v.string(),
    player2Id: v.string(),
    player1Score: v.number(),
    player2Score: v.number(),
    currentQuestion: v.optional(v.string()),
    state: v.union(
      v.literal('waiting'),
      v.literal('active'),
      v.literal('finished')
    ),
    firstResponderId: v.optional(v.string()),
  })
  .index('by_state', ['state']),

  queue: defineTable({
    userId: v.string(),
    mode: v.string(),
  })
  .index('by_user', ['userId'])
  .index('by_mode', ['mode']),
});
