import { v } from "convex/values";
import { mutation } from "../_generated/server";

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