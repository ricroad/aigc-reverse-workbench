"use client";

import { useState } from "react";
import { Check, X } from "lucide-react";
import { clsx } from "clsx";

interface AspectRatioSelectorProps {
  imageUrl: string;
  onSelect: (ratio: number | null) => void;
  onCancel: () => void;
}

const RATIO_OPTIONS = [
  { label: "Original", value: null, icon: "□" },
  { label: "1:1 Square", value: 1, icon: "1:1" },
  { label: "16:9 Landscape", value: 16/9, icon: "16:9" },
  { label: "9:16 Portrait", value: 9/16, icon: "9:16" },
  { label: "4:3 Standard", value: 4/3, icon: "4:3" },
];

export function AspectRatioSelector({ imageUrl, onSelect, onCancel }: AspectRatioSelectorProps) {
  const [selectedRatio, setSelectedRatio] = useState<number | null>(null);

  return (
    <div className="w-full max-w-4xl bg-white/60 backdrop-blur-xl border border-white/70 rounded-2xl p-6 shadow-2xl">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-black uppercase tracking-tight text-zinc-900">
          Select Output Ratio
        </h2>
        <button 
          onClick={onCancel}
          className="p-2 hover:bg-zinc-100 rounded-full transition-colors"
        >
          <X className="w-5 h-5 text-zinc-500" />
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Preview Area */}
        <div className="w-full md:w-1/2 flex items-center justify-center bg-zinc-100/50 rounded-xl p-4 relative min-h-[400px]">
           {/* 
             Container must be large enough to hold the aspect ratio box.
             We use absolute positioning to center the ratio box within this container.
           */}
           <div 
             className="relative shadow-2xl rounded-lg overflow-hidden bg-zinc-900 transition-all duration-300 ease-out"
             style={{
               // Dynamic sizing logic:
               // If ratio is selected, we calculate width/height to fit within 320x320 box while maintaining ratio.
               // If no ratio (Original), we use max dimensions with contain.
               ...(selectedRatio 
                  ? (() => {
                      const MAX_W = 320;
                      const MAX_H = 320;
                      // Determine dimensions based on ratio to fit in MAX box
                      let w = MAX_W;
                      let h = w / selectedRatio;
                      
                      if (h > MAX_H) {
                        h = MAX_H;
                        w = h * selectedRatio;
                      }
                      return { width: `${w}px`, height: `${h}px` };
                    })()
                  : { width: '100%', height: '100%', maxHeight: '320px' }
               )
             }}
           >
             <img 
               src={imageUrl} 
               alt="Preview" 
               className="w-full h-full object-cover" // Always cover to simulate crop
               style={{
                 objectFit: selectedRatio ? 'cover' : 'contain' // Only use contain for 'Original'
               }}
             />
             
             {/* Grid Overlay */}
             {selectedRatio && (
                <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 opacity-30 pointer-events-none">
                  <div className="border-r border-b border-white/50"></div>
                  <div className="border-r border-b border-white/50"></div>
                  <div className="border-b border-white/50"></div>
                  <div className="border-r border-b border-white/50"></div>
                  <div className="border-r border-b border-white/50"></div>
                  <div className="border-b border-white/50"></div>
                  <div className="border-r border-white/50"></div>
                  <div className="border-r border-white/50"></div>
                  <div></div>
                </div>
             )}
           </div>
        </div>

        {/* Options */}
        <div className="w-full md:w-1/2 flex flex-col gap-4">
           <div className="grid grid-cols-2 gap-3">
             {RATIO_OPTIONS.map((option) => (
               <button
                 key={option.label}
                 onClick={() => setSelectedRatio(option.value)}
                 className={clsx(
                   "p-4 rounded-xl border text-left transition-all duration-200 flex items-center gap-3",
                   selectedRatio === option.value
                     ? "border-rose-500 bg-rose-50 text-rose-700 shadow-sm ring-1 ring-rose-500"
                     : "border-zinc-200 bg-white hover:border-rose-200 hover:bg-rose-50/50 text-zinc-600"
                 )}
               >
                 <div className={clsx(
                   "w-8 h-8 rounded-md flex items-center justify-center text-[10px] font-mono font-bold border",
                   selectedRatio === option.value
                     ? "bg-rose-100 border-rose-200 text-rose-600"
                     : "bg-zinc-100 border-zinc-200 text-zinc-400"
                 )}>
                   {option.icon}
                 </div>
                 <span className="font-bold text-sm">{option.label}</span>
                 {selectedRatio === option.value && <Check className="w-4 h-4 ml-auto" />}
               </button>
             ))}
           </div>

           <div className="mt-auto pt-6 border-t border-zinc-100">
             <button
               onClick={() => onSelect(selectedRatio)}
               className="w-full py-3.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl font-bold tracking-tight shadow-lg shadow-rose-600/20 active:scale-[0.98] transition-all"
             >
               CONFIRM SELECTION
             </button>
           </div>
        </div>
      </div>
    </div>
  );
}
