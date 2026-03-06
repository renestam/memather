import { v } from 'convex/values';
import { internalMutation, mutation } from '../_generated/server';

export const finishBattle = internalMutation({
  args: { battleId: v.id('battles') },
  handler: async (ctx, { battleId }) => {
    const battle = await ctx.db.get(battleId);
    if (!battle || battle.status === 'finished') return;

    await ctx.db.patch(battleId, { 
      status: 'finished',
      winnerId: battle.player1.id // **CHANGE THIS!**
    });
  },
});

export const leaveBattle = mutation({
  handler: async (ctx) => {
    // auth check
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error('Unauthenticated');
    const userId = identity.subject;

    // fetch the latest battle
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

    if (!battle) return { success: true };

    // update 'hasLeft' field in battle
    const isPlayer1 = battle.player1.id == userId;

    const updatedPlayer = { ...(isPlayer1 ? battle.player1 : battle.player2) }
    updatedPlayer.hasLeft = true;

    await ctx.db.patch(battle._id, {
      [isPlayer1 ? 'player1' : 'player2']: updatedPlayer,
    });

    return { success: true };
  },
});

export const submitAnswer = mutation({
  args: { answer: v.string() },
  handler: async (ctx, args) => {
    // auth check
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error('Unauthenticated');
    const userId = identity.subject;

    // fetch battle (parallel check)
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

    if (!battle) return { success: false, reason: 'No active battle found' };

    const isPlayer1 = battle.player1.id == userId;
    const updatedPlayer = { ...(isPlayer1 ? battle.player1 : battle.player2) };
    
    // MODE: SURVIVAL
    if (battle.mode == 'survival') {
      // logic Calculations
      const currentQuestion = battle.questions[battle.currentQuestionIndex];
      const answeredCorrectly = args.answer === `${currentQuestion.answer}`;
      
      const isSecondToRespond = !!battle.firstToRespondId;
      const nextQuestionIndex = (battle.mode === 'survival' && isSecondToRespond)
        ? battle.currentQuestionIndex + 1
        : battle.currentQuestionIndex;

      const questionsRemain = nextQuestionIndex < battle.questions.length;

      // update the CLONED player object properties
      updatedPlayer.answerCount = updatedPlayer.answerCount + 1;
      if (answeredCorrectly) {
        updatedPlayer.score = updatedPlayer.score + 1;
      }

      // patch the whole player object
      // this replaces the old player1 or player2 with our updated version
      await ctx.db.patch(battle._id, {
        status: questionsRemain ? 'active' : 'finished',
        currentQuestionIndex: nextQuestionIndex,
        firstToRespondId: isSecondToRespond ? undefined : userId,
        
        // pass the actual object here, not a string path
        [isPlayer1 ? 'player1' : 'player2']: updatedPlayer,
      });
    }

    // MODE: QUICKFIRE
    else {
      // user has already answered this round
      if (battle.firstToRespondId == userId) {
        return { success: false, error: 'User has already answered this round.'};
      }
    }

    return { success: true };
  },
});
