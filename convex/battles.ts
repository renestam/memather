import { query } from "./_generated/server";

export const getActiveBattle = query({
  args: {}, // No args needed if using auth!
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) return null;

    const userId = identity.subject;

    // Use the index to only look at 'active' battles
    const match = await ctx.db
      .query("battles")
      .withIndex("by_state", (q) => q.eq("state", "active"))
      .filter((q) =>
        q.or(
          q.eq(q.field("player1Id"), userId),
          q.eq(q.field("player2Id"), userId)
        )
      )
      .first();

    return match;
  },
});