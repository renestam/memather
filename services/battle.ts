import { BattleMode } from '@/core/types';
import { db } from '@/db/client';
import { battles, users } from '@/db/schema';
import { eq } from 'drizzle-orm';

export async function registerBattle(data: {
  mode: BattleMode, 
  p1AuthId: string,
  p2AuthId: string,
  winnerAuthId: string | null,
}) {
  // select permanent player IDs
  const [p1] = await db
    .select({ id: users.id })
    .from(users)
    .where(eq(users.authId, data.p1AuthId));

  const [p2] = await db
    .select({ id: users.id })
    .from(users)
    .where(eq(users.authId, data.p2AuthId));

  if (!p1 || !p2) {
    throw new Error('One or both players not found in database.');
  }

  // insert the battle
  await db.insert(battles).values({
    mode: data.mode,
    player1Id: p1.id,
    player2Id: p2.id,
    winnerId: data.winnerAuthId === null 
      ? null 
      : (data.winnerAuthId === data.p1AuthId ? p1.id : p2.id),
  });

  return { success: true, message: 'Registered battle.' };
};
