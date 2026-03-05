'use client';

import Exercise from "@/components/Exercise";
import { api } from "@/convex/_generated/api";
import { Problem } from "@/core/types";
import { useMutation } from "convex/react";
import ProgressBar from "../practice/ProgressBar";
import { ActiveBattleReturnData } from "@/convex/battle/types";
import { capitalize } from "@/utils/string";
import { useState } from "react";
import { Timer } from "@/components/Timer";

const BattlePage = ({ activeBattle: battle }: { activeBattle: ActiveBattleReturnData }) => {
    const submitAnswer = useMutation(api.battle.mutations.submitAnswer);

    const problem: Problem = { expression: battle.currentExpression };
    
    const onAnswer = async (answer: string) => {
        await submitAnswer({ answer });
    };

    const myUsername = capitalize(battle?.myUsername);
    const opponentUsername = capitalize(battle?.opponentUsername);

    const timer = battle.mode == 'survival' ? 
        <Timer startTimeMillis={battle.startTime} durationSeconds={120} /> 
        : null;

    return (
        <section className="flex justify-center lg:px-10">
            <div className="max-w-5xl w-full min-h-dvh py-4 sm:px-6 flex flex-col items-center justify-between">
                <div className="w-full">
                    <ProgressBar 
                        currentStep={battle.currentQuestionIndex} 
                        stepCount={battle.questionCount}
                        rightContent={timer}
                        barText={`${battle.mode.toUpperCase()}!`}
                    />

                    {/* stats */}
                    <div className="flex w-full justify-between items-center">
                        <div className="p-5 flex flex-col gap-1.5">
                            <div className="text-3xl font-bold">{myUsername}</div>
                            <div className="font-medium text-2xl">{battle.myScore} points</div>
                        </div>
                        <div className="text-2xl font-bold -mt-9">vs.</div>
                        <div className="p-5 flex flex-col gap-1.5 items-end">
                            <div className="text-3xl font-bold">{opponentUsername}</div>
                            <div className="font-medium text-2xl">{battle.opponentScore} points</div>
                        </div>
                    </div>
                </div>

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
