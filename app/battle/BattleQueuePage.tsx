import Navbar from "@/components/Navbar";
import Section from "@/components/Section";

const BattleQueuePage = ({ onCancelQueue }: { onCancelQueue: Function}) => {
    return (
        <div>
            <Navbar />
            <Section>
                <h1>This is the queue page!</h1>
                <button 
                    onClick={() => onCancelQueue()} 
                    className="btn btn-secondary"
                >
                    Cancel Queue
                </button>
            </Section>
        </div>
    );
}

export default BattleQueuePage;
