import { useState, useEffect } from "react";

interface Props {
  startTimeMillis: number;
  durationSeconds: number;
}

export const Timer = ({ startTimeMillis, durationSeconds }: Props) => {
  // calculate the exact end time once
  const endTime = startTimeMillis + durationSeconds * 1000;

  // state to hold the "live" remaining milliseconds
  const [timeLeft, setTimeLeft] = useState(endTime - Date.now());

  useEffect(() => {
    // update the timer every 100ms for extra smoothness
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
