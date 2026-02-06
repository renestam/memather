'use client';

import { useRef, useState } from "react";
import Numpad, { NumpadHandle } from "./Numpad";
import { ExerciseMode, Problem } from "@/types";
import { useAuth } from "@clerk/nextjs";
import { getNumberFromString } from "@/utils/numberString";
import { evaluateExpression } from "@/utils/expression";

interface ExerciseProps {
    problem: Problem;
    mode: ExerciseMode;
    onCorrectAnswer: () => void;
}

const Exercise = ({ problem, mode, onCorrectAnswer }: ExerciseProps) => {
    const { isSignedIn, isLoaded } = useAuth();

    const registerAttempt = async (givenAnswer: string) => {
        if (!isLoaded! || !isSignedIn) return; // don't register if not signed in
        
        try {
            await fetch('/api/exercise', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    mode: mode,
                    expression: problem.expression,
                    answer: givenAnswer,
                }),
            });
        } catch (err: any) {} // disregard failure for now
    };

    const onSubmit = (answer: string) => {
        const givenAnswer = getNumberFromString(answer);
        const correctAnswer = evaluateExpression(problem.expression);
        const answerDifference = Math.abs((correctAnswer ?? 0) - (givenAnswer ?? 0));
        const isCorrect = givenAnswer === correctAnswer || answerDifference < 0.001;

        if (!hasAnswered) registerAttempt(answer);

        // correct answer
        if (isCorrect) {
            setHasAnswered(false);
            numpadRef.current?.clear(); // clear after submit
            onCorrectAnswer();
        } 
        
        // incorrect answer
        else {
            setHasAnswered(true);
        }
    };

    const numpadRef = useRef<NumpadHandle>(null);

    const [hasAnswered, setHasAnswered] = useState(false);

    return (
        <div className="w-full flex flex-col items-center">
            <h1 className="text-center py-2 text-5xl text-onbg sm:text-onsurface font-bold select-none">
                {problem?.expression}
            </h1>
            <div className="divider-2" />
            <div className="px-3">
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
