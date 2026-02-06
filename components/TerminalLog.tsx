"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const LOG_MESSAGES = [
  "> Uploading source... OK",
  "> Initializing Vision Transformer...",
  "> Analyzing pixel density...",
  "> Detected: Cyberpunk Aesthetic",
  "> Lighting: Neon High Contrast",
  "> Lens: 35mm f/1.8",
  "> Extracting semantic features...",
  "> Identifying art style...",
  "> Decrypting prompt parameters...",
  "> Generating negative embeddings...",
  "> Analysis complete."
];

export function TerminalLog() {
  const [logs, setLogs] = useState<string[]>([]);
  const [currentLine, setCurrentLine] = useState("");
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    if (lineIndex >= LOG_MESSAGES.length) return;

    const currentFullLine = LOG_MESSAGES[lineIndex];

    const timer = setTimeout(() => {
      if (charIndex < currentFullLine.length) {
        setCurrentLine((prev) => prev + currentFullLine[charIndex]);
        setCharIndex((prev) => prev + 1);
      } else {
        // Line finished, move to next line
        setLogs((prev) => [...prev, currentFullLine]);
        setCurrentLine("");
        setCharIndex(0);
        setLineIndex((prev) => prev + 1);
      }
    }, 20); // Typing speed

    return () => clearTimeout(timer);
  }, [charIndex, lineIndex]);

  return (
    <div className="font-mono text-xs md:text-sm text-accent p-4 border-l-2 border-accent/20 h-full overflow-hidden flex flex-col justify-end">
      {logs.map((log, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-1 break-words"
        >
          {log}
        </motion.div>
      ))}
      {lineIndex < LOG_MESSAGES.length && (
        <div className="mb-1 break-words">
          {currentLine}
          <motion.span
            animate={{ opacity: [0, 1, 0] }}
            transition={{ repeat: Infinity, duration: 0.1 }}
            className="inline-block w-2 h-4 bg-accent ml-1 align-middle"
          />
        </div>
      )}
    </div>
  );
}
