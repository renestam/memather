import Exercise from "@/components/Exercise";
import { api } from "@/convex/_generated/api";
import { ActiveBattleReturnData } from "@/convex/battles";
import { Problem } from "@/core/types";
import { useMutation } from "convex/react";
import ProgressBar from "../practice/ProgressBar";

const BattlePage = ({ activeBattle }: { activeBattle: ActiveBattleReturnData }) => {
    const submitAnswer = useMutation(api.battles.submitAnswer);

    const problem: Problem = { expression: activeBattle.currentExpression };
    
    const onAnswer = async (answer: string) => {
        await submitAnswer({ answer });
    };

    return (
        <section className="flex justify-center lg:px-10">
            <div className="max-w-5xl w-full min-h-dvh py-4 sm:px-6 flex flex-col items-center justify-between">
                <ProgressBar 
                    currentStep={activeBattle.currentQuestionIndex} 
                    stepCount={activeBattle.questionCount}
                />
                <div className="text-2xl font-semibold p-10">
                    {activeBattle?.myUsername ?? 'Player 1'} vs. {activeBattle?.opponentUsername ?? 'Player 2'}!
                </div>

                <div> {activeBattle.myScore}</div>

                <div className="rounded-4xl sm:py-5 sm:bg-surface w-full flex gap-5 flex-col items-center justify-center">
                    <Exercise problem={problem} mode="battle" onAnswer={onAnswer} />
                </div>

                {/* center content */}
                <div className='hidden sm:block'></div>
            </div>
        </section>
    );
}

export default BattlePage;
