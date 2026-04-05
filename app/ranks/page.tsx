import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import RanksPageClient from "./RanksPage.client";
import { getLeaderboardPlayers } from "@/services/leaderboard";
import { auth } from "@clerk/nextjs/server";

const RanksPage = async () => {
  const { userId: clerkId } = await auth();
  const leaderboardResult = await getLeaderboardPlayers(clerkId ?? undefined);

  console.log(leaderboardResult.data);

  return (
    <div className="min-h-dvh w-full flex flex-col justify-between">
      <Navbar />

      <RanksPageClient players={leaderboardResult.data} />

      <Footer />
    </div>
  );
};

export default RanksPage;
