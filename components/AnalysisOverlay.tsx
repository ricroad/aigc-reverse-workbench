"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface AnalysisOverlayProps {
  imageUrl: string;
}

export function AnalysisOverlay({ imageUrl }: AnalysisOverlayProps) {
  return (
    <div className="relative w-full max-w-2xl aspect-video overflow-hidden border border-white/20">
      <Image 
        src={imageUrl} 
        alt="Analyzing" 
        fill 
        className="object-cover opacity-50 grayscale" 
      />
      <motion.div
        initial={{ top: "0%" }}
        animate={{ top: "100%" }}
        transition={{ 
          duration: 2, 
          repeat: Infinity, 
          ease: "linear",
          repeatType: "loop" 
        }}
        className="absolute left-0 w-full h-1 bg-accent shadow-[0_0_20px_rgba(204,255,0,0.5)] z-10"
      />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-20 bg-[length:100%_2px,3px_100%] pointer-events-none" />
    </div>
  );
}
