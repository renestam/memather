import { query } from '../_generated/server';
import { ActiveBattleReturnData } from './types';

export const getActiveBattle = query({
  args: {},
  handler: async (ctx) => {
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
      currentQuestionIndex: battle.currentQuestionIndex,
      currentExpression: battle.questions[battle.currentQuestionIndex].expression,
      questionCount: battle.questions.length,
      isVictory: battle.winnerId == userId,
      isPlayer1: battle.player1.id == userId,
    } as ActiveBattleReturnData;
  },
});
