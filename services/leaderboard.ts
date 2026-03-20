import { db } from '@/db/client';
import { battles, users, completedLessons, exerciseAttempts } from '@/db/schema';
import { desc, eq, or, sql } from 'drizzle-orm';

export type LeaderboardPlayer = {
  id: string;
  username: string;
  winCount: number;
  battlesPlayed: number;
  exercisesAnswered: number;
  accuracy: number; // percent 0-100
  completedLessons: number;
};

export type LeaderboardData = LeaderboardPlayer[];

export async function getLeaderboardPlayers(currentUserId?: string, limit = 5) {
  const players = await db
    .select({
      id: users.id,
      username: users.username,
      winCount: sql<number>`(
        select count(*) from battles b
        where (
          (b.player1_id = ${users.id} and b.player1_winner = true)
          or (b.player2_id = ${users.id} and b.player1_winner = false)
        )
      )`.as('winCount'),
      battlesPlayed: sql<number>`(
        select count(*) from battles b
        where b.player1_id = ${users.id} or b.player2_id = ${users.id}
      )`.as('battlesPlayed'),
      exercisesAnswered: sql<number>`(
        select count(*) from exercise_attempts ea
        where ea.user_id = ${users.id}
      )`.as('exercisesAnswered'),
      accuracy: sql<number>`(
        select coalesce( (sum(case when ea.is_correct then 1 else 0 end) * 100.0) / nullif(count(*),0), 0 )
        from exercise_attempts ea
        where ea.user_id = ${users.id}
      )`.as('accuracy'),
      completedLessons: sql<number>`(
        select count(*) from completed_lessons cl where cl.user_id = ${users.id}
      )`.as('completedLessons'),
    })
    .from(users)
    .orderBy((fields) => desc(fields.winCount))
    .limit(limit);

  const mapped = players.map((p: any) => ({
    id: p.id as string,
    username: p.username as string,
    winCount: Number(p.winCount ?? 0),
    battlesPlayed: Number(p.battlesPlayed ?? 0),
    exercisesAnswered: Number(p.exercisesAnswered ?? 0),
    accuracy: Number(p.accuracy ?? 0),
    completedLessons: Number(p.completedLessons ?? 0),
  })) as LeaderboardData;

  // If current user provided and not in top list, fetch and append them
  if (currentUserId) {
    const included = mapped.some((m) => m.id === currentUserId);
    if (!included) {
      const current = await db
        .select({
          id: users.id,
          username: users.username,
          winCount: sql<number>`(
            select count(*) from battles b
            where (
              (b.player1_id = ${users.id} and b.player1_winner = true)
              or (b.player2_id = ${users.id} and b.player1_winner = false)
            )
          )`.as('winCount'),
          battlesPlayed: sql<number>`(
            select count(*) from battles b
            where b.player1_id = ${users.id} or b.player2_id = ${users.id}
          )`.as('battlesPlayed'),
          exercisesAnswered: sql<number>`(
            select count(*) from exercise_attempts ea
            where ea.user_id = ${users.id}
          )`.as('exercisesAnswered'),
          accuracy: sql<number>`(
            select coalesce( (sum(case when ea.is_correct then 1 else 0 end) * 100.0) / nullif(count(*),0), 0 )
            from exercise_attempts ea
            where ea.user_id = ${users.id}
          )`.as('accuracy'),
          completedLessons: sql<number>`(
            select count(*) from completed_lessons cl where cl.user_id = ${users.id}
          )`.as('completedLessons'),
        })
        .from(users)
        .where(eq(users.id, currentUserId))
        .limit(1);

      if (current.length > 0) {
        const p = current[0] as any;
        mapped.push({
          id: p.id as string,
          username: p.username as string,
          winCount: Number(p.winCount ?? 0),
          battlesPlayed: Number(p.battlesPlayed ?? 0),
          exercisesAnswered: Number(p.exercisesAnswered ?? 0),
          accuracy: Number(p.accuracy ?? 0),
          completedLessons: Number(p.completedLessons ?? 0),
        });
      }
    }
  }

  return { success: true, data: mapped };
};
