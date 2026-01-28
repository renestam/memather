'use client';

import ProgressBar from "@/app/practice/ProgressBar.client";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";
import React from "react";
import { ReactNode, useState } from "react";
import StepWrapper from "./StepWrapper";

const LessonPageClient = ({ children }: { children: ReactNode }) => {
    const router = useRouter();

    const onExit = () => {
        router.back();
    }

    const onContinue = () => {
        setCurrentStep(v => v + 1);
    }

  const stepCount = 5;
  const [currentStep, setCurrentStep] = useState(0);

  const singleChildSelectorClass = `[&>*:nth-child(1)]:bg-red-500 p-10`;

  return (
    <section className="flex justify-center lg:px-10">
        <div className="max-w-5xl w-full min-h-dvh flex flex-col items-center justify-between">
            <div className="w-full">
                <ProgressBar currentStep={currentStep} stepCount={stepCount} onExit={onExit} />
            </div>

            <div className="py-4 sm:px-6 sm:max-w-5xl w-full flex items-center">
                <div className="rounded-4xl sm:py-5 sm:bg-surface w-full flex gap-5 flex-col items-center justify-center">
                    
                    <StepWrapper currentStep={currentStep}>{children}</StepWrapper>

                    <button onClick={onContinue} className="btn btn-primary">
                        Continue
                    </button>
                </div>
            </div>

            <div className="sm:hidden bg-surface w-full flex justify-center p-5">
                <button onClick={onContinue} className="btn btn-primary">
                    Continue
                </button>
            </div>

            {/* put in middle on larger screens */}
            <div className="hidden sm:block"></div>
        </div>
    </section>
  );
};

export default LessonPageClient;
