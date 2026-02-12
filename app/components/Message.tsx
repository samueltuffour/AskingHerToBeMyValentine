"use client";

interface MessageProps {
  message: string;
}

export function Message({ message }: MessageProps) {
  return (
    <div className="backdrop-blur-md bg-white/10 rounded-3xl p-8 max-w-2xl mx-auto border border-white/20 shadow-2xl">
      <div className="text-center">
        <p className="text-5xl mb-6">💌</p>
        <p className="text-white text-lg leading-relaxed whitespace-pre-wrap font-light">
          {message}
        </p>
      </div>
    </div>
  );
}
