'use client';

interface ProgressBarProps {
  currentStep: number;
  stepCount: number;
  onExit: () => void;
}

const ProgressBar = ({ currentStep, stepCount, onExit }: ProgressBarProps) => {
  const progress =
    stepCount > 0
      ? Math.min(100, Math.max(0, (currentStep / stepCount) * 100))
      : 0;

  return (
    <div className="w-full flex gap-4 items-center justify-between px-6 py-3">
      <button
        type="button"
        className="text-lg cursor-pointer"
        onClick={onExit}
        aria-label="Exit"
      >
        ❌
      </button>

      <div className="w-full h-4.5 bg-muted-2 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full bg-primary transition-[width] duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="font-bold text-xl whitespace-nowrap">
        {currentStep}/{stepCount}
      </div>
    </div>
  );
};

export default ProgressBar;
