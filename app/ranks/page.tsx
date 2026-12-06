import type { Metadata } from "next";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Leaderboard & Ranks",
  description: "See the top mental math players and climb the global MeMather leaderboard.",
  alternates: {
    canonical: "/ranks",
  },
};
import Navbar from "@/components/Navbar";
import RanksPageClient from "./RanksPage.client";
import { getLeaderboardPlayers } from "@/services/leaderboard";
import { auth } from "@clerk/nextjs/server";

const RanksPage = async () => {
  const { userId } = await auth();
  const leaderboardResult = await getLeaderboardPlayers(userId ?? undefined);

  return (
    <div className="min-h-dvh w-full flex flex-col justify-between">
      <Navbar />

      <RanksPageClient players={leaderboardResult.data} />

      <Footer />
    </div>
  );
};

export default RanksPage;
