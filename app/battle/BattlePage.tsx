import Navbar from "@/components/Navbar";
import Section from "@/components/Section";

const BattlePage = ({ activeBattle }: { activeBattle: any}) => {
    return (
        <div>
            <Navbar />
            <Section>
                <h1>This is the Battle page!</h1>
            </Section>
        </div>
    );
}

export default BattlePage;
