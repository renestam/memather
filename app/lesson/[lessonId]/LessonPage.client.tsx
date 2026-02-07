'use client';

import ProgressBar from "@/app/practice/ProgressBar.client";
import { cn } from "@/utils/className";
import { useRouter } from "next/navigation";
import React from "react";
import { ReactNode, useState } from "react";
import StepWrapper from "./StepWrapper";
import { getEncouragingPhrase } from "@/utils/encouragingPhrase";
import Exercise from "@/components/Exercise";
import TransitionContainer from "@/components/TransitionContainer";
import { LessonMetaEntry } from "@/types";

const LessonPageClient = ({ children, metaEntry }: { children: ReactNode, metaEntry: LessonMetaEntry }) => {
    const router = useRouter();

    const onExit = () => {
        router.push(`/learn?course=${metaEntry.course}`);
    }

    const onContinue = () => {
        // lesson finished: save progress
        if (currentStep + 1 == stepCount) {
            console.log('yes!');
            saveLessonProgress();
        }

        // show next step
        setCurrentStep(v => v + 1);
    }

    const onRepeatLesson = () => {
        setCurrentStep(0);
    }

    const onNextLesson = async () => {
        router.push(`/lesson/${metaEntry.nextId}`);
    }

    const saveLessonProgress = async () => {
        try {
            await fetch('/api/lesson', {
                method: 'POST',
                body: JSON.stringify({ lessonId: metaEntry.id }),
            });
        } catch (e) {} // disregard failure for now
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

    const transitionKey = !isExerciseStep ? currentStep : isFinished; // don't transition between exercises

    return (
        <section className="flex justify-center lg:px-10">
            <div className="max-w-5xl w-full min-h-dvh flex flex-col items-center justify-between">
                <div className="w-full">
                    <ProgressBar currentStep={currentStep} stepCount={stepCount} onExit={onExit} />
                </div>
                
                <TransitionContainer 
                    keyName={transitionKey} 
                    className="py-4 sm:px-6 sm:max-w-5xl w-full flex items-center" 
                >
                    <div className="rounded-4xl sm:py-5 sm:bg-surface w-full flex flex-col text-start justify-center">
                        {/* title */}
                        {(!isExerciseStep || isFinished) && <div>
                            <h1 className={cn(
                                "py-3 select-none px-5 min-[25rem]:px-8",
                                isFinished 
                                    ? "text-4xl sm:text-5xl font-bold items-center text-center" 
                                    : "text-3xl font-semibold items-start sm:items-center text-start sm:text-center",
                            )}>
                                {isFinished ? (metaEntry.nextId ? getEncouragingPhrase() : 'Course complete!') : meta.title}
                            </h1>
                            <div className="divider-2" />
                        </div>}
                        
                        {/* content steps */}
                        {!isExerciseStep && <div className="px-5 min-[25rem]:px-8 flex justify-start sm:justify-center">
                            <StepWrapper currentStep={currentStep}>{contentSteps}</StepWrapper>
                        </div>}
                        
                        {/* button desktop */}
                        {!isExerciseStep && <div className="flex justify-end w-full px-5">
                            <button onClick={onContinue} className="hidden sm:block btn btn-primary">
                                Continue
                            </button>
                        </div>}

                        {/* exercise numpad */}
                        {isExerciseStep && !isFinished && <Exercise 
                            mode='lesson'
                            problem={exerciseSteps[currentStep - contentSteps.length]}
                            onCorrectAnswer={onContinue}
                        />}

                        {/* end buttons */}
                        {isFinished && 
                        <div className="flex gap-3 justify-center flex-wrap px-3">
                            {metaEntry.nextId && <button onClick={onNextLesson} className="btn btn-primary">
                                Next Lesson
                            </button>}
                            <button onClick={onExit} className={metaEntry.nextId ? "btn btn-secondary" : "btn btn-primary"}>
                                Go Back
                            </button>
                            <button onClick={onRepeatLesson} className="btn btn-secondary">
                                Repeat
                            </button>
                        </div>
                        }
                    </div>
                </TransitionContainer>

                {/* button mobile */}
                {!isExerciseStep && <div className="sm:hidden bg-surface w-full flex justify-center p-5">
                    <button onClick={onContinue} className="btn btn-primary">
                        Continue
                    </button>
                </div>}

                {/* put in middle on larger screens and when finished */}
                <div className={isFinished ? "" : "hidden sm:block"} />
            </div>
        </section>
    );
};

export default LessonPageClient;
