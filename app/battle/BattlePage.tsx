import Exercise from "@/components/Exercise";
import { Problem } from "@/core/types";

const BattlePage = ({ activeBattle }: { activeBattle: any }) => {
    const problem: Problem = { expression: '8+9' };
    const onCorrectAnswer = () => {};

    return (
        <section className="flex justify-center lg:px-10">
            <div className="max-w-5xl w-full min-h-dvh py-4 flex flex-col items-center justify-between">
                <div className="text-2xl font-semibold p-10">
                    {activeBattle?.player1?.username ?? 'Player 1'} vs. {activeBattle?.player2?.username ?? 'Player 2'}!
                </div>

                <div className="rounded-4xl sm:py-5 sm:bg-surface w-full flex gap-5 flex-col items-center justify-center">
                    <Exercise problem={problem} mode="battle" onCorrectAnswer={onCorrectAnswer} />
                </div>

                {/* center content */}
                <div className='hidden sm:block'></div>
            </div>
        </section>
    );
}

export default BattlePage;
