"use client";

import { motion } from "framer-motion";

export default function Error({
  error,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {

  return (
    <div className="h-screen w-full bg-black flex flex-col items-center justify-center space-y-8 relative overflow-hidden">
      {/* Background decoration grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />
      
      {/* Sheep Area */}
      <div className="relative z-10 w-64 h-64 flex items-center justify-center border border-dashed border-gray-800 rounded-full bg-gray-900/50">
        {/* Sheep emoji placeholder */}
        <span className="text-6xl">🐑</span>
        
        {/* Tear drop animation 1 */}
        <motion.div 
          initial={{ y: -10, opacity: 0 }}
          animate={{ y: 40, opacity: [0, 1, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeIn" }}
          className="absolute top-1/2 left-1/3 w-2 h-3 bg-blue-400 rounded-full"
        />
        {/* Tear drop animation 2 (right eye) */}
        <motion.div 
          initial={{ y: -10, opacity: 0 }}
          animate={{ y: 40, opacity: [0, 1, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, delay: 0.5, ease: "easeIn" }}
          className="absolute top-1/2 right-1/3 w-2 h-3 bg-blue-400 rounded-full"
        />
      </div>

      {/* Error Message */}
      <div className="text-center z-10 space-y-2">
        <h2 className="text-3xl font-black tracking-tighter text-white">
          SYSTEM <span className="text-[#CCFF00]">PANIC</span>
        </h2>
        <p className="text-gray-500 font-mono text-sm max-w-md">
          Something went wrong. The sheep is crying. <br/>
          Error Code: {error.digest || "UNKNOWN_SHEEP"}
        </p>
      </div>

      {/* Button */}
      <button 
        onClick={() => window.location.href = '/'} 
        className="z-10 px-8 py-3 border border-[#CCFF00] text-[#CCFF00] font-bold text-sm hover:bg-[#CCFF00] hover:text-black transition-all uppercase tracking-widest"
      >
        Return_To_Base
      </button>
    </div>
  );
}
