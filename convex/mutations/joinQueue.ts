import { internalMutation } from '../../convex/_generated/server';
import { v } from 'convex/values';

export const joinQueue = internalMutation({
  args: { mode: v.string(), userId: v.string() },
  handler: async ({ db }, { mode, userId }) => {
    // prevent duplicate queue entries
    const existing = await db
      .query('queue')
      .filter((q) => q.eq(q.field('value.userId'), userId))
      .collect();
    if (existing.length > 0) return { success: false, message: 'Already in queue' };

    // add player to queue
    await db.insert('queue', { value: { userId, createdAt: Date.now() } });

    // fetch all players in queue
    const queuePlayers = await db.query('queue').collect();

    // if at least 2 players, create a match automatically
    if (queuePlayers.length >= 2) {
      const [p1, p2] = queuePlayers;

      // remove them from queue
      await db.delete('queue', p1._id);
      await db.delete('queue', p2._id);

      // insert new match
      await db.insert('battles', {
        value: {
          mode: mode,
          player1Id: p1.value.userId,
          player2Id: p2.value.userId,
          player1Score: 0,
          player2Score: 0,
          currentQuestion: undefined,
          state: 'active',
          firstResponderId: undefined,
          createdAt: Date.now(),
        },
      });
    }

    return { success: true };
  },
});
