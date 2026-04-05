import { registerBattle } from "@/services/battle";
import { v } from "convex/values";
import { internalAction } from "../_generated/server";
import { internal } from "../_generated/api";

export const finishBattle = internalAction({
  args: { battleId: v.id('battles') },
  handler: async (ctx, { battleId }) => {
    const battle = await ctx.runQuery(internal.battle.queries.getBattle, { battleId });
    if (!battle || battle.status === 'finished') return;

    const scoreDif = battle.player1.score - battle.player2.score;
    const winnerId = scoreDif === 0 ? '#' : scoreDif > 0
      ? battle.player1.id
      : battle.player2.id;

    // update convex battle
    await ctx.runMutation(internal.battle.mutations.markFinished, { 
        battleId, 
        winnerId 
    });

    // register in permanent db
    try {
      await registerBattle({ 
        mode: battle.mode, 
        p1ClerkId: battle.player1.id, 
        p2ClerkId: battle.player2.id, 
        winnerClerkId: winnerId === '#' ? null : winnerId,
      });
    } catch (e) {
      console.error('Error registering battle: ' + e);
    }
  },
});
