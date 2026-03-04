import { action, internalMutation, internalQuery, mutation, query } from '@/convex/_generated/server';
import { Operator } from '@/core/operator';
import { Problem } from '@/core/types';
import { evaluateExpression } from '@/utils/expression';
import { generateProblems } from '@/utils/generateProblems';
import { v } from 'convex/values';
import { internal } from './_generated/api';
import { getUserByClerkId } from '@/lib/getUser';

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
  args: { uid: v.string() },
  handler: async (ctx, { uid }) => {
    const existing = await ctx.db
      .query('queue')
      .withIndex('by_user', (q) => q.eq('userId', uid))
      .unique();
    return !!existing;
  }
});

export const addToQueue = internalMutation({
  args: { userId: v.string(), username: v.string(), mode: v.string() },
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

    // generate questions
    const problems: Problem[] = generateProblems(Operator.ADD, 1, 100, 20);
    const questions = problems.map(p => ({ 
      expression: p.expression, 
      answer: evaluateExpression(p.expression) ?? 0,
    }));

    // create battle
    const battleId = await ctx.db.insert('battles', {
      mode,
      status: 'active',
      player1: {
        id: p1.userId,
        username: p1.username,
        score: 0,
      },
      player2: {
        id: p2.userId,
        username: p2.username,
        score: 0,
      },
      questions: questions,
      currentQuestionIndex: 0,
    });
    
    return battleId;
  }
});

export const joinQueue = action({
  args: { mode: v.string() },
  handler: async (ctx, { mode }) => {
    // verify auth
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error('Unauthenticated');
    
    // get user
    const clerkUid = identity.subject;
    const user = await getUserByClerkId(clerkUid);
    if (!user) return { success: false, error: 'User not found.' };

    // check if already in queue
    const alreadyInQueue = await ctx.runQuery(internal.queue.isInQueue, { uid: user.id });
    if (alreadyInQueue) return { success: false, message: 'Already in queue' };

    // add to queue
    const battleId = await ctx.runMutation(internal.queue.addToQueue, { userId: user.id, username: user.username, mode });
      
      return { success: true, matched: true, battleId };
    }

    return { success: true, matched: false };
  },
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

    if (existing) {
      await ctx.db.delete(existing._id);
    }

    return { success: true };
  },
});
