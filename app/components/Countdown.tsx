"use client";

import { useState, useEffect } from "react";

interface CountdownProps {
  targetDate: string; // ISO date string
  onComplete?: () => void;
}

export function Countdown({ targetDate, onComplete }: CountdownProps) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const target = new Date(targetDate).getTime();
      const now = new Date().getTime();
      const difference = target - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      } else {
        setIsComplete(true);
        onComplete?.();
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, [targetDate, onComplete]);

  if (isComplete) {
    return (
      <div className="text-center animate-pulse">
        <p className="text-4xl font-bold text-white mb-4">🎁</p>
        <p className="text-2xl font-bold text-white">It's here!</p>
      </div>
    );
  }

  return (
    <div className="text-center">
      <p className="text-sm text-white/80 mb-4">Your gift arrives in:</p>
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-white/20 backdrop-blur rounded-lg p-4">
          <div className="text-3xl font-bold text-white">{timeLeft.days}</div>
          <div className="text-xs text-white/80">Days</div>
        </div>
        <div className="bg-white/20 backdrop-blur rounded-lg p-4">
          <div className="text-3xl font-bold text-white">{timeLeft.hours}</div>
          <div className="text-xs text-white/80">Hours</div>
        </div>
        <div className="bg-white/20 backdrop-blur rounded-lg p-4">
          <div className="text-3xl font-bold text-white">
            {timeLeft.minutes}
          </div>
          <div className="text-xs text-white/80">Minutes</div>
        </div>
        <div className="bg-white/20 backdrop-blur rounded-lg p-4">
          <div className="text-3xl font-bold text-white">
            {timeLeft.seconds}
          </div>
          <div className="text-xs text-white/80">Seconds</div>
        </div>
      </div>
    </div>
  );
}
