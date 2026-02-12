"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

interface PhotoSlideshowProps {
  photos: string[]; // Array of image URLs
  onComplete?: () => void;
}

export function PhotoSlideshow({ photos, onComplete }: PhotoSlideshowProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => {
        if (prev === photos.length - 1) {
          onComplete?.();
          return prev;
        }
        return prev + 1;
      });
    }, 2000); // Change photo every 4 seconds

    return () => clearInterval(timer);
  }, [autoPlay, photos.length, onComplete]);

  const handleNext = () => {
    setAutoPlay(false);
    setCurrentIndex((prev) => {
      if (prev === photos.length - 1) {
        onComplete?.();
        return prev;
      }
      return prev + 1;
    });
  };

  const handlePrev = () => {
    setAutoPlay(false);
    setCurrentIndex((prev) => (prev === 0 ? photos.length - 1 : prev - 1));
  };

  const isLastPhoto = currentIndex === photos.length - 1;

  return (
    <div className="flex flex-col items-center justify-center gap-6 max-w-2xl mx-auto">
      <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-2xl border-4 border-white/30 backdrop-blur">
        {photos.length > 0 ? (
          <div className="relative w-full h-full">
            <Image
              src={photos[currentIndex]}
              alt={`Photo ${currentIndex + 1}`}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-black/30"></div>
          </div>
        ) : (
          <div className="w-full h-full bg-gray-600 flex items-center justify-center">
            <p className="text-white">No photos added yet</p>
          </div>
        )}
      </div>

      <div className="flex gap-2 flex-wrap justify-center">
        {photos.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setAutoPlay(false);
              setCurrentIndex(index);
            }}
            className={`w-3 h-3 rounded-full transition ${
              index === currentIndex ? "bg-white" : "bg-white/40"
            }`}
          />
        ))}
      </div>

      {isLastPhoto && (
        <div className="text-center animate-pulse">
          <p className="text-white text-lg font-semibold">
            💝 Final surprise below 💝
          </p>
        </div>
      )}
    </div>
  );
}
