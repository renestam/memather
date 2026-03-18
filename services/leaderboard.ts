import { db } from '@/db/client';
import { battles, users } from '@/db/schema';
import { and, count, desc, eq, or, sql } from 'drizzle-orm';

export type LeaderboardData = {
  username: string;
  winCount: number;
}[];

export async function getLeaderboardPlayers() {
  const players = await db
    .select({
      username: users.username,
      winCount: sql<number>`count(*) filter (
        where (${eq(battles.player1Winner, true)} and ${eq(users.id, battles.player1Id)}) 
          or (${eq(battles.player1Winner, false)} and ${eq(users.id, battles.player2Id)})
      )`.as('wins')
    })
    .from(users)
    .leftJoin(battles, or(
      eq(users.id, battles.player1Id),
      eq(users.id, battles.player2Id)
    ))
    .groupBy(users.id)
    .orderBy((fields) => desc(fields.winCount))
    .limit(5);

  // select permanent player IDs
  // const [p1] = await db
  //   .select({ id: users.id })
  //   .from(users)
  //   .where(eq(users.clerkId, data.p1ClerkId));

  // const [p2] = await db
  //   .select({ id: users.id })
  //   .from(users)
  //   .where(eq(users.clerkId, data.p2ClerkId));

  // if (!p1 || !p2) {
  //   throw new Error('One or both players not found in database.');
  // }

  // // insert the battle
  // await db.insert(battles).values({
  //   mode: data.mode,
  //   player1Id: p1.id,
  //   player2Id: p2.id,
  //   player1Winner: data.winnerClerkId === null ? null : (data.winnerClerkId === data.p1ClerkId),
  // });

  const playerData = players.map(p => p);

  return { success: true, data: playerData as LeaderboardData };
};
