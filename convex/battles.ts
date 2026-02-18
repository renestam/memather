import { BattleMode } from '@/core/types';
import { mutation, query } from './_generated/server';
import { v } from 'convex/values';

export interface ActiveBattleReturnData {
  mode: BattleMode;
  status: 'active' | 'finished';
  myUsername: string;
  opponentUsername: string;
  myScore: number;
  opponentScore: number;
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
      myScore: currentPlayer.score,
      opponentScore: opponentPlayer.score,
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

    // update player
    const updatedPlayer = (id: string, score: number, username: string) => {
      return { 
        id, 
        score: id === userId && answeredCorrectly ? score + 1 : score, 
        username: username
      };
    };

    if (answeredCorrectly) {
      await ctx.db.patch('battles', battle._id, { 
        player1: updatedPlayer(battle.player1.id, battle.player1.score, battle.player1.username),
        player2: updatedPlayer(battle.player2.id, battle.player2.score, battle.player2.username),
      });
    }

    // update and wait for opponent
    if (!bothHaveAnswered) {
      await ctx.db.patch('battles', battle._id, { firstToRespondId: userId });
    } 
    
    // next step
    else {
      // go to next question
      if (battle.currentQuestionIndex + 1 < battle.questions.length) {
        await ctx.db.patch('battles', battle._id, { 
          currentQuestionIndex: battle.currentQuestionIndex + 1,
        });
      } 
      
      // finish battle
      else {
        await ctx.db.patch('battles', battle._id, { status: 'finished' });
      }
    }

    return { success: true };
  },
});
