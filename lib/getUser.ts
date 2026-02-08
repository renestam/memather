import { db } from '@/db/client';
import { users } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { currentUser } from '@clerk/nextjs/server';
import { UserSelectModel } from '@/types';

export async function getUser(): Promise<UserSelectModel | null> {
    try {
        const clerkUser = await currentUser();
        if (!clerkUser) return null;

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

        return created ?? null;
    } catch (e) {
        console.log(`Error in getUser: ${e}`);
        return null;
    }
};
