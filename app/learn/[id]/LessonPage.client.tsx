'use client';

import ProgressBar from "@/app/practice/ProgressBar.client";
import { useRouter } from "next/navigation";
import { ReactNode, useState } from "react";

const LessonPageClient = ({ children }: { children: ReactNode }) => {
    const router = useRouter();

    const onExit = () => {
        router.back();
    }

    const onContinue = () => {
        setCurrentStep(currentStep + 1);
    }

  const stepCount = 5;
  const [currentStep, setCurrentStep] = useState(0);

  return (
    <section className="flex justify-center lg:px-10">
        <div className="max-w-5xl w-full min-h-dvh flex flex-col items-center justify-between">
            <div className="w-full">
                <ProgressBar currentStep={currentStep} stepCount={stepCount} onExit={onExit} />
            </div>

            <div className="py-4 sm:px-6 sm:max-w-5xl w-full flex items-center">
                <div className="rounded-4xl sm:py-5 sm:bg-surface w-full flex gap-5 flex-col items-center justify-center">
                    {/* <h1 className="text-center py-3 text-5xl font-bold select-none">
                      title
                    </h1>
                    <div className="bg-surface sm:bg-surface-2 h-1 w-full"></div>
                    <div className="px-4 sm: p-0">
                        Very large numbers should be added in chunks.
                    </div>
                    <div>
                        Think in thousands, not digits.
                    </div> */}
                    {children}
                    {/* <div className={cn(
                            '[&>*:nth-child(1)]:p-5',
                            '[&>*:nth-child(1)]:bg-red-500',
                            '[&_h1]:text-blue-600',
                        )}>
                        {children}
                    </div> */}
                </div>
            </div>

            <div className="bg-surface w-full flex justify-center p-5">
                <button onClick={onContinue} className="btn btn-primary">
                    Continue
                </button>
            </div>

            {/* put in middle on larger screens */}
            {/* <div className="hidden sm:block"></div> */}
        </div>
    </section>
  );
};

export default LessonPageClient;
