import { action } from "@/convex/_generated/server";
import { internal } from "@/convex/_generated/api";
import { v } from "convex/values";

export const joinQueueServer = action({
  args: { userId: v.string(), mode: v.string() },
  handler: async (ctx, { userId, mode }) => {
    await ctx.runMutation(internal.mutations.joinQueue, { userId, mode });
  },
});
