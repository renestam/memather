'use client';

import Numpad, { NumpadHandle } from "@/components/Numpad";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import ProgressBar from "./ProgressBar.client";
import { Problem } from "./ExercisePage";
import { getEncouragingPhrase } from "@/utils/encouragingPhrase";

const ExercisePageClient = ({ problems }: { problems: Problem[]}) => {
  const router = useRouter();

  const onExit = () => {
      router.replace('/practice');
  }

  const onPlayAgain = () => {
    setCurrentStep(0);
    router.refresh();
  }

  const numpadRef = useRef<NumpadHandle>(null);

  const onSubmit = (answer: string) => {
    let isCorrect = true;
    try {
      const answerValue = Number(answer.trim().replace(',', '.'));
      if (answerValue != problems[currentStep].answer) isCorrect = false;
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
  

  const stepCount = problems.length;
  const [currentStep, setCurrentStep] = useState(0);
  const isFinished = currentStep == stepCount;

  const [answeredIncorrectly, setAnsweredIncorrectly] = useState(false);

  return (
    <section className="flex justify-center lg:px-10">
        <div className="max-w-5xl w-full min-h-dvh flex flex-col items-center justify-between">
            <div className="w-full">
                <ProgressBar currentStep={currentStep} stepCount={stepCount} onExit={onExit} />
            </div>

            <div className="py-4 sm:px-6 sm:max-w-5xl w-full flex items-center">
                <div className="rounded-4xl sm:py-5 sm:bg-surface w-full flex gap-5 flex-col items-center justify-center">
                    <h1 className="text-center py-3 text-5xl font-bold select-none">
                      {isFinished ? getEncouragingPhrase() : problems[currentStep].expression}
                    </h1>
                    <div className="bg-surface sm:bg-surface-2 h-1 w-full"></div>
                    {!isFinished && 
                      <div className="px-4 sm:p-0">
                          <Numpad 
                            ref={numpadRef}
                            onSubmit={onSubmit} 
                            onHint={() => {}}
                            showError={answeredIncorrectly}
                          />
                      </div>
                    }
                    {isFinished && 
                      <div className="flex gap-5">
                        <button onClick={onPlayAgain} className="btn btn-primary">
                          Play Again
                        </button>
                        <button onClick={onExit} className="btn btn-secondary">
                          Go Back
                        </button>
                      </div>
                    }
                </div>
            </div>

            {/* center content */}
            <div className={isFinished ? '' : 'hidden sm:block'}></div>
        </div>
    </section>
  )
}

export default ExercisePageClient;
