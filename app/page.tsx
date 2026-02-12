"use client";

import { useState, useEffect } from "react";
import {
  Countdown,
  Message,
  YesNoButtons,
  PhotoSlideshow,
  GiftCountdown,
  Confetti,
} from "./components";

// ============ CONFIGURATION ============
// Change these values to customize your Valentine's page

// Set the date your gift will arrive (format: YYYY-MM-DD)
const GIFT_ARRIVAL_DATE = "2026-02-24";

// Your sweet message to her
const SWEET_MESSAGE = `Darlina baby,

These days without you feel incomplete, but knowing you're thinking of me 
makes every moment a little sweeter. 

Even though we're apart, you're always on my mind. The way you make me laugh, 
your warmth, your kindness - it all means everything to me. Distance is just 
a number when someone matters as much as you do.

I wanted to do something special to remind you how much you mean to me. 
This gift is just a small token of my feelings for you - but it doesn't come close 
to how much I care about you.

Every day with you (even from afar) makes me happier than I could ever say. 
I can't wait to be with you and make up for all this distance.

So, Baby... will you be my Valentine? 💕`;

// Add your photos with her here (URLs)
// You can use: public images, imgur links, or your own hosted images
// NOTE: Use direct image links (ending in .jpg, .png, etc)
const PHOTOS = [
  // Example direct links:
  // "https://imgur.com/xxxxx.jpg",
  // "https://imgur.com/yyyyy.jpg",
  // Add your actual photo URLs here
  "https://i.imgur.com/6cX3U9w.jpg",
  "https://i.imgur.com/w2UQPMG.jpg",
  "https://i.imgur.com/5VUxlTs.jpg",
  "https://i.imgur.com/lt7YomQ.jpg",
  "https://imgur.com/BRiisAB.jpg",
  "https://imgur.com/Su0nuew.jpg",
  "https://imgur.com/8NMsSkN.jpg",
  "https://imgur.com/tZATVSy.jpg",
  "https://imgur.com/KdTR0Ep.jpg",
  "https://imgur.com/k5feLtU.jpg",
  "https://imgur.com/ZKLBLBo.jpg",
  "https://imgur.com/azPLDVq.jpg"

];

// ============ END CONFIGURATION ============

type PageState = "countdown" | "message" | "question" | "slideshow" | "gift";

export default function Home() {
  const [currentState, setCurrentState] = useState<PageState>("message");
  const [countdownComplete, setCountdownComplete] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    // Auto transition to message after countdown
    if (countdownComplete && currentState === "countdown") {
      const timer = setTimeout(() => {
        setCurrentState("message");
      }, 1000); // Wait 1 second after "It's here!" appears
      return () => clearTimeout(timer);
    }
  }, [countdownComplete, currentState]);

  const handleCountdownComplete = () => {
    setCountdownComplete(true);
  };

  const handleYes = () => {
    setShowConfetti(true);
    setTimeout(() => {
      setCurrentState("slideshow");
    }, 2000); // Let confetti play for 2 seconds
  };

  const handleSlideshowComplete = () => {
    setCurrentState("gift");
  };

  return (
    <main className="min-h-screen w-full bg-gradient-to-br from-pink-400 via-purple-400 to-red-400 flex flex-col items-center justify-center p-4 md:p-8">
      <Confetti isActive={showConfetti} />
      <div className="w-full max-w-4xl">
        {/* Background decorative elements */}
        <div className="absolute top-10 left-10 text-6xl opacity-20 animate-pulse">
          💕
        </div>
        <div className="absolute bottom-10 right-10 text-6xl opacity-20 animate-pulse">
          💕
        </div>

        {/* Countdown to Gift Arrival */}
        {currentState === "countdown" && (
          <div className="slide-in">
            <Countdown
              targetDate={GIFT_ARRIVAL_DATE}
              onComplete={handleCountdownComplete}
            />
          </div>
        )}

        {/* Sweet Message */}
        {currentState === "message" && (
          <div className="slide-in mb-12">
            <Message message={SWEET_MESSAGE} />
            <div className="mt-8 text-center">
              <button
                onClick={() => setCurrentState("question")}
                className="px-8 py-3 bg-red-500 hover:bg-red-600 text-white font-bold rounded-full transition-colors duration-200 animate-pulse"
              >
                Continue ↓
              </button>
            </div>
          </div>
        )}

        {/* Yes/No Question */}
        {currentState === "question" && (
          <div className="slide-in">
            <div className="text-center mb-8">
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 drop-shadow-lg">
                Will you be my Valentine? 💕
              </h1>
            </div>
            <YesNoButtons onYes={handleYes} />
            <p className="text-center text-white/70 mt-8 text-sm">
              (The No button is getting smaller... 😉)
            </p>
          </div>
        )}

        {/* Photo Slideshow */}
        {currentState === "slideshow" && (
          <div className="slide-in">
            <div className="mb-8 text-center">
              <h2 className="text-4xl font-bold text-white mb-4 drop-shadow-lg">
                Our Memories Together 💭
              </h2>
            </div>
            {PHOTOS.length > 0 ? (
              <PhotoSlideshow
                photos={PHOTOS}
                onComplete={handleSlideshowComplete}
              />
            ) : (
              <div className="backdrop-blur-md bg-white/10 rounded-3xl p-12 text-center border border-white/20">
                <p className="text-white text-xl mb-4">
                  📸 Add your photos in the configuration above!
                </p>
                <button
                  onClick={handleSlideshowComplete}
                  className="px-8 py-3 bg-red-500 hover:bg-red-600 text-white font-bold rounded-full transition-colors duration-200"
                >
                  Continue to Your Gift →
                </button>
              </div>
            )}
          </div>
        )}

        {/* Gift Countdown */}
        {currentState === "gift" && (
          <div className="slide-in">
            <div className="mb-8 text-center">
              <h2 className="text-4xl font-bold text-white mb-4 drop-shadow-lg">
                Your Valentine's Gift 🎁
              </h2>
            </div>
            <GiftCountdown giftArrivalDate={GIFT_ARRIVAL_DATE} />
            <p className="text-center text-white/70 mt-8 text-sm max-w-2xl mx-auto">
              I can't wait for you to open it and see what's inside. Until then,
              here's a countdown to the moment you get it! 💌
            </p>
          </div>
        )}
      </div>

      {/* Scroll indicator for desktop */}
      {currentState === "countdown" && (
        <div className="absolute bottom-4 text-white text-opacity-50 animate-bounce hidden md:block">
          ⬇ Scroll or wait
        </div>
      )}
    </main>
  );
}
