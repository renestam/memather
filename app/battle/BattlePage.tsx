'use client';

import Exercise from "@/components/Exercise";
import { api } from "@/convex/_generated/api";
import { Problem } from "@/core/types";
import { useMutation } from "convex/react";
import ProgressBar from "../practice/ProgressBar";
import { ActiveBattleReturnData } from "@/convex/battle/types";
import { capitalize } from "@/utils/string";
import { Timer } from "@/components/Timer";
import { getDefeatPhrase, getEncouragingPhrase } from "@/utils/encouragingPhrase";
import { cn } from "@/utils/className";
import { BATTLE_QUICKFIRE_COOLDOWN_SECONDS, BATTLE_SURVIVAL_TIMER_SECONDS } from "@/core/config";
import { useEffect, useState } from "react";

interface Props {
    activeBattle: ActiveBattleReturnData;
    onJoinQueue: Function;
}

const BattlePage = ({ activeBattle: battle, onJoinQueue }: Props) => {
    const submitAnswer = useMutation(api.battle.mutations.submitAnswer);
    const leaveBattle = useMutation(api.battle.mutations.leaveBattle);

    const problem: Problem = { expression: battle.currentExpression };
    
    const onAnswer = async (answer: string) => {
        await submitAnswer({ answer });
    };

    const onPlayAgain = async () => {
        await leaveBattle();
        await onJoinQueue(battle.mode);
    }

    const onLeave = async () => {
        await leaveBattle();
    }

    const finished = battle.isFinished;
    const cooldown = battle.isCooldown;

    const myUsername = capitalize(battle?.myUsername);
    const opponentUsername = capitalize(battle?.opponentUsername);

    const showExercise = !cooldown && !finished && !battle.isOutOfGuesses;
    const survival = battle.mode == 'survival';

    return (
        <section className="flex justify-center lg:px-10">
            <div className="max-w-5xl w-full min-h-dvh py-4 sm:px-6 flex flex-col items-center justify-between">
                <div className="w-full">
                    {battle.mode == 'survival' && <ProgressBar 
                        barText={`${battle.mode.toUpperCase()}!`}
                        timerStartMillis={battle.startTime}
                        timerLengthMillis={BATTLE_SURVIVAL_TIMER_SECONDS * 1000}
                    />}
                    {battle.mode == 'quickfire' && <ProgressBar 
                        barText={`${battle.mode.toUpperCase()}!`}
                        currentStep={battle.currentQuestionIndex} 
                        stepCount={battle.questionCount}
                    />}

                    <div className="flex w-full justify-between items-center pt-5 pb-2 sm:pb-10">
                        <div className="px-5 flex flex-col gap-1.5">
                            <div className="text-3xl font-bold">{myUsername}🙋</div>
                            <div className="font-medium text-2xl text-onbg-2 text-start">
                                <div>Points: {battle.myScore}</div>
                                {survival && <div>Strikes: {battle.myStrikes}</div>}
                            </div>
                        </div>
                        <div className="text-2xl font-bold -mt-17">vs.</div>
                        <div className="px-5 flex flex-col gap-1.5 items-end">
                            <div className="text-3xl font-bold">{opponentUsername}</div>
                            <div className="font-medium text-2xl text-onbg-2 text-end">
                                <div>Points: {battle.opponentScore}</div>
                                {survival && <div>Strikes: {battle.opponentStrikes}</div>}
                            </div>
                        </div>
                    </div>
                    {!finished && <div className="sm:hidden divider-2"/>}
                </div>

                <div className="rounded-4xl sm:py-5 sm:bg-surface w-full flex gap-5 flex-col items-center justify-center">
                    {showExercise && <Exercise problem={problem} mode="battle" onAnswer={onAnswer} />}

                    {finished && <div className="w-full flex flex-col items-center">
                        <h1 className={cn(
                            "py-3 select-none px-5 min-[25rem]:px-8",
                            finished 
                                ? "text-4xl sm:text-5xl font-bold items-center text-center" 
                                : "text-3xl font-semibold items-start sm:items-center text-start sm:text-center",
                        )}>
                            {battle.isDraw ? 'Draw!🤨' : battle.isVictory ? getEncouragingPhrase() : getDefeatPhrase()}
                        </h1>
                        <div className="divider-2" />

                        <div className="flex gap-3">
                            <button className="btn btn-primary" onClick={onPlayAgain}>Play Again</button>
                            <button className="btn btn-secondary" onClick={onLeave}>Go Back</button>
                        </div>
                    </div>}

                    {cooldown && <div className="w-full flex flex-col items-center">
                        <h1 className={cn(
                            "py-3 select-none px-5 min-[25rem]:px-8",
                            finished 
                                ? "text-4xl sm:text-5xl font-bold items-center text-center" 
                                : "text-3xl font-semibold items-start sm:items-center text-start sm:text-center",
                        )}>
                            {`Cooldown!😒`}
                        </h1>
                        <div className="divider-2" />
                        <Timer startTimeMillis={Date.now()} durationMillis={BATTLE_QUICKFIRE_COOLDOWN_SECONDS*1000} />
                    </div>}

                    {battle.isOutOfGuesses && !finished && <div className="w-full flex flex-col items-center">
                        <h1 className={cn(
                            "py-3 select-none px-5 min-[25rem]:px-8",
                            finished 
                                ? "text-4xl sm:text-5xl font-bold items-center text-center" 
                                : "text-3xl font-semibold items-start sm:items-center text-start sm:text-center",
                        )}>
                            3 strikes! You're out.
                        </h1>
                        <div className="text-center px-5 text-lg max-w-lg">
                            But there's still a chance! Stick around to see what happens. Or do something else if you're feeling the fumes.
                        </div>
                        <div className="divider-2" />

                        <div className="flex gap-3">
                            <button className="btn btn-primary" onClick={onPlayAgain}>Play Again</button>
                            <button className="btn btn-secondary" onClick={onLeave}>Go Back</button>
                        </div>
                    </div>}
                </div>

                {/* center content */}
                {showExercise && <div className="hidden sm:block" />}
                {!showExercise && <div />}
            </div>
        </section>
    );
}

export default BattlePage;
