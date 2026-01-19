'use client';

import Numpad, { NumpadHandle } from "@/components/Numpad";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";

const PracticePage = () => {
  const router = useRouter();

  const onExit = () => {
      router.push('/');
  }

  const numpadRef = useRef<NumpadHandle>(null);

  const onSubmit = (answer: string) => {
    try {
      const answerValue = Number(answer.trim());
      if (answerValue != correctAnswer) return;
    } catch {
      return;
    }

    setCurrentStep(prev => Math.min(prev + 1, stepCount)); // increment step
    numpadRef.current?.clear(); // clear after submit
  }

  const expression = "14+7";
  const correctAnswer = 21;

  const stepCount = 10;
  const [currentStep, setCurrentStep] = useState(0);
  const stepPercentage = currentStep / stepCount * 100;

  return (
    <section className="flex justify-center lg:px-10 bg-bg">
        <div className="max-w-5xl w-full min-h-dvh flex flex-col items-center justify-between">
            <div className="w-full">
                {/* top bar */}
                <div className="w-full flex gap-4 items-center justify-between px-6 py-3">
                    <button className="text-lg cursor-pointer" onClick={onExit}>❌</button>
                    <div className="w-full h-4.5 bg-muted-2 rounded-full">
                        <div 
                          className="min-w-4.5 h-4.5 rounded-full bg-primary transition-all duration-1000 ease-out"
                          style={{ width: `${stepPercentage}%` }}
                        ></div>
                    </div>
                    <div className="font-bold text-xl">{currentStep}/{stepCount}</div>
                </div>
            </div>

            {/* numpad */}
            <div className="py-4 sm:px-6 sm:max-w-5xl w-full flex items-center">
                <div className="rounded-4xl sm:py-5 sm:bg-surface w-full flex gap-5 flex-col items-center justify-center">
                    <h1 className="text-center py-3 text-5xl font-bold select-none">{expression}</h1>
                    <div className="bg-surface sm:bg-surface-2 h-1 w-full"></div>
                    <div className="px-4 sm: p-0">
                        <Numpad 
                          ref={numpadRef}
                          onSubmit={onSubmit} 
                          onHint={() => {}}
                        />
                    </div>
                </div>
            </div>

            {/* put numpad in middle on larger screens */}
            <div className="hidden sm:block"></div>
        </div>
    </section>
  )
}

export default PracticePage;
