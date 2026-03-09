import { internalMutation, mutation } from '@/convex/_generated/server';
import { v } from 'convex/values';
import { internal } from '../_generated/api';

export const addToQueue = internalMutation({
  args: { userId: v.string(), username: v.string(), mode: v.union(v.literal('survival'), v.literal('quickfire')) },
  handler: async (ctx, { userId, username, mode }) => {
    await ctx.db.insert('queue', { userId, mode, username });

    // find the oldest 2 players for the specific mode
    const queuePlayers = await ctx.db
      .query('queue')
      .withIndex('by_mode', (q) => q.eq('mode', mode))
      .order('asc')
      .take(2);

    if (queuePlayers.length < 2) {
      return null;
    }

    const [p1, p2] = queuePlayers;

    // queue cleanup
    await ctx.db.delete(p1._id);
    await ctx.db.delete(p2._id);

    const battleId = await ctx.runMutation(
      internal.battle.mutations.createBattle, 
      { mode, p1, p2 }
    ) as string;
    
    return battleId;
  }
});

export const leaveQueue = mutation({
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error('Unauthenticated');

    const userId = identity.subject;

    // find the entry for this user
    const existing = await ctx.db
      .query('queue')
      .withIndex('by_user', (q) => q.eq('userId', userId))
      .unique();

    // delete user's queue entry
    if (existing) {
      await ctx.db.delete(existing._id);
    }

    return { success: true };
  },
});
