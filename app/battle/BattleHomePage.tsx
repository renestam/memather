import Card from "@/components/Card";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Section from "@/components/Section";
import Link from "next/link";

const BattleHomePage = ({ onJoinQueue }: {onJoinQueue: Function}) => {
  return (
    <div className="min-h-dvh flex flex-col justify-between">
      {/* seo/search result text */}
      <div className="hidden">Put your math skills to the test with MeMather! Choose between two different modes, Survival and Quickfire, and battle against fellow Mathers around the globe!</div>

      <Navbar />

      <Section>
        <h1 className="pl-3.5 md:pl-1">Choose your battle!</h1>

        <div className='w-full flex flex-col items-start md:grid md:grid-cols-2 gap-5'>
          <Card 
            title="Survival" 
            description="The person who gets the most questions right in 2 minutes wins. But beware! If you get 3 wrong answers you won't get any more questions."
          >
            <button onClick={() => onJoinQueue('survival')} className="card card-primary w-full">
              <h3 className="text-xl text-center text-onmuted">Play Survival!</h3>
            </button>
          </Card>

          <Card 
            title="Quickfire"
            description="First person to answer correctly gets a point. If you answer incorrectly there's a 3 second cooldown before you can try again. The one with the highest score after 15 rounds is victorious."
          >
            <button onClick={() => onJoinQueue('quickfire')} className="card card-primary w-full">
              <h3 className="text-xl text-onmuted ">Play Quickfire!</h3>
            </button>
          </Card>
        </div>
      </Section>

      <Footer />
    </div>
  );
}

export default BattleHomePage;
