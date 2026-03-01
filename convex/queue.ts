import { mutation, query } from '@/convex/_generated/server';
import { Operator } from '@/core/operator';
import { Problem } from '@/core/types';
import { evaluateExpression } from '@/utils/expression';
import { generateProblems } from '@/utils/generateProblems';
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

export const joinQueue = mutation({
  args: { mode: v.string() },
  handler: async (ctx, { mode }) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error('Unauthenticated');
    
    const username = identity.preferredUsername ?? 'Unknown';
    const userId = identity.subject;
    const db = ctx.db;

    // check if already added to queue
    const existing = await db
      .query('queue')
      .withIndex('by_user', (q) => q.eq('userId', userId))
      .unique();

    if (existing) return { success: false, message: 'Already in queue' };

    // add to queue
    await db.insert('queue', { userId, mode, username });
    
    // find the oldest 2 players for the specific mode
    const queuePlayers = await db
      .query('queue')
      .withIndex('by_mode', (q) => q.eq('mode', mode))
      .order('asc')
      .take(2);

    if (queuePlayers.length >= 2) {
      const [p1, p2] = queuePlayers;

      // cleanup
      await db.delete(p1._id);
      await db.delete(p2._id);

      // generate questions
      const problems: Problem[] = generateProblems(Operator.ADD, 1, 100, 20);
      const questions = problems.map(p => ({ 
        expression: p.expression, 
        answer: evaluateExpression(p.expression) ?? 0,
      }));

      // create battle 
      const battleId = await db.insert('battles', {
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
