'use client';

import { useRef, useState } from "react";
import Numpad, { NumpadHandle } from "./Numpad";
import { ExerciseMode, Problem } from "@/core/types";
import { useAuth } from "@clerk/nextjs";
import { getNumberFromString } from "@/utils/numberString";
import { evaluateExpression } from "@/utils/expression";
import { isCorrectAnswer } from "@/utils/correctAnswer";

interface ExerciseProps {
    problem: Problem;
    mode: ExerciseMode;
    hideNumpad?: boolean;
    onAnswer?: (answer: string) => void;
    onCorrectAnswer?: () => void;
    onIncorrectAnswer?: () => void;
}

const Exercise = ({ problem, mode, hideNumpad, onAnswer, onCorrectAnswer, onIncorrectAnswer }: ExerciseProps) => {
    const { isSignedIn, isLoaded } = useAuth();

    const registerAttempt = async (givenAnswer: string) => {
        if (!isLoaded! || !isSignedIn) return; // don't register if not signed in
        
        try {
            await fetch('/api/exercise', {
                method: 'POST',
                body: JSON.stringify({
                    mode,
                    expression: problem.expression,
                    answer: givenAnswer,
                }),
            });
        } catch {} // disregard failure for now
    };

    const onSubmit = (answer: string) => {
        const givenAnswer = getNumberFromString(answer);
        const correctAnswer = evaluateExpression(problem.expression);
        const isCorrect = isCorrectAnswer(givenAnswer, correctAnswer);

        if (!hasAnswered) registerAttempt(answer);

        // correct answer
        if (isCorrect) {
            setHasAnswered(false);
            numpadRef.current?.clear(); // clear after submit
            onCorrectAnswer?.();
        } 
        
        // incorrect answer
        else {
            setHasAnswered(true);
            onIncorrectAnswer?.();
        }

        // any answer
        onAnswer?.(answer);
    };

    const numpadRef = useRef<NumpadHandle>(null);

    const [hasAnswered, setHasAnswered] = useState(false);

    return (
        <div className="w-full flex flex-col items-center">
            <h1 className="text-center py-2 text-5xl text-onbg sm:text-onsurface font-bold select-none">
                {problem?.expression}
            </h1>
            <div className="divider-2" />
            <div 
                className="px-3 max-w-65 [@media(min-height:45rem)]:max-w-75 [@media(min-height:60rem)]:max-w-none"
                style={{ visibility: hideNumpad ? 'hidden' : 'visible' }}
            >
                <Numpad 
                    ref={numpadRef}
                    onSubmit={onSubmit} 
                    onHint={() => {}}
                    showError={hasAnswered}
                />
            </div>
        </div>
    );
};

export default Exercise;
