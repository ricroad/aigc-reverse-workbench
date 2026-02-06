"use client";

import { useAppStore } from "@/store/useAppStore";
import { MemorySlot } from "@/components/MemorySlot";

export default function ArchivePage() {
  const { archives } = useAppStore();

  return (
    <div className="h-full w-full overflow-y-auto p-8 pt-24 bg-white">
      <div className="max-w-7xl mx-auto pb-20">
        <header className="mb-12 border-b border-zinc-200 pb-8">
          <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4 text-black">
            Memory Archive
          </h1>
          <div className="flex justify-between items-end">
            <p className="text-zinc-400 font-mono text-sm max-w-xl">
              STORED_PATTERNS: {archives.length} {/* SYSTEM_STATUS: ONLINE */}
            </p>
          </div>
        </header>

        {archives.length === 0 ? (
          <div className="w-full h-64 border border-dashed border-zinc-200 flex items-center justify-center text-zinc-300 font-mono">
            [NO_DATA_FOUND]
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {archives.map((archive) => (
              <MemorySlot key={archive.id} archive={archive} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
