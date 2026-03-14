'use client';

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Problem } from "@/core/types";
import { getEncouragingPhrase } from "@/utils/encouragingPhrase";

import ProgressBar from "../../components/ProgressBar";
import Exercise from "@/components/Exercise";
import TransitionContainer from "@/components/TransitionContainer";

const ExercisePageClient = ({ problems }: { problems: Problem[]}) => {
  const router = useRouter();

  const onExit = () => {
      router.push('/practice');
  };

  const onPlayAgain = () => {
    setCurrentStep(0);
    router.refresh();
  };

  const stepCount = problems.length;
  const [currentStep, setCurrentStep] = useState(0);
  const isFinished = currentStep == stepCount;

  return (
    <section className="flex justify-center lg:px-10">
        <div className="max-w-5xl w-full min-h-dvh flex flex-col items-center justify-between">
            <div className="w-full">
                <ProgressBar currentStep={currentStep} stepCount={stepCount} onExit={onExit} />
            </div>

            <TransitionContainer keyName={isFinished} className="py-4 sm:px-6 sm:max-w-5xl w-full flex items-center">
                <div className="rounded-4xl sm:py-5 sm:bg-surface w-full flex gap-5 flex-col items-center justify-center">
                    {/* exercise */}
                    {!isFinished && 
                      <Exercise 
                        problem={problems[currentStep]} 
                        mode="practice"
                        onCorrectAnswer={() => setCurrentStep(prev => Math.min(prev + 1, stepCount))} 
                      />
                    }

                    {/* end text */}
                    {isFinished && <div className="w-full">
                      <h1 className="text-center py-3 text-4xl sm:text-5xl font-bold select-none">
                        {getEncouragingPhrase()}
                      </h1>
                      <div className="bg-surface sm:bg-surface-2 h-1 w-full"></div>
                    </div>}

                    {/* end buttons */}
                    {isFinished && 
                      <div className="flex gap-3 justify-center">
                        <button onClick={onPlayAgain} className="btn btn-primary">
                          Play Again
                        </button>
                        <button onClick={onExit} className="btn btn-secondary">
                          Go Back
                        </button>
                      </div>
                    }
                </div>
            </TransitionContainer>

            {/* center content */}
            <div className={isFinished ? '' : 'hidden sm:block'}></div>
        </div>
    </section>
  );
}

export default ExercisePageClient;
