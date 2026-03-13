import { v } from 'convex/values';
import { internalMutation, mutation } from '../_generated/server';
import { generateQuestions, getActiveBattleByUid } from './helpers';
import { BattleMode } from '@/core/types';
import { BATTLE_QUICKFIRE_COOLDOWN_SECONDS, BATTLE_QUICKFIRE_ROUNDS, BATTLE_SURVIVAL_TIMER_SECONDS } from '@/core/config';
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
        hasCooldown: false,
      },
      player2: {
        id: p2.userId,
        username: p2.username,
        currentQuestionIndex: 0,
        answeredLastCorrectly: true,
        score: 0,
        strikes: 0,
        isActive: true,
        hasCooldown: false,
      },
      questions: generateQuestions(mode),
    });

    // schedule finish for survival battles
    if (mode == 'survival') {
      const durationMillis = BATTLE_SURVIVAL_TIMER_SECONDS * 1000; 
      await ctx.scheduler.runAfter(durationMillis, internal.battle.mutations.finishBattle, {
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
    const updatedBattle = { ...battle };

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
        const questions = generateQuestions(battle.mode);
        updatedQuestions = [...battle.questions, ...questions];
      }
      updatedBattle.questions = updatedQuestions;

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
    }

    // MODE: QUICKFIRE
    else {
      const now = Date.now();

      // cooldown check
      if (currentPlayer.hasCooldown) {
        return { success: false, message: 'Cooldown active. Please wait.' };
      }

      // next round hasn't started
      if (battle.roundWinnerId) {
        return { success: false, message: 'Next round has not started yet.' };
      }

      let roundWinnerId;

      // correct answer
      if (answeredCorrectly) {
        // update stats
        updatedPlayer.score++;
        updatedPlayer.currentQuestionIndex++;
        updatedPlayer.answeredLastCorrectly = true;

        // Check if this point ends the game (15 rounds total)
        const isGameOver = updatedPlayer.currentQuestionIndex >= BATTLE_QUICKFIRE_ROUNDS;

        await ctx.db.patch(battle._id, {
          [isPlayer1 ? 'player1' : 'player2']: updatedPlayer,
        });

        if (isGameOver) {
          await ctx.scheduler.runAfter(0, internal.battle.mutations.finishBattle, {
            battleId: battle._id,
          });
        }
      }

      // incorrect answer
      else {
        updatedPlayer.answeredLastCorrectly = false;
        updatedBattle.roundWinnerId = undefined;
      }
    }

    // UPDATE DB RECORD
    if (isPlayer1) updatedBattle.player1 = updatedPlayer;
    else updatedBattle.player2 = updatedPlayer;
    
    await ctx.db.patch(battle._id, updatedBattle);

    return { success: true };
  },
});
