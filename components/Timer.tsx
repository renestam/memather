import { cn } from "@/utils/className";
import { useState, useEffect } from "react";

interface Props {
  startTimeMillis: number;
  durationMillis: number;
  showLowTimeWarning?: boolean;
}

export const Timer = ({ startTimeMillis, durationMillis, showLowTimeWarning }: Props) => {
  const endTime = startTimeMillis + durationMillis;
  
  const [timeLeft, setTimeLeft] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      const remaining = endTime - Date.now();
      
      if (remaining <= 0) {
        setTimeLeft(0);
        clearInterval(interval);
      } else {
        setTimeLeft(remaining);
      }
    }, 100);

    return () => clearInterval(interval);
  }, [endTime]);

  const secondsLeft = Math.ceil(timeLeft / 1000);
  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;

  return (
    <div className={cn(
      'text-2xl font-bold',
      showLowTimeWarning && secondsLeft < 10 ? 'text-red-500 animate-pulse' : '',
    )}>
      {minutes}:{seconds.toString().padStart(2, '0')}
    </div>
  );
};
