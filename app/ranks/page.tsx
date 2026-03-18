import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Section from "@/components/Section";
import RanksPageClient from "./RanksPage.client";
import { getLeaderboardPlayers } from "@/services/leaderboard";

const RanksPage = async () => {
  const leaderboardResult = await getLeaderboardPlayers();

  return (
    <div className="min-h-dvh w-full flex flex-col justify-between">
      <Navbar />

      <Section className="w-full">
        <h1 className="text-center">Leaderboard ranks</h1>
        <RanksPageClient players={leaderboardResult.data} />
      </Section>

      <Footer />
    </div>
  );
};

export default RanksPage;
