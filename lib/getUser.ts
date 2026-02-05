import { db } from '@/db/client';
import { users } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { currentUser } from '@clerk/nextjs/server';

export async function getUser() {
    const clerkUser = await currentUser();
    if (!clerkUser) throw new Error('Not authenticated');

    const clerkId = clerkUser.id;

    // try fetching user
    const existing = await db
        .select()
        .from(users)
        .where(eq(users.clerkId, clerkId))
        .limit(1);

    if (existing.length > 0) {
        return existing[0];
    }

    // no user in db - create user
    const username = clerkUser.username ?? `user_${clerkId.slice(-6)}`;

    const [created] = await db
    .insert(users)
    .values({
        clerkId,
        username,
    })
    .returning();

    return created;
};
