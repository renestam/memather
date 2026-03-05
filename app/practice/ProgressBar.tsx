import { cn } from "@/utils/className";

interface ProgressBarProps {
  currentStep: number;
  stepCount: number;
  barText?: string;
  onExit?: () => void;
  rightContent?: React.ReactNode;
}

const ProgressBar = ({ currentStep, stepCount, onExit, rightContent, barText }: ProgressBarProps) => {
  const progress =
    stepCount > 0
      ? Math.min(100, Math.max(0, (currentStep / stepCount) * 100))
      : 0;

  rightContent = rightContent || `${currentStep}/${stepCount}`;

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
          style={{ width: `${progress}%` }}
        >
          {barText}
        </div>
        
      </div>

      <div className="font-bold text-xl whitespace-nowrap">{rightContent}</div>
    </div>
  );
};

export default ProgressBar;
