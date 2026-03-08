import { internalMutation, mutation } from '@/convex/_generated/server';
import { Operator } from '@/core/operator';
import { BattleMode, Problem } from '@/core/types';
import { evaluateExpression } from '@/utils/expression';
import { generateProblems } from '@/utils/generateProblems';
import { v } from 'convex/values';
import { internal } from '../_generated/api';
import { BATTLE_QUICKFIRE_ROUNDS, BATTLE_SURVIVAL_TIMER_SECONDS } from '@/core/config';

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

    // generate questions
    const problems: Problem[] = generateProblems(Operator.ADD, 1, 100, BATTLE_QUICKFIRE_ROUNDS);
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
        answerCount: 0,
        score: 0,
        strikes: 0,
        hasLeft: false,
      },
      player2: {
        id: p2.userId,
        username: p2.username,
        answerCount: 0,
        score: 0,
        strikes: 0,
        hasLeft: false,
      },
      questions: questions,
      currentQuestionIndex: 0,
    });

    // schedule finish for survival battles
    if (mode == 'survival') {
      const durationMs = BATTLE_SURVIVAL_TIMER_SECONDS * 1000; 
      await ctx.scheduler.runAfter(durationMs, internal.battle.mutations.finishBattle, {
        battleId: battleId,
      });
    }
    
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
