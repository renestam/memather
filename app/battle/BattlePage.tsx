import Exercise from "@/components/Exercise";
import { Id } from "@/convex/_generated/dataModel";
import { Problem } from "@/types";

const BattlePage = ({ activeBattle }: { activeBattle: {
    _id: Id<"battles">;
    _creationTime: number;
    currentQuestion?: string | undefined;
    firstResponderId?: string | undefined;
    mode: string;
    player1Id: string;
    player2Id: string;
    player1Score: number;
    player2Score: number;
    state: "waiting" | "active" | "finished";
} | null | undefined }) => {
    const problem: Problem = { expression: '8+9' };
    const onCorrectAnswer = () => {};

    return (
        <section className="flex justify-center lg:px-10">
            <div className="max-w-5xl w-full min-h-dvh flex flex-col items-center justify-between">
                <div className="text-2xl font-semibold">{activeBattle?.player1Id ?? 'Player 1'} vs. {activeBattle?.player2Id ?? 'Player 2'}!</div>
                <Exercise problem={problem} mode="battle" onCorrectAnswer={onCorrectAnswer} />
            </div>
        </section>
    );
}

export default BattlePage;
