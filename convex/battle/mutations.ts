import { v } from "convex/values";
import { internalMutation, mutation } from "../_generated/server";

export const finishBattle = internalMutation({
  args: { battleId: v.id("battles") },
  handler: async (ctx, { battleId }) => {
    const battle = await ctx.db.get(battleId);
    if (!battle || battle.status === 'finished') return;

    await ctx.db.patch(battleId, { 
      status: 'finished',
      // also calculate the winner here
      winnerId: battle.player1.id
    });
  },
});

export const submitAnswer = mutation({
  args: { answer: v.string() },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error('Unauthenticated');
    const userId = identity.subject;

    // fetch battle (Parallel check)
    const [asPlayer1, asPlayer2] = await Promise.all([
      ctx.db.query('battles')
        .withIndex('by_p1_status', (q) => q.eq('player1.id', userId).eq('status', 'active'))
        .unique(),
      ctx.db.query('battles')
        .withIndex('by_p2_status', (q) => q.eq('player2.id', userId).eq('status', 'active'))
        .unique(),
    ]);

    const battle = asPlayer1 ?? asPlayer2;
    if (!battle) return { success: false, reason: 'No active battle found' };

    const isP1 = !!asPlayer1;
    
    // extract and CLONE the specific player object
    // use the spread operator to ensure we keep id and username
    const currentPlayer = isP1 ? { ...battle.player1 } : { ...battle.player2 };

    // logic Calculations
    const currentQuestion = battle.questions[battle.currentQuestionIndex];
    const answeredCorrectly = args.answer === `${currentQuestion.answer}`;
    
    const isSecondToRespond = !!battle.firstToRespondId;
    const nextQuestionIndex = (battle.mode === 'survival' && isSecondToRespond)
      ? battle.currentQuestionIndex + 1
      : battle.currentQuestionIndex;

    const questionsRemain = nextQuestionIndex < battle.questions.length;

    // update the CLONED player object properties
    currentPlayer.answerCount = currentPlayer.answerCount + 1;
    if (answeredCorrectly) {
      currentPlayer.score = currentPlayer.score + 1;
    }

    // patch the whole player object
    // this replaces the old player1 or player2 with our updated version
    await ctx.db.patch(battle._id, {
      status: questionsRemain ? 'active' : 'finished',
      currentQuestionIndex: nextQuestionIndex,
      firstToRespondId: isSecondToRespond ? undefined : userId,
      
      // pass the actual object here, not a string path
      [isP1 ? "player1" : "player2"]: currentPlayer,
    });

    return { success: true };
  },
});
