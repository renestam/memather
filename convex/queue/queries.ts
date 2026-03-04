import { internalQuery, query } from '@/convex/_generated/server';
import { v } from 'convex/values';

export const getQueueEntry = query({
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) return null;

    return await ctx.db
      .query('queue')
      .withIndex('by_user', (q) => q.eq('userId', identity.subject))
      .unique();
  },
});

export const isInQueue = internalQuery({
  args: { userId: v.string() },
  handler: async (ctx, { userId }) => {
    const existing = await ctx.db
      .query('queue')
      .withIndex('by_user', (q) => q.eq('userId', userId))
      .unique();
    return !!existing;
  }
});
