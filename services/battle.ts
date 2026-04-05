import { BattleMode } from '@/core/types';
import { db } from '@/db/client';
import { battles, users } from '@/db/schema';
import { eq } from 'drizzle-orm';

export async function registerBattle(data: {
  mode: BattleMode, 
  p1ClerkId: string,
  p2ClerkId: string,
  winnerClerkId: string | null,
}) {
  // select permanent player IDs
  const [p1] = await db
    .select({ id: users.id })
    .from(users)
    .where(eq(users.clerkId, data.p1ClerkId));

  const [p2] = await db
    .select({ id: users.id })
    .from(users)
    .where(eq(users.clerkId, data.p2ClerkId));

  if (!p1 || !p2) {
    throw new Error('One or both players not found in database.');
  }

  // insert the battle
  await db.insert(battles).values({
    mode: data.mode,
    player1Id: p1.id,
    player2Id: p2.id,
    winnerId: data.winnerClerkId === null 
      ? null 
      : (data.winnerClerkId === data.p1ClerkId ? p1.id : p2.id),
  });

  return { success: true, message: 'Registered battle.' };
};
