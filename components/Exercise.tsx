'use client';

import { useRef, useState } from "react";
import Numpad, { NumpadHandle } from "./Numpad";
import { ExerciseMode, Problem } from "@/types";
import { useAuth } from "@clerk/nextjs";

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
            await fetch('/api/attempts', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    mode: mode,
                    expression: problem.expression,
                    correctAnswer: problem.answer,
                    givenAnswer: givenAnswer,
                    timeMs: 10000, // **replace later**
                }),
            });
        } catch (err: any) {} // disregard failure for now
    };

    const onSubmit = (answer: string) => {
        answer.trim().replace(',', '.');
        let isCorrect = true;

        try {
            const answerValue = Number(answer);
            if (answerValue != problem.answer) isCorrect = false;
        } catch {
            isCorrect = false;
        }

        // correct answer
        if (isCorrect) {
            if (!hasAnswered) registerAttempt(answer);
            setAnsweredIncorrectly(false);
            numpadRef.current?.clear(); // clear after submit
            onCorrectAnswer();
        } 
        
        // incorrect answer
        else {
            if (!hasAnswered) registerAttempt(answer);
            setAnsweredIncorrectly(true);
        }

        setHasAnswered(true);
    };

    const numpadRef = useRef<NumpadHandle>(null);

    const [answeredIncorrectly, setAnsweredIncorrectly] = useState(false);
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
                    showError={answeredIncorrectly}
                />
            </div>
        </div>
    );
};

export default Exercise;
