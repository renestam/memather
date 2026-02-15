import { db } from "@/db/client";
import { battles } from "@/db/schema";
import { getUser } from "@/lib/getUser";
import { NotSignedInError } from "@/core/errors";

export async function registerBattle() {
  const user = await getUser();
  if (!user) throw new NotSignedInError();

  db.insert(battles).values({
    mode: 'survival',
    winnerUserId: '',
  } as any);

  return { success: true, message: "Registered battle." };
};
