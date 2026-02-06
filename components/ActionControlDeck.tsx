import { RefreshCw, Save, Trash2 } from "lucide-react";

interface ActionDeckProps {
  onReset: () => void;
  onSave: () => void;
  isSaving?: boolean;
}

export default function ActionControlDeck({ onReset, onSave, isSaving }: ActionDeckProps) {
  return (
    <div className="w-full flex flex-col md:flex-row justify-center items-center mt-6 gap-4 md:gap-6 px-4 md:px-0">
      
      {/* Left: Discard / Reset */}
      <button
        onClick={onReset}
        className="
          group relative w-full md:w-auto flex-1 md:max-w-[280px] py-4
          bg-rose-600/90 backdrop-blur-md border border-white/50 
          text-white font-black text-lg tracking-tighter uppercase
          shadow-[0_15px_30px_-5px_rgba(225,29,72,0.3)]
          hover:-translate-y-1 hover:scale-105 hover:shadow-[0_20px_40px_-10px_rgba(225,29,72,0.4)]
          active:translate-y-0 active:scale-95 active:shadow-none
          transition-all duration-100 ease-out
          flex justify-center items-center gap-3
        "
      >
        <Trash2 size={20} strokeWidth={3} />
        <span>DISCARD_SIGNAL</span>
      </button>

      {/* Right: Save to Archive */}
      <button
        onClick={onSave}
        disabled={isSaving}
        className="
          group relative w-full md:w-auto flex-1 md:max-w-[280px] py-4
          bg-rose-600/90 backdrop-blur-md border border-white/50
          text-white font-black text-lg tracking-tighter uppercase
          shadow-[0_15px_30px_-5px_rgba(225,29,72,0.3)]
          hover:-translate-y-1 hover:scale-105 hover:shadow-[0_20px_40px_-10px_rgba(225,29,72,0.4)]
          active:translate-y-0 active:scale-95 active:shadow-none
          disabled:opacity-60 disabled:cursor-not-allowed
          transition-all duration-100 ease-out
          flex justify-center items-center gap-3
        "
      >
        {isSaving ? (
          <RefreshCw className="animate-spin" />
        ) : (
          <>
            <Save size={20} strokeWidth={3} />
            <span>SAVE_TO_MEMORY</span>
          </>
        )}
      </button>
    </div>
  );
}
