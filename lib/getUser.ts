import { db } from '@/db/client';
import { users } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { currentUser } from '@clerk/nextjs/server';
import { UserSelectModel } from '@/core/types';

export async function getUser(): Promise<UserSelectModel | null> {
  try {
    const clerkUser = await currentUser();
    if (!clerkUser) return null;

    const clerkId = clerkUser.id;

    // try fetching existing user
    const [existing] = await db
      .select()
      .from(users)
      .where(eq(users.clerkId, clerkId))
      .limit(1);

    if (existing) return existing;

    // no user in db - create user
    const username = clerkUser.username ?? `user_${clerkId.slice(-6)}`;

    const [created] = await db
      .insert(users)
      .values({
        clerkId,
        username,
      })
      .returning();

    return created ?? null;
  } catch (error) {
    console.error(`[getUser Error]:`, error);
    return null;
  }
}

export async function getUserByClerkId(clerkId: string): Promise<UserSelectModel | null> {
  try {
    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.clerkId, clerkId))
      .limit(1);

    return user ?? null;
  } catch (error) {
    console.error(`getUserByClerkId Error`, error);
    return null;
  }
}
