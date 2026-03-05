import { query } from '../_generated/server';
import { ActiveBattleReturnData } from './types';

export const getActiveBattle = query({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) return null;

    const userId = identity.subject;

    // use the index to only look at active battles
    const battle = await ctx.db
      .query('battles')
      .withIndex('by_status', (q) => q.eq('status', 'active'))
      .filter((q) =>
        q.or(
          q.eq(q.field('player1.id'), userId),
          q.eq(q.field('player2.id'), userId)
        )
      )
      .first();

    if (!battle) {
      return null;
    }

    const currentPlayer = battle.player1.id === userId ? battle.player1 : battle.player2;
    const opponentPlayer = battle.player2.id === userId ? battle.player1 : battle.player2;

    return {
      mode: battle.mode,
      status: battle.status,
      startTime: battle._creationTime,
      myUsername: currentPlayer.username,
      opponentUsername: opponentPlayer.username,
      myScore: currentPlayer.score,
      opponentScore: opponentPlayer.score,
      currentQuestionIndex: battle.currentQuestionIndex,
      currentExpression: battle.questions[battle.currentQuestionIndex].expression,
      questionCount: battle.questions.length,
    } as ActiveBattleReturnData;
  },
});