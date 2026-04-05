import { db } from '@/db/client';
import { users, battles, exerciseAttempts, completedLessons } from '@/db/schema';
import { eq, sql, or } from 'drizzle-orm';

export type LeaderboardPlayer = {
  id: string;
  username: string;
  winCount: number;
  battlesPlayed: number;
  exercisesAnswered: number;
  accuracy: number;
  completedLessons: number;
  isCurrentUser: boolean;
};

export async function getLeaderboardPlayers(currentUserClerkId?: string, limit = 5) {
  // define core selection logic as a reusable query
  const statsQuery = (whereClause?: any) => {
    return db
      .select({
        id: users.id,
        clerkId: users.clerkId,
        username: users.username,
        winCount: sql<number>`cast(count(DISTINCT CASE 
          WHEN (${battles.player1Id} = ${users.id} AND ${battles.winnerId} = ${users.id}) 
          OR (${battles.player2Id} = ${users.id} AND ${battles.winnerId} = ${users.id}) 
          THEN ${battles.id} END) as int)`.as('winCount'),
        battlesPlayed: sql<number>`cast(count(DISTINCT ${battles.id}) as int)`.as('battlesPlayed'),
        exercisesAnswered: sql<number>`cast(count(DISTINCT ${exerciseAttempts.id}) as int)`.as('exercisesAnswered'),
        accuracy: sql<number>`coalesce(
          (count(DISTINCT CASE WHEN ${exerciseAttempts.isCorrect} = true THEN ${exerciseAttempts.id} END) * 100.0) 
          / NULLIF(count(DISTINCT ${exerciseAttempts.id}), 0), 0
        )`.as('accuracy'),
        completedLessons: sql<number>`cast(count(DISTINCT ${completedLessons.lessonId}) as int)`.as('completedLessons'),
      })
      .from(users)
      .leftJoin(battles, or(eq(battles.player1Id, users.id), eq(battles.player2Id, users.id)))
      .leftJoin(exerciseAttempts, eq(exerciseAttempts.userId, users.id))
      .leftJoin(completedLessons, eq(completedLessons.userId, users.id))
      .where(whereClause)
      .groupBy(users.id, users.username);
  };

  // get top players
  const topPlayers = await statsQuery()
    .orderBy(sql`"winCount" DESC`)
    .limit(limit);

  let result = [...topPlayers];

  // get the signed in user if it isn't included in query
  if (currentUserClerkId && !topPlayers.find(p => p.clerkId === currentUserClerkId)) {
    const currentUserStats = await statsQuery(eq(users.clerkId, currentUserClerkId)).limit(1);
    if (currentUserStats.length > 0) {
      result.push(currentUserStats[0]);
    }
  }

  return { 
    success: true, 
    data: result.map((p) => ({...p, isCurrentUser: p.clerkId === currentUserClerkId})) as LeaderboardPlayer[],
  };
};
