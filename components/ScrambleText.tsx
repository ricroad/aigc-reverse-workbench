"use client";

import { useEffect, useState } from "react";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()";

interface ScrambleTextProps {
  text: string | number;
  duration?: number;
  className?: string;
}

export function ScrambleText({ text, duration = 1000, className }: ScrambleTextProps) {
  const [display, setDisplay] = useState("");
  const finalStr = String(text);

  useEffect(() => {
    const startTime = Date.now();
    let frameId: number;

    const update = () => {
      const now = Date.now();
      const progress = Math.min((now - startTime) / duration, 1);
      
      let result = "";
      for (let i = 0; i < finalStr.length; i++) {
        if (i < finalStr.length * progress) {
          result += finalStr[i];
        } else {
          result += CHARS[Math.floor(Math.random() * CHARS.length)];
        }
      }
      
      setDisplay(result);

      if (progress < 1) {
        frameId = requestAnimationFrame(update);
      }
    };

    frameId = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frameId);
  }, [text, duration, finalStr]);

  return <span className={className}>{display}</span>;
}
