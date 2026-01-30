'use client';

import { useRef, useState } from "react";
import Numpad, { NumpadHandle } from "./Numpad";
import { Problem } from "@/app/practice/config";

interface ExerciseProps {
    problem: Problem;
    onCorrectAnswer: () => void;
}

const Exercise = ({ problem, onCorrectAnswer }: ExerciseProps) => {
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
        <div>
            <h1 className="text-center py-3 text-5xl font-bold select-none">
                {problem?.expression}
            </h1>
            <div className="bg-surface sm:bg-surface-2 h-1 w-full"></div> {/* divider */}
            <Numpad 
                ref={numpadRef}
                onSubmit={onSubmit} 
                onHint={() => {}}
                showError={answeredIncorrectly}
            />
        </div>
    );
};

export default Exercise;
