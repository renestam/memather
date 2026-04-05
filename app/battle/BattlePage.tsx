'use client';

import Exercise from "@/components/Exercise";
import { api } from "@/convex/_generated/api";
import { Problem } from "@/core/types";
import { useMutation } from "convex/react";
import ProgressBar from "../../components/ProgressBar";
import { ActiveBattleData } from "@/convex/battle/types";
import { capitalize } from "@/utils/string";
import { Timer } from "@/components/Timer";
import { getDefeatPhrase, getEncouragingPhrase } from "@/utils/encouragingPhrase";
import { cn } from "@/utils/className";
import { battleConfig } from "@/core/config";
import TransitionContainer from "@/components/TransitionContainer";
import { getEmojiNumber } from "@/utils/emojis";

interface Props {
    activeBattle: ActiveBattleData;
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
    const roundGap = battle.isRoundGap;

    const transitionKey = finished ? 0 : cooldown ? 1 : roundGap ? 2 : 3;

    const myUsername = capitalize(battle?.myUsername);
    const opponentUsername = capitalize(battle?.opponentUsername);

    const showExercise = !cooldown && !roundGap && !finished && !battle.isOutOfGuesses;
    const survival = battle.mode == 'survival';

    const getStrikesText = (strikes: number) => {
        switch (strikes) {
            case 0: return '❤️❤️❤️';
            case 1: return '❤️❤️🖤';
            case 2: return '❤️🖤🖤';
            default: return '🖤🖤🖤';
        }
    };

    const getScoreText = (correctAnswers: number) => {
        return '✅' + getEmojiNumber(correctAnswers);
    };

    return (
        <section className="flex justify-center lg:px-10">
            <div className="max-w-5xl w-full min-h-dvh py-4 sm:px-6 flex flex-col items-center justify-between">
                <div className="w-full">
                    {battle.mode == 'survival' && <ProgressBar 
                        barText={`${battle.mode.toUpperCase()}!`}
                        timerStartMillis={battle.startTime}
                        timerLengthMillis={battleConfig.survivalLengthMil}
                    />}
                    {battle.mode == 'quickfire' && <ProgressBar 
                        barText={`${battle.mode.toUpperCase()}!`}
                        currentStep={battle.currentQuestionIndex} 
                        stepCount={battle.questionCount}
                    />}

                    <div className="flex flex-wrap gap-x-25 gap-y-5 w-full justify-center items-center sm:pt-5 pb-2 sm:pb-10 px-5">
                        <div className="flex flex-col items-center text-center gap-1.5">
                            <div className="text-3xl font-bold">{myUsername}</div>
                            <div className="font-medium text-2xl text-onbg-2 flex gap-1.5">
                                <div>{getScoreText(battle.myScore)}</div>
                                {survival && <div>{getStrikesText(battle.myStrikes)}</div>}
                            </div>
                        </div>
                        <div className="flex flex-col items-center text-center gap-1.5">
                            <div className="text-3xl font-bold">{opponentUsername}</div>
                            <div className="font-medium text-2xl text-onbg-2 flex gap-1.5">
                                <div>{getScoreText(battle.opponentScore)}</div>
                                {survival && <div>{getStrikesText(battle.opponentStrikes)}</div>}
                            </div>
                        </div>
                    </div>
                    {!finished && <div className="sm:hidden divider-2"/>}
                </div>

                <div className="h-full w-full flex flex-col justify-end sm:justify-center">
                    <TransitionContainer 
                        keyName={transitionKey}
                        className="rounded-4xl h-full sm:h-auto sm:py-5 sm:bg-surface w-full flex gap-5 flex-col items-center justify-center"
                    >
                        {showExercise && <div className="w-full h-full flex items-end">
                            <Exercise problem={problem} mode="battle" onAnswer={onAnswer} />    
                        </div>}

                        {finished && <div className="w-full flex flex-col items-center">
                            <h1 className={cn(
                                "py-3 select-none px-5 min-[25rem]:px-8",
                                "text-4xl sm:text-5xl font-bold items-center text-center" ,
                            )}>
                                {battle.isDraw ? 'Draw!🤨' : battle.isVictory ? getEncouragingPhrase() : getDefeatPhrase()}
                            </h1>
                            <div className="text-center px-5 text-xl max-w-lg">
                                {battle.isDraw ? "A close battle. Well played, dear mather!" : battle.isVictory 
                                    ? "You won this battle! Keep it going with another one?"
                                    : "You didn't win this one, but don't worry! Just keep practicing, your time will come!🔥"
                                }
                            </div>

                            <div className="divider-2" />

                            <div className="flex gap-3">
                                <button className="btn btn-primary" onClick={onPlayAgain}>Play Again</button>
                                <button className="btn btn-secondary" onClick={onLeave}>Go Back</button>
                            </div>
                        </div>}

                        {cooldown && <div className="w-full flex flex-col items-center">
                            <h1 className={cn(
                                "py-3 select-none px-5 min-[25rem]:px-8",
                                "text-3xl font-bold items-start sm:items-center text-start sm:text-center",
                            )}>
                                Incorrect...😒
                            </h1>
                            <div className="divider-2" />
                            <Timer startTimeMillis={Date.now()} durationMillis={battleConfig.quickfireCooldownMil} showLowTimeWarning />
                        </div>}

                        {roundGap && !finished && <div className="w-full flex flex-col items-center">
                            <h1 className={cn(
                                "py-3 select-none px-5 min-[25rem]:px-8",
                                "text-3xl font-medium items-start sm:items-center text-start sm:text-center",
                            )}>
                                <b>{capitalize(battle.roundWinnerUsername)}</b> won this round!🥳
                            </h1>
                            <div className="divider-2" />
                            <Timer startTimeMillis={Date.now()} durationMillis={battleConfig.quickfireRoundGapMil} />
                        </div>}

                        {battle.isOutOfGuesses && !finished && <div className="w-full flex flex-col items-center">
                            <h1 className={cn(
                                "py-3 select-none px-5 min-[25rem]:px-8",
                                "text-3xl font-bold items-start sm:items-center text-start sm:text-center",
                            )}>
                                3 strikes! You're out.
                            </h1>
                            <div className="text-center px-5 text-xl max-w-lg">
                                But there's still a chance! Stick around to see what happens. Or do something else if you're feeling the fumes.
                            </div>
                            <div className="divider-2" />

                            <div className="flex gap-3">
                                <button className="btn btn-primary" onClick={onPlayAgain}>Play Again</button>
                                <button className="btn btn-secondary" onClick={onLeave}>Go Back</button>
                            </div>
                        </div>}
                    </TransitionContainer>
                </div>

                {/* center content */}
                <div></div>
            </div>
        </section>
    );
}

export default BattlePage;
