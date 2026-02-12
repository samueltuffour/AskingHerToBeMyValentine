"use client";

import { useState } from "react";

interface YesNoButtonsProps {
  onYes: () => void;
}

export function YesNoButtons({ onYes }: YesNoButtonsProps) {
  const [noCount, setNoCount] = useState(0);

  const handleNo = () => {
    setNoCount(noCount + 1);
  };

  // Calculate sizes - No button shrinks, Yes button grows
  const noScale = Math.max(0.3, 1 - noCount * 0.15); // Minimum 30% scale
  const yesScale = 1 + noCount * 0.3; // Grows with each No click

  return (
    <div className="flex flex-wrap gap-6 justify-center items-center min-h-32">
      <button
        onClick={handleNo}
        style={{
          transform: `scale(${noScale})`,
          transition: "transform 0.2s ease",
        }}
        className="px-8 py-3 bg-gray-400 hover:bg-gray-500 text-white font-bold rounded-full transition-colors duration-200 origin-center whitespace-nowrap"
      >
        No
      </button>

      <button
        onClick={onYes}
        style={{
          transform: `scale(${yesScale})`,
          transition: "transform 0.2s ease",
        }}
        className="px-8 py-3 bg-red-500 hover:bg-red-600 text-white font-bold rounded-full transition-colors duration-200 origin-center whitespace-nowrap"
      >
        Yes!
      </button>
    </div>
  );
}
