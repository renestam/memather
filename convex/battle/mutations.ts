import { v } from 'convex/values';
import { internalMutation, mutation } from '../_generated/server';
import { getActiveBattleByUid } from './helpers';
import { Problem } from '@/core/types';
import { BATTLE_QUICKFIRE_ROUNDS } from '@/core/config';
import { Operator } from '@/core/operator';
import { evaluateExpression } from '@/utils/expression';
import { generateProblems } from '@/utils/generateProblems';

export const finishBattle = internalMutation({
  args: { battleId: v.id('battles') },
  handler: async (ctx, { battleId }) => {
    const battle = await ctx.db.get(battleId);
    if (!battle || battle.status === 'finished') return;

    // player with highest score wins
    const winnerId = battle.player1.score > battle.player2.score 
      ? battle.player1.id
      : battle.player2.id;

    await ctx.db.patch(battleId, { status: 'finished', winnerId });
  },
});

export const leaveBattle = mutation({
  handler: async (ctx) => {
    // auth check
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error('Unauthenticated');
    const userId = identity.subject;

    // fetch the latest battle
    const battle = await getActiveBattleByUid(ctx, userId);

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

    // fetch battle
    const battle = await getActiveBattleByUid(ctx, userId);
    if (!battle) return { success: false, reason: 'No active battle found' };

    // create copy of player object
    const isPlayer1 = battle.player1.id == userId;
    const updatedPlayer = { ...(isPlayer1 ? battle.player1 : battle.player2) }; // copy player object

    // answer calculations
    const lastIdx = updatedPlayer.answers.length - 1;
    const answeredLastCorrectly = 
      updatedPlayer.answers[lastIdx][updatedPlayer.answers[lastIdx].length ?? 0].text === 
      battle.questions[lastIdx].answer;

    const currentQuestion = battle.questions[
      answeredLastCorrectly ? updatedPlayer.answers.length : lastIdx
    ];
    const answeredCorrectly = args.answer === `${currentQuestion.answer}`;
    
    // MODE: SURVIVAL
    if (battle.mode == 'survival') {
      // generate more questions
      let updatedQuestions;
      if (updatedPlayer.answers.length > battle.questions.length - 2) {
        const problems: Problem[] = generateProblems(Operator.ADD, 1, 100, BATTLE_QUICKFIRE_ROUNDS);
        const questions = problems.map(p => ({ 
          expression: p.expression, 
          answer: evaluateExpression(p.expression)?.toString() ?? '0',
        }));
        updatedQuestions = [...battle.questions, ...questions];
      }

      // update player stats
      if (!answeredCorrectly) updatedPlayer.strikes++;
      else updatedPlayer.score++;

      // update db record
      await ctx.db.patch(battle._id, {
        questions: updatedQuestions,
        [isPlayer1 ? 'player1' : 'player2']: updatedPlayer,
      });
    }

    // MODE: QUICKFIRE
    else {
      // user has already answered this round
      if (battle.firstToRespondId == userId) {
        return { success: false, error: 'User has already answered this round.'};
      }

      const nextQuestionIndex = battle.currentQuestionIndex + 1;
      const questionsRemain = nextQuestionIndex < battle.questions.length;


      // update db record
      await ctx.db.patch(battle._id, {
        status: questionsRemain ? 'active' : 'finished',
        currentQuestionIndex: nextQuestionIndex,
        [isPlayer1 ? 'player1' : 'player2']: updatedPlayer,
      });
    }

    return { success: true };
  },
});
