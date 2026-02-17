import { BattleMode } from '@/core/types';
import { mutation, query } from './_generated/server';
import { v } from 'convex/values';

export interface ActiveBattleReturnData {
  mode: BattleMode;
  status: 'active' | 'finished';
  myUsername: string;
  opponentUsername: string;
  currentQuestionIndex: number;
  questionCount: number;
  currentExpression: string;
}

export const getActiveBattle = query({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) return null;

    const userId = identity.subject;

    // use the index to only look at 'active' battles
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
      myUsername: currentPlayer.username,
      opponentUsername: opponentPlayer.username,
      currentQuestionIndex: battle.currentQuestionIndex,
      currentExpression: battle.questions[battle.currentQuestionIndex].expression,
      questionCount: battle.questions.length,
    } as ActiveBattleReturnData;
  },
});

export const submitAnswer = mutation({
  args: { answer: v.string() },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error('Unauthenticated');
    const userId = identity.subject;

    // run both queries in parallel
    const [asPlayer1, asPlayer2] = await Promise.all([
      ctx.db
        .query('battles')
        .withIndex('by_p1_status', (q) => 
          q.eq('player1.id', userId).eq('status', 'active')
        )
        .unique(),
      ctx.db
        .query('battles')
        .withIndex('by_p2_status', (q) => 
          q.eq('player2.id', userId).eq('status', 'active')
        )
        .unique(),
    ]);

    const battle = asPlayer1 ?? asPlayer2;

    if (!battle) {
      return { success: false, reason: 'No active battle found' };
    }

    const bothHaveAnswered = !!battle.firstToRespondId;
    const answeredCorrectly = args.answer === `${battle.questions[battle.currentQuestionIndex].answer}`;

    // go to next question
    if (battle.currentQuestionIndex + 1 < battle.questions.length) {
      ctx.db.patch('battles', battle._id, { 
        currentQuestionIndex: battle.currentQuestionIndex + 1,
      });
    }

    // finish battle
    else {

    }
    

    // if () {
    //   battle.player1.score++;
    // }

    if (bothHaveAnswered) {
      // both have answered - change index
      battle.currentQuestionIndex++;
    }

    return { success: true };
  },
});
