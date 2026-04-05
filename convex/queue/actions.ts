'use node';

import { getUserByClerkId } from "@/lib/getUser";
import { action } from "../_generated/server";
import { api, internal } from "../_generated/api";
import { v } from "convex/values";

export const joinQueue = action({
  args: { mode: v.union(v.literal('survival'), v.literal('quickfire')) },
  handler: async (ctx, { mode }) => {
    // verify auth
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error('Unauthenticated');

    // check if already in a battle
    const activeBattle = await ctx.runQuery(api.battle.queries.getActiveBattle);
    if (activeBattle) {
      return { success: false, error: 'You are already in a battle.' };
    }
    
    // get user
    const clerkUid = identity.subject;
    const user = await getUserByClerkId(clerkUid);
    if (!user) return { success: false, error: 'User not found.' };

    // check if already in queue
    const alreadyInQueue = await ctx.runQuery(
      internal.queue.queries.isInQueue, 
      { userId: clerkUid }
    );
    if (alreadyInQueue) return { success: false, error: 'Already in queue' };

    // add to queue
    const battleId = await ctx.runMutation(
      internal.queue.mutations.addToQueue, 
      { userId: clerkUid, username: user.username, mode }
    );

    if (!battleId) {
      return {success: true, error: 'Failed to create battle. You are the only one in the queue.'};
    }

    return { success: true, matched: false };
  },
});
