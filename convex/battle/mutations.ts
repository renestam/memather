import { v } from 'convex/values';
import { internalMutation, mutation } from '../_generated/server';
import { generateQuestions, getActiveBattleByUid } from './helpers';
import { BattleMode } from '@/core/types';
import { battleConfig } from '@/core/config';
import { internal } from '../_generated/api';
import { handleSubmitAnswer } from './submitAnswer';

export const createBattle = internalMutation({
  args: { mode: v.string(), p1: v.any(), p2: v.any() },
  handler: async (ctx, { mode, p1, p2 }): Promise<string> => {
    // prepare players
    const player1 = {
      id: p1.userId,
      username: p1.username,
      currentQuestionIndex: 0,
      answeredLastCorrectly: true,
      score: 0,
      strikes: 0,
      isActive: true,
      hasCooldown: false,
    };

    const player2 = { ...player1 };
    player2.id = p2.userId;
    player2.username = p2.username;
    
    // create battle
    const battleId = await ctx.db.insert('battles', {
      mode: mode as BattleMode,
      status: 'active',
      player1, player2,
      questions: generateQuestions(mode),
    });

    // schedule finish for survival battles
    if (mode == 'survival') {
      const durationMillis = battleConfig.survivalLengthMil; 
      await ctx.scheduler.runAfter(durationMillis, internal.battle.mutations.finishBattle, {
        battleId: battleId,
      });
    }

    return battleId;
  },
});

export const submitAnswer = mutation({
  args: { answer: v.string() },
  handler: async (ctx, { answer }) => handleSubmitAnswer(ctx, answer),
});

export const removeCooldown = internalMutation({
  args: { battleId: v.id('battles'), playerId: v.string() },
  handler: async (ctx, { battleId, playerId }) => {
    const battle = await ctx.db.get(battleId);
    if (!battle || battle.status === 'finished') return;

    const isPlayer1 = battle.player1.id === playerId;
    const updatedPlayer = isPlayer1 ? battle.player1 : battle.player2;
    updatedPlayer.hasCooldown = false;

    await ctx.db.patch(battleId, { [isPlayer1 ? 'player1' : 'player2']: updatedPlayer });
  },
});

export const startNextRound = internalMutation({
  args: { battleId: v.id('battles') },
  handler: async (ctx, { battleId }) => {
    await ctx.db.patch(battleId, { roundWinnerId: undefined });
  }
})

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
