'use client';

import { Timer } from "@/components/Timer";
import { cn } from "@/utils/className";
import { useEffect, useState } from "react";

interface ProgressBarProps {
  onExit?: () => void;
  currentStep?: number; // starting on 0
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
  const stepProgress = stepCount && currentStep != null && stepCount > 0
    ? Math.min(1, Math.max(0, (currentStep  / stepCount)))
    : 0;

  const [timerProgress, setTimerProgress] = useState(0);

  const isTimer = timerStartMillis && timerLengthMillis;
  useEffect(() => {
    if (!isTimer) return;
    const interval = setInterval(() => {
      setTimerProgress(Math.min(1, (Date.now() - timerStartMillis) / timerLengthMillis));
    }, 5000);
    return () => clearInterval(interval);
  }, [timerStartMillis, timerLengthMillis]);

  const timer = isTimer && 
    <Timer startTimeMillis={timerStartMillis} durationMillis={timerLengthMillis} showLowTimeWarning />;

  rightContent = rightContent || timer || `${Math.min(stepCount ?? 0, (currentStep ?? 0) + 1)}/${stepCount}`;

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
            "flex items-center justify-start px-[.4rem] pb-px text-sm font-bold text-white"
          )}
          style={{ width: `${(stepProgress ?? timerProgress ?? 0) * 100}%` }}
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
