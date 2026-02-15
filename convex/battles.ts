import { mutation, query } from "./_generated/server";

export const getActiveBattle = query({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) return null;

    const userId = identity.subject;

    // use the index to only look at 'active' battles
    const battle = await ctx.db
      .query("battles")
      .withIndex("by_status", (q) => q.eq("status", "active"))
      .filter((q) =>
        q.or(
          q.eq(q.field("player1.id"), userId),
          q.eq(q.field("player2.id"), userId)
        )
      )
      .first();

    if (!battle) {
      return { success: false, reason: "No active battle found" };
    }

    const currentPlayer = battle.player1.id === userId ? battle.player1 : battle.player2;
    const opponentPlayer = battle.player2.id === userId ? battle.player1 : battle.player2;

    return {
      mode: battle.mode,
      status: battle.status,
      currentUsername: currentPlayer.username,
      opponentUsername: opponentPlayer.username,
      currentQuestionIndex: battle.currentQuestionIndex,
      currentQuestion: battle.questions[battle.currentQuestionIndex],
      questionCount: battle.questions.length,
    };
  },
});

export const submitAnswer = mutation({
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Unauthenticated");
    const userId = identity.subject;

    // run both queries in parallel
    const [asPlayer1, asPlayer2] = await Promise.all([
      ctx.db
        .query("battles")
        .withIndex("by_p1_status", (q) => 
          q.eq("player1.id", userId).eq("status", "active")
        )
        .unique(),
      ctx.db
        .query("battles")
        .withIndex("by_p2_status", (q) => 
          q.eq("player2.id", userId).eq("status", "active")
        )
        .unique(),
    ]);

    const battle = asPlayer1 ?? asPlayer2;

    if (!battle) {
      return { success: false, reason: "No active battle found" };
    }

    // check answer...

    return { success: true };
  },
});
