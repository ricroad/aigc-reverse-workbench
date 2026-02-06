"use client";

import { useEffect, useState } from "react";

const LOADING_CHARS = ["|", "/", "-", "\\"];

export function GenerationLoader() {
  const [progress, setProgress] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 100;
        return prev + 1;
      });
      setCharIndex((prev) => (prev + 1) % LOADING_CHARS.length);
    }, 50); // 5s total approx

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full max-w-4xl flex flex-col items-center justify-center gap-8">
      {/* Progress Bar & Stats - Centered and full width */}
      <div className="w-full space-y-6 p-6 bg-white/60 backdrop-blur-3xl border border-white/70 shadow-[0_10px_40px_-12px_rgba(0,0,0,0.08),inset_0_1px_1px_rgba(255,255,255,0.8)] ring-1 ring-white/60 rounded-xl">
        <div className="flex justify-between font-mono text-xs text-rose-600 font-bold tracking-wider">
          <span>GENERATING_PIXELS... {LOADING_CHARS[charIndex]}</span>
          <span>{progress}%</span>
        </div>
        <div className="w-full h-2 bg-zinc-200/50 overflow-hidden rounded-full">
          <div 
            className="h-full bg-rose-600 shadow-[0_0_10px_rgba(225,29,72,0.5)] transition-all duration-75 ease-linear rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>
        
        <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="bg-white/40 p-3 rounded border border-white/50">
               <div className="text-[10px] text-zinc-400 uppercase tracking-widest">Est. Time</div>
               <div className="text-lg font-mono text-zinc-700">{(5 - (progress * 5) / 100).toFixed(1)}s</div>
            </div>
            <div className="bg-white/40 p-3 rounded border border-white/50">
               <div className="text-[10px] text-zinc-400 uppercase tracking-widest">Status</div>
               <div className="text-lg font-mono text-rose-600 animate-pulse">
                 {progress < 30 ? "ANALYZING" : progress < 70 ? "DIFFUSING" : "UPSCALING"}
               </div>
            </div>
        </div>
      </div>
    </div>
  );
}
