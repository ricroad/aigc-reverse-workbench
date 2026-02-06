"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import { clsx } from "clsx";

interface SplitComparisonProps {
  originalUrl: string;
  generatedUrl: string;
  onSave: () => void;
  className?: string;
  aspectRatio?: number | null;
}

export function SplitComparison({ originalUrl, generatedUrl, onSave, className = "h-[500px]", aspectRatio }: SplitComparisonProps) {
  void onSave;
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isResizing, setIsResizing] = useState(false);

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsResizing(true);
  };
  
  const handleMouseUp = useCallback(() => setIsResizing(false), []);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    const percentage = (x / rect.width) * 100;
    
    setSliderPosition(percentage);
  }, []);

  const handleTouchMove = useCallback((e: TouchEvent) => {
    if (!containerRef.current) return;
    
    const touch = e.touches[0];
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(touch.clientX - rect.left, rect.width));
    const percentage = (x / rect.width) * 100;
    
    setSliderPosition(percentage);
  }, []);

  const handleTouchEnd = useCallback(() => setIsResizing(false), []);

  useEffect(() => {
    if (isResizing) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
      window.addEventListener("touchmove", handleTouchMove);
      window.addEventListener("touchend", handleTouchEnd);
    } else {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleTouchEnd);
    }
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [isResizing, handleMouseMove, handleMouseUp, handleTouchMove, handleTouchEnd]);

  return (
      <div 
        ref={containerRef}
        className={clsx(
          "relative w-full rounded-xl overflow-hidden bg-gray-50 border border-gray-200 select-none",
          className
        )}
        style={{ 
          // If aspect ratio is provided, we enforce it.
          // Since height is fixed by className (e.g. h-[500px]), width will adjust automatically.
          aspectRatio: aspectRatio ? `${aspectRatio}` : 'auto'
        }}
      >
        {/* 1. Background Layer: Blurred fill for atmosphere */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img 
            src={generatedUrl} 
            className="w-full h-full object-cover opacity-40 blur-3xl scale-110" 
            alt="" 
            aria-hidden="true" 
          />
        </div>

        {/* 2. Interactive Comparison Layer */}
        <div className="relative z-10 w-full h-full flex items-center justify-center">
            
            {/* Base: Generated Image */}
            <div className="relative w-full h-full">
                <Image 
                  src={generatedUrl} 
                  alt="Generated" 
                  fill 
                  // If aspectRatio is set, we use "cover" to simulate smart crop (filling the fixed ratio box)
                  // If not set (Original), we use "contain" to show full image
                  className={aspectRatio ? "object-cover" : "object-contain"}
                  priority
                  draggable={false}
                />
            </div>

            {/* Overlay: Original Image (Clipped) */}
            <div 
              className="absolute top-0 left-0 h-full overflow-hidden"
              style={{ width: `${sliderPosition}%` }}
            >
              <div className="relative w-full h-full" style={{ width: `${100 / (sliderPosition / 100)}%` }}>
                <Image 
                  src={originalUrl} 
                  alt="Original" 
                  fill 
                  className={clsx(
                     aspectRatio ? "object-cover" : "object-contain"
                     // Removed object-left to allow center cropping (default) which matches the generated image logic
                  )}
                  priority
                  draggable={false}
                />
              </div>
            </div>

            {/* Slider Handle */}
            <div 
                className="absolute top-0 bottom-0 w-1 bg-accent cursor-ew-resize z-20 hover:shadow-[0_0_25px_rgba(225,29,72,0.6)]"
                style={{ left: `${sliderPosition}%` }}
                onMouseDown={handleMouseDown}
                onTouchStart={() => {
                  setIsResizing(true);
                }}
            >
                {/* Expanded Hit Area */}
                <div className="absolute inset-y-0 -left-4 -right-4 bg-transparent z-20 cursor-ew-resize" />

                <div className={`
                absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
                w-8 h-12 bg-accent rounded-md flex items-center justify-center 
                shadow-[0_4px_12px_rgba(225,29,72,0.5)] border border-white/20
                transition-transform duration-150 ease-out
                ${isResizing ? 'scale-y-125 scale-x-90' : 'hover:scale-110'}
                `}>
                <div className="w-0.5 h-6 bg-white/80" />
                </div>
            </div>
        </div>
        
        {/* Labels */}
        <div className="absolute top-4 left-4 z-30 bg-black/50 backdrop-blur px-2 py-1 text-xs font-mono text-white/80 rounded">ORIGINAL</div>
        <div className="absolute top-4 right-4 z-30 bg-black/50 backdrop-blur px-2 py-1 text-xs font-mono text-accent rounded">RECONSTRUCTED</div>
      </div>
    );
}
