"use client";

import { PromptArchive } from "@/types";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { X, Copy, Check } from "lucide-react";

interface MemorySlotProps {
  archive: PromptArchive;
}

export function MemorySlot({ archive }: MemorySlotProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(archive.payload.prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <motion.div
        className="border border-zinc-200 bg-white overflow-hidden group hover:border-accent hover:shadow-[0_10px_30px_-10px_rgba(225,29,72,0.2)] transition-all duration-300 cursor-pointer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={() => setIsDetailOpen(true)}
      >
        <div className="relative aspect-square w-full bg-zinc-50">
          {/* Image View */}
          <motion.div
            animate={{ opacity: isHovered ? 0 : 1 }}
            className="absolute inset-0 z-10"
          >
            <Image
              src={archive.generated_image_url}
              alt={archive.meta.title}
              fill
              className="object-cover"
            />
          </motion.div>

          {/* Preview Code View */}
          <motion.div
            animate={{ opacity: isHovered ? 1 : 0 }}
            className="absolute inset-0 z-0 p-4 overflow-hidden bg-white/95 font-mono text-[10px] text-accent leading-tight break-all"
          >
             <div className="line-clamp-[12] opacity-60">
                {JSON.stringify(archive.payload, null, 2)}
             </div>
             <div className="absolute bottom-4 right-4 text-xs font-bold flex items-center gap-1">
                <span>CLICK TO EXPAND</span>
             </div>
          </motion.div>
        </div>

        <div className="p-4 border-t border-zinc-100">
          <h3 className="font-bold text-lg tracking-tight uppercase truncate text-black">{archive.meta.title}</h3>
          <div className="flex justify-between items-center mt-2">
            <div className="flex gap-2">
              {archive.meta.style_tags.map(tag => (
                <span key={tag} className="text-[10px] px-1.5 py-0.5 border border-zinc-200 text-zinc-500 uppercase">
                  {tag}
                </span>
              ))}
            </div>
            <span className="text-xs font-mono text-accent">{archive.meta.difficulty_rating}</span>
          </div>
          <div className="mt-2 text-[10px] text-zinc-400 font-mono">
            {new Date(archive.meta.created_at).toLocaleDateString()}
          </div>
        </div>
      </motion.div>

      {/* Detail Modal */}
      <AnimatePresence>
        {isDetailOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              onClick={() => setIsDetailOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-5xl h-[85vh] bg-white rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row"
            >
              {/* Close Button */}
              <button 
                onClick={() => setIsDetailOpen(false)}
                className="absolute top-4 right-4 z-50 p-2 bg-white/80 backdrop-blur rounded-full hover:bg-zinc-100 transition-colors"
              >
                <X className="w-5 h-5 text-zinc-800" />
              </button>

              {/* Left: Image */}
              <div className="w-full md:w-1/2 h-[40%] md:h-full relative bg-zinc-100">
                <Image
                  src={archive.generated_image_url}
                  alt={archive.meta.title}
                  fill
                  className="object-contain p-4"
                />
              </div>

              {/* Right: Details */}
              <div className="w-full md:w-1/2 h-[60%] md:h-full flex flex-col border-l border-zinc-100">
                <div className="p-6 md:p-8 border-b border-zinc-100">
                  <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tighter text-black mb-2">
                    {archive.meta.title}
                  </h2>
                  <div className="flex items-center gap-3 text-sm text-zinc-500 font-mono">
                    <span>{new Date(archive.meta.created_at).toLocaleString()}</span>
                    <span className="w-1 h-1 bg-zinc-300 rounded-full" />
                    <span className="text-accent">{archive.meta.difficulty_rating}</span>
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto p-6 md:p-8 bg-zinc-50/50">
                   <div className="mb-6">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="text-sm font-bold text-zinc-900 uppercase tracking-wide">Prompt Data</h3>
                        <button 
                          onClick={handleCopy}
                          className="flex items-center gap-2 text-xs font-bold text-rose-600 hover:text-rose-700 bg-rose-50 px-3 py-1.5 rounded-lg transition-colors"
                        >
                          {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                          {copied ? 'COPIED' : 'COPY PROMPT'}
                        </button>
                      </div>
                      <div className="bg-white border border-zinc-200 rounded-xl p-4 shadow-sm group relative">
                         <p className="text-sm text-zinc-600 leading-relaxed font-mono whitespace-pre-wrap break-words">
                           {archive.payload.prompt}
                         </p>
                      </div>
                   </div>

                   <div className="space-y-4">
                      <h3 className="text-sm font-bold text-zinc-900 uppercase tracking-wide">Parameters</h3>
                      <div className="grid grid-cols-2 gap-4">
                         <div className="bg-white p-3 rounded-lg border border-zinc-200">
                            <div className="text-[10px] text-zinc-400 uppercase tracking-wider mb-1">Negative Prompt</div>
                            <div className="text-xs font-mono text-zinc-600 truncate" title={archive.payload.negative_prompt}>
                              {archive.payload.negative_prompt || "None"}
                            </div>
                         </div>
                         <div className="bg-white p-3 rounded-lg border border-zinc-200">
                            <div className="text-[10px] text-zinc-400 uppercase tracking-wider mb-1">Dimensions</div>
                            <div className="text-xs font-mono text-zinc-600">
                              {archive.payload.width} x {archive.payload.height}
                            </div>
                         </div>
                         <div className="bg-white p-3 rounded-lg border border-zinc-200">
                            <div className="text-[10px] text-zinc-400 uppercase tracking-wider mb-1">Steps</div>
                            <div className="text-xs font-mono text-zinc-600">
                              {archive.payload.num_inference_steps || 30}
                            </div>
                         </div>
                         <div className="bg-white p-3 rounded-lg border border-zinc-200">
                            <div className="text-[10px] text-zinc-400 uppercase tracking-wider mb-1">Guidance Scale</div>
                            <div className="text-xs font-mono text-zinc-600">
                              {archive.payload.guidance_scale || 7.5}
                            </div>
                         </div>
                      </div>
                   </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
