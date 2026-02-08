import { query } from "../../convex/_generated/server";
import { v } from "convex/values";

export const getActiveMatch = query({
  args: {
    userId: v.string(),
  },
  handler: async (ctx, args) => {
    const match = await ctx.db
      .query("battles")
      .filter((q) =>
        q.or(
          q.eq(q.field("value.player1Id"), args.userId),
          q.eq(q.field("value.player2Id"), args.userId)
        )
      )
      .filter((q) => q.eq(q.field("value.state"), "active"))
      .first();

    return match; // returns match or null
  },
});
