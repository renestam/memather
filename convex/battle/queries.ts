import { query } from '../_generated/server';
import { ActiveBattleData, ActivePlayerCountsData } from './types';
import { getActiveBattleByUid } from './helpers';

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
    } as ActivePlayerCountsData;
  },
});

export const getActiveBattle = query({
  args: {},
  handler: async (ctx): Promise<ActiveBattleData | null> => {
    // auth check
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) return null;
    const userId = identity.subject;

    // select a battle that siu hasn't left
    const battle = await getActiveBattleByUid(ctx, userId);

    if (!battle) {
      return null;
    }

    const currentPlayer = battle.player1.id === userId ? battle.player1 : battle.player2;
    const opponentPlayer = battle.player2.id === userId ? battle.player1 : battle.player2;
    const roundWinner = battle.roundWinnerId ? (battle.roundWinnerId === battle.player1.id ? battle.player1 : battle.player2) : null;
    const battleWinner = battle.winnerId ? (battle.winnerId === battle.player1.id ? battle.player1 : battle.player2) : null;

    return {
      id: battle._id,
      mode: battle.mode,
      status: battle.status,
      startTime: battle._creationTime,
      myUsername: currentPlayer.username,
      opponentUsername: opponentPlayer.username,
      roundWinnerUsername: roundWinner?.username || '',
      battleWinnerUsername: battleWinner?.username || '',
      myScore: currentPlayer.score,
      opponentScore: opponentPlayer.score,
      myStrikes: currentPlayer.strikes,
      opponentStrikes: opponentPlayer.strikes,
      currentQuestionIndex: currentPlayer.currentQuestionIndex,
      lastSubmittedAt: currentPlayer.lastSubmittedAt ?? null,
      currentExpression: currentPlayer.currentQuestionIndex < battle.questions.length 
        ? battle.questions[currentPlayer.currentQuestionIndex].expression 
        : '',
      questionCount: battle.questions.length,
      isVictory: battle.winnerId == userId,
      isDraw: battle.winnerId === '#',
      isPlayer1: battle.player1.id == userId,
      isFinished: battle.status == 'finished' 
        || (currentPlayer.strikes >= 3 && opponentPlayer.strikes >= 3),
      isOutOfGuesses: currentPlayer.strikes >= 3,
      isCooldown: currentPlayer.hasCooldown,
      isRoundGap: !!battle.roundWinnerId,
    };
  },
});
