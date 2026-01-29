'use client';

import ProgressBar from "@/app/practice/ProgressBar.client";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";
import React, { useRef } from "react";
import { ReactNode, useState } from "react";
import StepWrapper from "./StepWrapper";
import { LessonMetaEntry } from "@/lessons/lessons";
import { getEncouragingPhrase } from "@/utils/encouragingPhrase";
import Numpad, { NumpadHandle } from "@/components/Numpad";

const LessonPageClient = ({ children, metaEntry }: { children: ReactNode, metaEntry: LessonMetaEntry }) => {
    const router = useRouter();

    const onExit = () => {
        router.back();
    }

    const onContinue = () => {
        setCurrentStep(v => v + 1);
    }

    const meta = metaEntry.meta;

    const contentSteps = React.Children.toArray(children).filter(
        // ignore empty fragments or components with no type
        (child) =>React.isValidElement(child) && child.type !== React.Fragment
    );
    const exerciseSteps = metaEntry.meta?.exercises ?? [];

    const stepCount = contentSteps.length + exerciseSteps.length;
    const [currentStep, setCurrentStep] = useState(0);
    
    const isExerciseStep = currentStep >= contentSteps.length;
    const isFinished = currentStep == stepCount;

    console.log(isExerciseStep);

    // -- Numpad Setup --
    const numpadRef = useRef<NumpadHandle>(null);
    
    const onSubmit = (answer: string) => {
    let isCorrect = true;
    try {
        const answerValue = Number(answer.trim().replace(',', '.'));
        if (answerValue != exerciseSteps[currentStep].answer) isCorrect = false;
    } catch {
        isCorrect = false;
    }

    if (isCorrect) {
        setAnsweredIncorrectly(false);
        setCurrentStep(prev => Math.min(prev + 1, stepCount)); // increment step
        numpadRef.current?.clear(); // clear after submit
    } else {
        setAnsweredIncorrectly(true);
    }
    }

    const [answeredIncorrectly, setAnsweredIncorrectly] = useState(false);

    return (
        <section className="flex justify-center lg:px-10">
            <div className="max-w-5xl w-full min-h-dvh flex flex-col items-center justify-between">
                <div className="w-full">
                    <ProgressBar currentStep={currentStep} stepCount={stepCount} onExit={onExit} />
                </div>

                {<div className="py-4 sm:px-6 sm:max-w-5xl w-full flex items-center">
                    <div className="rounded-4xl sm:py-5 sm:bg-surface w-full flex gap-5 flex-col text-start justify-center">
                        {/* title */}
                        {<h1 className={cn(
                            "py-3 select-none px-5",
                            isFinished ? "text-5xl font-bold items-center text-center" : "text-3xl font-semibold items-start sm:items-center text-start sm:text-center",
                        )}>
                            {isFinished ? getEncouragingPhrase() : meta.title}
                        </h1>}
                        {<div className="bg-surface sm:bg-surface-2 h-1 w-full"></div>}
                        
                        {/* content steps */}
                        {!isExerciseStep && <div className="px-5">
                            <StepWrapper currentStep={currentStep}>{contentSteps}</StepWrapper>
                        </div>}
                        
                        {/* button desktop */}
                        {!isExerciseStep && <div className="flex justify-end w-full px-5">
                            <button onClick={onContinue} className="hidden sm:block btn btn-primary">
                                Continue
                            </button>
                        </div>}

                        {/* exercise numpad */}
                        {isExerciseStep && 
                            <div className="px-4 sm:p-0">
                                <Numpad 
                                    ref={numpadRef}
                                    onSubmit={onSubmit} 
                                    onHint={() => {}}
                                    showError={answeredIncorrectly}
                                />
                            </div>
                        }
                    </div>
                </div>}

                {/* button mobile */}
                {!isExerciseStep && <div className="sm:hidden bg-surface w-full flex justify-center p-5">
                    <button onClick={onContinue} className="btn btn-primary">
                        Continue
                    </button>
                </div>}

                {/* put in middle on larger screens */}
                <div className="hidden sm:block"></div>
            </div>
        </section>
    );
};

export default LessonPageClient;
