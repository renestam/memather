import { query } from '../_generated/server';
import { ActiveBattleReturnData, ActivePlayerCounts } from './types';

export const getActivePlayerCounts = query({
  args: {},
  handler: async (ctx) => {
    const survivalBattles = await ctx.db
      .query('battles')
      .withIndex('by_status_mode', (q) => q.eq('status', 'active').eq('mode', 'survival'))
      .collect();

    const quickfireBattles = await ctx.db
      .query('battles')
      .withIndex('by_status_mode', (q) => q.eq('status', 'active').eq('mode', 'quickfire'))
      .collect();

    const queue = await ctx.db.query('queue').collect();
    const survivalQueueLength = queue.map(v => v.mode == 'survival').length;
    const quickfireQueueLength = queue.length - survivalQueueLength;

    return { 
      survival: survivalBattles.length * 2 + survivalQueueLength, 
      quickfire: quickfireBattles.length * 2 + quickfireQueueLength, 
    } as ActivePlayerCounts;
  },
});

export const getActiveBattle = query({
  args: {},
  handler: async (ctx) => {
    // auth check
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) return null;
    const userId = identity.subject;

    // select a battle that siu hasn't left
    const battle = await ctx.db
      .query('battles')
      .filter((q) =>
        q.or(
          q.and(
            q.eq(q.field('player1.id'), userId), 
            q.eq(q.field('player1.hasLeft'), false)
          ),
          q.and(
            q.eq(q.field('player2.id'), userId), 
            q.eq(q.field('player2.hasLeft'), false)
          ),
        )
      )
      .first();

    if (!battle) {
      return null;
    }

    const currentPlayer = battle.player1.id === userId ? battle.player1 : battle.player2;
    const opponentPlayer = battle.player2.id === userId ? battle.player1 : battle.player2;

    return {
      id: battle._id,
      mode: battle.mode,
      status: battle.status,
      startTime: battle._creationTime,
      myUsername: currentPlayer.username,
      opponentUsername: opponentPlayer.username,
      myScore: currentPlayer.score,
      opponentScore: opponentPlayer.score,
      myStrikes: 0,
      opponentStrikes: 0,
      currentQuestionIndex: battle.currentQuestionIndex,
      currentExpression: battle.questions[battle.currentQuestionIndex].expression,
      questionCount: battle.questions.length,
      isVictory: battle.winnerId == userId,
      isPlayer1: battle.player1.id == userId,
    } as ActiveBattleReturnData;
  },
});
