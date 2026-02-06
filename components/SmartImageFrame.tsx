"use client";

import { clsx } from "clsx";

interface SmartImageFrameProps {
  src: string;
  alt?: string;
  className?: string; // Allow passing height classes like h-[400px]
}

export default function SmartImageFrame({
  src,
  alt = "preview",
  className = "h-[500px]" // Default fixed height
}: SmartImageFrameProps) {
  return (
    <div 
      className={clsx(
        "relative w-full rounded-xl overflow-hidden bg-gray-50 border border-gray-200 select-none",
        className
      )}
    >
      {/* 1. Background Layer: Blurred fill for atmosphere */}
      {/* scale-110 prevents blurred edges from showing white gaps */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img 
          src={src} 
          className="w-full h-full object-cover opacity-40 blur-3xl scale-110" 
          alt="" 
          aria-hidden="true" 
        />
      </div>

      {/* 2. Foreground Layer: The actual image fully visible */}
      {/* object-contain is key: ensures full image visibility without distortion */}
      <div className="relative z-10 w-full h-full flex items-center justify-center p-6">
        <img 
          src={src} 
          alt={alt} 
          className="max-w-full max-h-full object-contain shadow-lg rounded-lg" 
          draggable={false} 
        />
      </div>
    </div>
  );
}