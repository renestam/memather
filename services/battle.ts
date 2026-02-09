import { internal } from "@/convex/_generated/api";
import { fetchMutation } from "convex/nextjs";
import { getUser } from "@/lib/getUser";
import { BattleMode } from "@/types";
import { NotSignedInError } from "@/types/errors";

export async function joinQueueService(mode: BattleMode) {
  const user = await getUser();
  if (!user) throw new NotSignedInError();

  // await fetchMutation(internal.mutations.joinQueue, {
  //   userId: user.id,
  //   mode,
  // });

  return { success: true, message: "Joined queue" };
}
