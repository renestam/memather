'use node';

import { getUserByClerkId } from "@/lib/getUser";
import { action } from "../_generated/server";
import { internal } from "../_generated/api";
import { v } from "convex/values";

export const joinQueue = action({
  args: { mode: v.string() },
  handler: async (ctx, { mode }) => {
    // verify auth
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error('Unauthenticated');
    
    // get user
    const clerkUid = identity.subject;
    const user = await getUserByClerkId(clerkUid);
    if (!user) return { success: false, error: 'User not found.' };

    // check if already in queue
    const alreadyInQueue = await ctx.runQuery(
        internal.queue.queries.isInQueue, 
        { userId: clerkUid } // use clerk id for future user lookup by auth
    );
    if (alreadyInQueue) return { success: false, message: 'Already in queue' };

    // add to queue
    const battleId = await ctx.runMutation(
        internal.queue.mutations.addToQueue, 
        { userId: clerkUid, username: user.username, mode }
    );

    return { success: true, matched: false };
  },
});
