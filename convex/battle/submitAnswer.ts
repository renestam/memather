import { battleConfig } from "@/core/config";
import { internal } from "../_generated/api";
import { MutationCtx } from "../_generated/server";
import { getActiveBattleByUid, generateQuestions } from "./helpers";

export const handleSubmitAnswer = async (ctx: MutationCtx, answer: string) => {
  // auth check
  const identity = await ctx.auth.getUserIdentity();
  if (!identity) throw new Error('Unauthenticated');
  const userId = identity.subject;

  // fetch battle
  const battle = await getActiveBattleByUid(ctx, userId);
  if (!battle) return { success: false, message: 'No active battle found' };

  // create copies of player and battle objects
  const isPlayer1 = battle.player1.id == userId;
  const currentPlayer = isPlayer1 ? battle.player1 : battle.player2;
  const opponentPlayer = isPlayer1 ? battle.player2 : battle.player1;
  const updatedPlayer = { ...currentPlayer };
  const updatedOpponent = { ...opponentPlayer };
  const updatedBattle = { ...battle };

  updatedPlayer.lastSubmittedAt = Date.now();

  // answer calculations
  const currentQuestion = battle.questions[currentPlayer.currentQuestionIndex];
  const answeredCorrectly = answer === currentQuestion.answer;
  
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
          await ctx.scheduler.runAfter(0, internal.battle.actions.finishBattle, {
            battleId: battle._id,
          });
        }
      }
    }
  }

  // MODE: QUICKFIRE
  else {
    // cooldown check
    if (currentPlayer.hasCooldown) {
      return { success: false, message: 'Cooldown active. Please wait.' };
    }

    // check if next round hasn't started
    if (battle.roundWinnerId) {
      return { success: false, message: 'Next round has not started yet.' };
    }

    // correct answer
    if (answeredCorrectly) {
      // update stats
      updatedPlayer.score++;
      updatedPlayer.currentQuestionIndex++;
      updatedOpponent.currentQuestionIndex++;
      updatedBattle.roundWinnerId = currentPlayer.id;

      // check if game should finish
      const noMoreRounds = updatedPlayer.currentQuestionIndex >= battleConfig.quickfireRounds;
      const decisiveAdvantage = updatedPlayer.score > battleConfig.quickfireRounds / 2; // other player can no longer win
      if (noMoreRounds || decisiveAdvantage) {
        await ctx.scheduler.runAfter(0, internal.battle.actions.finishBattle, {
          battleId: battle._id,
        });
      }

      // schedule start of next round
      else {
        await ctx.scheduler.runAfter(
          battleConfig.quickfireRoundGapMil, 
          internal.battle.mutations.startNextRound, 
          { battleId: battle._id },
        );
      }
    }

    // incorrect answer
    else {
      updatedPlayer.hasCooldown = true;

      // schedule cooldown removal
      await ctx.scheduler.runAfter(
        battleConfig.quickfireCooldownMil, 
        internal.battle.mutations.removeCooldown, 
        { battleId: battle._id, playerId: currentPlayer.id },
      );
    }
  }

  // UPDATE DB RECORD
  updatedBattle.player1 = isPlayer1 ? updatedPlayer : updatedOpponent;
  updatedBattle.player2 = isPlayer1 ? updatedOpponent : updatedPlayer;
  
  await ctx.db.patch(battle._id, updatedBattle);

  return { success: true };
};
