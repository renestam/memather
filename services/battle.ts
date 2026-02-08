import { internal } from "@/convex/_generated/api";
import { getUser } from "@/lib/getUser";
import { BattleMode } from "@/types";
import { NotSignedInError } from "@/types/errors";

export async function joinQueueService(mode: BattleMode) {
  const user = await getUser();
  if (!user) throw new NotSignedInError();

  // Call the internal joinQueue mutation safely
  await getServerAction(joinQueueServer)({ userId: user.id, mode: "classic" });

  return { success: true, message: "Joined queue" };
}
