'use client';

import { useRef, useState } from "react";
import Numpad, { NumpadHandle } from "./Numpad";
import { Problem } from "@/types/problem";

interface ExerciseProps {
    problem: Problem;
    onCorrectAnswer: () => void;
}

const Exercise = ({ problem, onCorrectAnswer }: ExerciseProps) => {
    const registerAttempt = async () => {
        try {
            const res = await fetch('/api/attempts', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    problemId: '7b9c2c1e-9d13-4e5d-b3b1-123456789abc',
                    mode: 'practice',
                    expression: '7 × 8',
                    correctAnswer: '56',
                    givenAnswer: 54,
                    timeMs: 1830,
                }),
            });
        const data = await res.json()
        if (!data.ok) {
            setError(data.error)
        }
        } catch (err: any) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    };

    const onSubmit = (answer: string) => {
        let isCorrect = true;
        try {
            const answerValue = Number(answer.trim().replace(',', '.'));
            if (answerValue != problem.answer) isCorrect = false;
        } catch {
            isCorrect = false;
        }

        // correct answer
        if (isCorrect) {
            setAnsweredIncorrectly(false);
            numpadRef.current?.clear(); // clear after submit
            onCorrectAnswer();
        } 
        
        // incorrect answer
        else {
            setAnsweredIncorrectly(true);
        }
    };

    const numpadRef = useRef<NumpadHandle>(null);

    const [answeredIncorrectly, setAnsweredIncorrectly] = useState(false);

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
