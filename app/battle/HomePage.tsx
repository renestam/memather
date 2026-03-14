import Card from "@/components/Card";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import NotSignedInCard from "@/components/NotSignedInCard";
import Section from "@/components/Section";
import { ActivePlayerCountsData } from "@/convex/battle/types";
import { useAuth } from "@clerk/nextjs";

interface Props {
  onJoinQueue: Function;
  activePlayerCounts: ActivePlayerCountsData;
}

const BattleHomePage = ({ onJoinQueue, activePlayerCounts }: Props) => {
  const auth = useAuth();

  return (
    <div className="min-h-dvh flex flex-col justify-between">
      {/* seo/search result text */}
      <div className="hidden">Put your math skills to the test with MeMather! Choose between two different modes, Survival and Quickfire, and battle against fellow Mathers around the globe!</div>

      <Navbar />

      <Section>
        <h1 className="pl-3.5 md:pl-1">Choose your battle!</h1>

        <NotSignedInCard className="mb-6" text="Sign in or register to enter a battle!" />

        <div className='w-full flex flex-col items-start md:grid md:grid-cols-2 gap-5'>
          <Card 
            title="Survival" 
            description="The person who gets the most questions right in 2 minutes wins. But beware! If you get 3 wrong answers you you're out of questions and can't earn any more points."
            children={
              auth.isSignedIn
              ? <button onClick={() => onJoinQueue('survival')} className="card card-primary w-full">
                  <h3 className="text-xl text-center text-onmuted">Play Survival!</h3>
                  <div>Currently {activePlayerCounts?.survival} players online</div>
                </button>
              : null
            }
          />

          <Card 
            title="Quickfire"
            description="First person to answer correctly gets a point. If you answer incorrectly there's a 3 second cooldown before you can try again. The one with the highest score after 15 rounds is victorious."
            children={
              auth.isSignedIn 
              ? <button onClick={() => onJoinQueue('quickfire')} className="card card-primary w-full">
                  <h3 className="text-xl text-onmuted ">Play Quickfire!</h3>
                  <div>Currently {activePlayerCounts.quickfire} players online</div>
                </button> 
              : null
            }
          />
        </div>
      </Section>

      <Footer />
    </div>
  );
}

export default BattleHomePage;
