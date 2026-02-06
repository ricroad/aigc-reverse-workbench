"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface AnalysisVisualizerProps {
  imageUrl: string;
}

export function AnalysisVisualizer({ imageUrl }: AnalysisVisualizerProps) {
  const [scanProgress, setScanProgress] = useState(0);

  useEffect(() => {
    // Simulate a 3-second scan
    const duration = 3000;
    const interval = 30;
    const steps = duration / interval;
    
    const timer = setInterval(() => {
      setScanProgress((prev) => {
        if (prev >= 100) return 100;
        return prev + (100 / steps);
      });
    }, interval);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative flex flex-col items-center justify-center gap-8">
      {/* Visual Container */}
      <div className="relative w-[300px] h-[300px] md:w-[400px] md:h-[400px] rounded-2xl overflow-hidden shadow-2xl bg-black">
        {/* Background Image (Dimmed) */}
        <img 
          src={imageUrl} 
          className="w-full h-full object-contain opacity-40" 
          alt="Analyzing"
        />

        {/* Scanning Grid Overlay */}
        <div className="absolute inset-0 z-10 grid grid-cols-6 grid-rows-6 opacity-20 pointer-events-none">
          {Array.from({ length: 36 }).map((_, i) => (
            <div key={i} className="border border-rose-500/30" />
          ))}
        </div>

        {/* Scanning Line (Moves Top to Bottom) */}
        <motion.div 
          className="absolute left-0 right-0 h-1 bg-rose-500 shadow-[0_0_20px_rgba(225,29,72,0.8)] z-20"
          initial={{ top: "0%" }}
          animate={{ top: "100%" }}
          transition={{ 
            duration: 2, 
            repeat: Infinity, 
            ease: "linear" 
          }}
        />

        {/* Data Points (Randomly appearing) */}
        <div className="absolute inset-0 z-10 p-8">
           <motion.div 
             initial={{ opacity: 0 }}
             animate={{ opacity: [0, 1, 0] }}
             transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 0.2 }}
             className="absolute top-1/4 left-1/4 w-3 h-3 bg-rose-500 rounded-full shadow-[0_0_10px_rgba(225,29,72,1)]"
           />
           <motion.div 
             initial={{ opacity: 0 }}
             animate={{ opacity: [0, 1, 0] }}
             transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 0.7 }}
             className="absolute bottom-1/3 right-1/4 w-3 h-3 bg-rose-500 rounded-full shadow-[0_0_10px_rgba(225,29,72,1)]"
           />
        </div>
      </div>

      {/* Text Status */}
      <div className="flex flex-col items-center gap-2">
         <h2 className="text-xl md:text-2xl font-black text-zinc-800 tracking-tight">
           ANALYZING STRUCTURE
         </h2>
         <div className="flex items-center gap-3 font-mono text-xs md:text-sm text-rose-600 font-bold">
            <span className="w-2 h-2 bg-rose-600 rounded-full animate-pulse" />
            <span>EXTRACTING_FEATURES... {Math.min(100, Math.round(scanProgress))}%</span>
         </div>
      </div>
    </div>
  );
}
