'use client';

import { useRef, useState } from "react";
import Numpad, { NumpadHandle } from "./Numpad";
import { Problem } from "@/types/problem";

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
