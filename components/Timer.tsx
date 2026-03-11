import { useState, useEffect } from "react";

interface Props {
  startTimeMillis: number;
  durationMillis: number;
}

export const Timer = ({ startTimeMillis, durationMillis }: Props) => {
  const endTime = startTimeMillis + durationMillis;

  // state to hold the remaining milliseconds
  const [timeLeft, setTimeLeft] = useState(endTime - Date.now());

  useEffect(() => {
    const interval = setInterval(() => {
      const remaining = endTime - Date.now();
      
      if (remaining <= 0) {
        setTimeLeft(0);
        clearInterval(interval);
      } else {
        setTimeLeft(remaining);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [endTime]);

  // formatting for the UI
  const secondsLeft = Math.ceil(timeLeft / 1000);
  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;

  return (
    <div className={`text-2xl font-bold ${secondsLeft < 10 ? 'text-red-500 animate-pulse' : ''}`}>
      {minutes}:{seconds.toString().padStart(2, '0')}
    </div>
  );
};
