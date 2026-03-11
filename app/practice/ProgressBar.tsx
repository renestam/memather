'use client';

import { Timer } from "@/components/Timer";
import { cn } from "@/utils/className";
import { useEffect, useState } from "react";

interface ProgressBarProps {
  onExit?: () => void;
  currentStep?: number;
  stepCount?: number;
  timerStartMillis?: number;
  timerLengthMillis?: number;
  barText?: string;
  rightContent?: React.ReactNode;
}

const ProgressBar = ({ 
  onExit, 
  currentStep, 
  stepCount, 
  rightContent, 
  barText, 
  timerStartMillis, 
  timerLengthMillis 
}: ProgressBarProps) => {
  let initialProgress = 0;
  if (stepCount && currentStep) {
    if (stepCount > 0) {
      initialProgress = Math.min(1, Math.max(0, (currentStep / stepCount)))
    }
  } 

  const [progress, setProgress] = useState(initialProgress);
  console.log(progress);

  const isTimer = timerStartMillis && timerLengthMillis;
  useEffect(() => {
    if (!timerStartMillis || !timerLengthMillis) return;
    const interval = setInterval(() => {
      setProgress(initialProgress = Math.min(1, (Date.now() - timerStartMillis) / timerLengthMillis));
    }, 10000);
    return () => clearInterval(interval);
  }, [timerStartMillis, timerLengthMillis]);

  const timer = timerStartMillis && timerLengthMillis && 
    <Timer startTimeMillis={timerStartMillis} durationMillis={timerLengthMillis} />;

  rightContent = rightContent || timer || `${currentStep}/${stepCount}`;

  return (
    <div className="w-full flex gap-4 items-center justify-between px-6 py-3">
      {onExit && <button
        type="button"
        className="text-lg cursor-pointer"
        onClick={onExit}
        aria-label="Exit"
      >
        ❌
      </button>}

      <div className="w-full h-4.5 bg-muted-2 rounded-full overflow-hidden">
        <div
          className={cn(
            "h-full min-w-4.5 rounded-full bg-primary transition-[width] duration-500 ease-out",
            "flex items-center justify-start px-[.4rem] pb-px text-sm font-bold"
          )}
          style={{ width: `${progress*100}%` }}
        >
          {barText}
        </div>
        
      </div>

      <div className="font-bold text-xl whitespace-nowrap">
        {rightContent}
      </div>
    </div>
  );
};

export default ProgressBar;
