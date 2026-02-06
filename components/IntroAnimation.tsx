"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface IntroAnimationProps {
  onComplete: () => void;
}

export function IntroAnimation({ onComplete }: IntroAnimationProps) {
  const [stage, setStage] = useState(0);

  // Animation timeline
  useEffect(() => {
    const timer1 = setTimeout(() => setStage(1), 500);  // Reveal text
    const timer2 = setTimeout(() => setStage(2), 2500); // Fade out start
    const timer3 = setTimeout(() => onComplete(), 3200); // Complete

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-white overflow-hidden"
      exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
    >
      <div className="relative z-10">
        
        {/* Main Text Container */}
        <div className="overflow-hidden p-4">
          <motion.h1
            className="text-4xl md:text-6xl font-black text-rose-600 tracking-tighter flex items-baseline leading-tight will-change-transform antialiased"
            initial={{ y: "110%" }}
            animate={{ y: stage >= 1 ? 0 : "110%" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            style={{ backfaceVisibility: 'hidden', transform: 'translateZ(0)' }}
          >
            Hyanzu的第一个项目
            <motion.span
              className="inline-block ml-1 w-3 h-8 md:h-12 bg-rose-600"
              initial={{ opacity: 0 }}
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
            />
          </motion.h1>
        </div>

      </div>
    </motion.div>
  );
}
