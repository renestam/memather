import { v } from 'convex/values';
import { internalMutation, mutation } from '../_generated/server';
import { getActiveBattleByUid } from './helpers';
import { BattleMode, Problem } from '@/core/types';
import { BATTLE_QUICKFIRE_ROUNDS, BATTLE_SURVIVAL_TIMER_SECONDS } from '@/core/config';
import { Operator } from '@/core/operator';
import { evaluateExpression } from '@/utils/expression';
import { generateProblems } from '@/utils/generateProblems';
import { internal } from '../_generated/api';

export const finishBattle = internalMutation({
  args: { battleId: v.id('battles') },
  handler: async (ctx, { battleId }) => {
    const battle = await ctx.db.get(battleId);
    if (!battle || battle.status === 'finished') return;

    // player with highest score wins (hashtag for draw)
    const scoreDif = battle.player1.score - battle.player2.score;
    const winnerId = scoreDif == 0 ? '#' : scoreDif > 0
      ? battle.player1.id
      : battle.player2.id;

    await ctx.db.patch(battleId, { status: 'finished', winnerId });
  },
});

export const createBattle = internalMutation({
  args: { mode: v.string(), p1: v.any(), p2: v.any() },
  handler: async (ctx, { mode, p1, p2 }): Promise<string> => {
    // generate questions
    const problems: Problem[] = generateProblems(Operator.ADD, 1, 100, BATTLE_QUICKFIRE_ROUNDS);
    const questions = problems.map(p => ({ 
      expression: p.expression, 
      answer: p.answer ?? '0',
    }));

    // create battle
    const battleId = await ctx.db.insert('battles', {
      mode: mode as BattleMode,
      status: 'active',
      player1: {
        id: p1.userId,
        username: p1.username,
        currentQuestionIndex: 0,
        answeredLastCorrectly: true,
        score: 0,
        strikes: 0,
        isActive: true,
      },
      player2: {
        id: p2.userId,
        username: p2.username,
        currentQuestionIndex: 0,
        answeredLastCorrectly: true,
        score: 0,
        strikes: 0,
        isActive: true,
      },
      questions: questions,
    });

    // schedule finish for survival battles
    if (mode == 'survival') {
      const durationMs = BATTLE_SURVIVAL_TIMER_SECONDS * 1000; 
      await ctx.scheduler.runAfter(durationMs, internal.battle.mutations.finishBattle, {
        battleId: battleId,
      });
    }

    return battleId;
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

    // update 'isActive' field in battle
    const isPlayer1 = battle.player1.id == userId;

    const updatedPlayer = { ...(isPlayer1 ? battle.player1 : battle.player2) }
    updatedPlayer.isActive = false;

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
    if (!battle) return { success: false, message: 'No active battle found' };

    // create copy of player object
    const isPlayer1 = battle.player1.id == userId;
    const currentPlayer = isPlayer1 ? battle.player1 : battle.player2;
    const opponentPlayer = isPlayer1 ? battle.player2 : battle.player1;
    const updatedPlayer = { ...currentPlayer };

    // update player
    updatedPlayer.lastSubmittedAt = Date.now();

    // answer calculations
    const currentQuestion = battle.questions[currentPlayer.currentQuestionIndex];
    const answeredCorrectly = args.answer === currentQuestion.answer;
    
    // MODE: SURVIVAL
    if (battle.mode == 'survival') {
      // check if isn't allowed to submit answer
      if (currentPlayer.strikes >= 3) return { success: false, message: 'Player is out of moves.' };

      // generate more questions if necessary
      let updatedQuestions = battle.questions;
      if (currentPlayer.currentQuestionIndex > battle.questions.length - 2) {
        const problems: Problem[] = generateProblems(Operator.ADD, 1, 100, BATTLE_QUICKFIRE_ROUNDS);
        const questions = problems.map(p => ({ 
          expression: p.expression, 
          answer: evaluateExpression(p.expression)?.toString() ?? '0',
        }));
        updatedQuestions = [...battle.questions, ...questions];
      }

      // update player stats
      if (answeredCorrectly) {
        updatedPlayer.answeredLastCorrectly = true;
        updatedPlayer.score++;
        updatedPlayer.currentQuestionIndex++;
      }
      else {
        updatedPlayer.answeredLastCorrectly = false;
        
        // only one strike per question
        if (currentPlayer.answeredLastCorrectly) {
          updatedPlayer.strikes++;

          // check if game is over
          if (updatedPlayer.strikes >= 3 && opponentPlayer.strikes >= 3) {
            await ctx.scheduler.runAfter(0, internal.battle.mutations.finishBattle, {
              battleId: battle._id,
            });
          }
        }
      }

      // update db record
      await ctx.db.patch(battle._id, {
        questions: updatedQuestions,
        [isPlayer1 ? 'player1' : 'player2']: updatedPlayer,
      });
    }

    // MODE: QUICKFIRE
    else {
      // user has already answered this round
      // if (battle.firstToRespondId == userId) {
      //   return { success: false, error: 'User has already answered this round.'};
      // }

      // const nextQuestionIndex = battle.currentQuestionIndex + 1;
      // const questionsRemain = nextQuestionIndex < battle.questions.length;

      // // update db record
      // await ctx.db.patch(battle._id, {
      //   status: questionsRemain ? 'active' : 'finished',
      //   currentQuestionIndex: nextQuestionIndex,
      //   [isPlayer1 ? 'player1' : 'player2']: updatedPlayer,
      // });
    }

    return { success: true };
  },
});
