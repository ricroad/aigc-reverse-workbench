"use client";

import { useRef, useState } from "react";
import { Upload } from "lucide-react";
import { clsx } from "clsx";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import SmartImageFrame from "./SmartImageFrame";

interface DropZoneProps {
  onFileSelect: (file: File) => void;
}

export function DropZone({ onFileSelect }: DropZoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const validateFile = (file: File): boolean => {
    // 1. Check file type
    if (!file.type.startsWith('image/')) {
      toast.error("Invalid File Type", {
        description: "Please upload a valid image file (JPG, PNG, WEBP)."
      });
      return false;
    }

    // 2. Check file size (e.g., max 10MB)
    const MAX_SIZE = 10 * 1024 * 1024; // 10MB
    if (file.size > MAX_SIZE) {
      toast.error("File Too Large", {
        description: "Image size must be less than 10MB."
      });
      return false;
    }

    return true;
  };

  const handleFile = (file: File) => {
    if (validateFile(file)) {
      // Create local preview
      const objectUrl = URL.createObjectURL(file);
      setPreview(objectUrl);
      
      // Pass to parent
      onFileSelect(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="relative w-full h-full flex items-center justify-center">
  
      {/* 2. Structural Lines (Rigging Lines) */}
      <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-zinc-200 to-transparent -z-10" />

      {/* 4. The Scanner Console (White Ice Effect) */}
      <div 
        className={clsx(
          "relative group z-10 w-[90%] md:w-full max-w-[640px]", // Removed fixed height constraints here
          "flex flex-col items-center justify-center gap-4 md:gap-6",
          "rounded-xl cursor-pointer overflow-hidden",
          "transition-all duration-500 ease-out",
          
          /* Material: White Frosted Glass */
          "bg-white/60 backdrop-blur-3xl border border-white/70",
          
          /* 1. Balanced Shadow & 3. Inner Glow */
          "shadow-[0_0_60px_-15px_rgba(0,0,0,0.12),0_0_30px_-10px_rgba(225,29,72,0.1),inset_0_1px_1px_rgba(255,255,255,0.8)]",
          "ring-1 ring-white/60",
          
          /* 4. Hover Interaction */
          !preview && "hover:bg-white/80 hover:-translate-y-1 min-h-[280px] md:min-h-[400px] py-8 md:py-0", // Apply min-height only when no preview
          
          "active:scale-[0.97] active:shadow-[0_0_20px_-5px_rgba(0,0,0,0.1)] active:translate-y-0 transition-all duration-150",
          
          /* 2. Refined Crimson Glow */
          "hover:shadow-[0_20px_50px_-15px_rgba(225,29,72,0.1),0_0_20px_-5px_rgba(225,29,72,0.05),inset_0_1px_1px_rgba(255,255,255,0.8)]",
          
          /* 2. Border Transparency & Clean Active State */
          "hover:border-accent/30 active:border-white/70",
          
          isDragging && "bg-white/90 border-accent shadow-[0_0_50px_-12px_rgba(225,29,72,0.5)]"
        )}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={handleClick}
      >
        {/* Top gloss highlight */}
        <div className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-b from-white/40 to-transparent z-20" />

        <input
          type="file"
          ref={fileInputRef}
          className="hidden"
          accept="image/png, image/jpeg, image/webp"
          onChange={(e) => {
            if (e.target.files && e.target.files.length > 0) {
              handleFile(e.target.files[0]);
            }
          }}
        />

        {/* Content Area */}
        <AnimatePresence mode="wait">
          {preview ? (
            <motion.div
              key="preview"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full p-2"
            >
               {/* Use SmartImageFrame for preview */}
               <SmartImageFrame 
                 src={preview} 
                 className="h-[300px] md:h-[400px]" // Consistent height for all images
               />
               
               <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 bg-white/80 backdrop-blur px-3 py-1 rounded-full text-xs font-mono text-zinc-600 border border-white/50 shadow-sm">
                  READY_TO_SCAN
               </div>
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center gap-4 md:gap-6 w-full"
            >
              <div className="p-3 md:p-4 rounded-full bg-white/30 backdrop-blur-md border border-white/60 group-hover:scale-110 group-hover:border-rose-600 group-hover:bg-rose-600/10 transition-all duration-300">
                <Upload className="w-6 h-6 md:w-8 md:h-8 text-rose-600 group-hover:text-rose-500 transition-colors" />
              </div>

              <div className="text-center space-y-2">
                <h2 className="text-xl md:text-3xl font-black tracking-tighter text-rose-600 group-hover:text-rose-500 transition-colors">
                  INITIATE REVERSE
                </h2>
                <p className="text-[10px] md:text-xs font-mono text-zinc-400 tracking-[0.2em] uppercase">
                  [ Drag_Visual_Data_Packet_Here ]
                </p>
                <p className="text-[10px] text-zinc-300 font-mono mt-2">
                  Max 10MB • JPG/PNG/WEBP
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
