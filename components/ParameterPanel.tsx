"use client";

import { PromptPayload } from "@/types";
import { motion } from "framer-motion";
import { ScrambleText } from "./ScrambleText";

interface ParameterPanelProps {
  payload: PromptPayload;
}

export function ParameterPanel({ payload }: ParameterPanelProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-8 p-4 md:p-8 bg-white/60 backdrop-blur-3xl border border-white/70 shadow-[0_10px_40px_-12px_rgba(0,0,0,0.08),inset_0_1px_1px_rgba(255,255,255,0.8)] ring-1 ring-white/60 rounded-xl"
    >
      <div className="space-y-4">
        <div>
          <h3 className="text-xs font-mono text-zinc-400 uppercase mb-1 tracking-widest">Prompt</h3>
          <p className="text-sm md:text-base font-mono leading-relaxed text-rose-600">
            <ScrambleText text={payload.prompt} duration={2000} />
          </p>
        </div>
        <div>
          <h3 className="text-xs font-mono text-zinc-400 uppercase mb-1 tracking-widest">Negative Prompt</h3>
          <p className="text-xs md:text-sm font-mono leading-relaxed text-rose-400/80">
            <ScrambleText text={payload.negative_prompt} duration={1500} />
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 content-start">
        <ParamItem label="Width" value={payload.width} />
        <ParamItem label="Height" value={payload.height} />
        <ParamItem label="Steps" value={payload.num_inference_steps} />
        <ParamItem label="Guidance" value={payload.guidance_scale} />
        <ParamItem label="Sampler" value={payload.sampler_name} />
        <ParamItem label="Seed" value={payload.seed} />
      </div>
    </motion.div>
  );
}

function ParamItem({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="border border-white/60 bg-white/40 p-3 rounded-lg shadow-sm">
      <h4 className="text-[10px] uppercase text-zinc-400 mb-1 tracking-widest">{label}</h4>
      <div className="font-mono text-lg text-rose-600">
        <ScrambleText text={value} duration={800} />
      </div>
    </div>
  );
}
