"use client";

import { useState, useEffect } from "react";

interface GiftCountdownProps {
  giftArrivalDate: string; // ISO date string
}

export function GiftCountdown({ giftArrivalDate }: GiftCountdownProps) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const target = new Date(giftArrivalDate).getTime();
      const now = new Date().getTime();
      const difference = target - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, [giftArrivalDate]);

  return (
    <div className="text-center backdrop-blur-md bg-white/10 rounded-3xl p-8 max-w-2xl mx-auto border border-white/20">
      <p className="text-5xl mb-6">🎁</p>
      <p className="text-white text-xl font-semibold mb-6">
        Your gift is on its way!
      </p>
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
      <p className="text-white/70 text-sm mt-6">
        until it arrives at your door 💌
      </p>
    </div>
  );
}
