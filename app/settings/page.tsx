"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import SpiderWeb from "@/components/ui/SpiderWeb";
import { useAppStore } from "@/store/useAppStore";
import { KeyRound, Plug, Save, Check, ArrowLeft, Ticket, Loader2, Globe, Cpu } from "lucide-react";
import { clsx } from "clsx";

// Mock valid invite codes
const VALID_INVITE_CODES = ["TRIAL-2024", "AIGC-DEMO", "VIP-USER", "OPEN-ACCESS"];

export default function SettingsPage() {
  const router = useRouter();
  const { apiConfig, setApiConfig } = useAppStore();
  
  // Mode: 'invite' or 'manual'
  const [mode, setMode] = useState<'invite' | 'manual'>('invite');
  
  // Form states
  const [inviteCode, setInviteCode] = useState("");
  const [analysisKey, setAnalysisKey] = useState("");
  const [visualBaseUrl, setVisualBaseUrl] = useState("https://api.openai.com/v1");
  const [visualModel, setVisualModel] = useState("gpt-4o");
  const [generationKey, setGenerationKey] = useState("");
  
  // UI states
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSaved, setIsSaved] = useState(false);

  // Load initial values
  useEffect(() => {
    setAnalysisKey(apiConfig.analysisKey || "");
    setVisualBaseUrl(apiConfig.visualBaseUrl || "https://api.openai.com/v1");
    setVisualModel(apiConfig.visualModel || "gpt-4o");
    setGenerationKey(apiConfig.generationKey || "");
    setInviteCode(apiConfig.inviteCode || "");
    
    if ((apiConfig.analysisKey || apiConfig.generationKey) && !apiConfig.inviteCode) {
      setMode('manual');
    }
  }, [apiConfig]);

  const handleVerifyInvite = async () => {
    setError(null);
    setIsLoading(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 1500));

      if (VALID_INVITE_CODES.includes(inviteCode.toUpperCase().trim())) {
        setApiConfig({
          ...apiConfig,
          inviteCode: inviteCode.toUpperCase().trim(),
          remainingUsage: 1,
          analysisKey: "INVITE-SESSION-KEY",
          generationKey: "INVITE-SESSION-KEY"
        });
        setIsSaved(true);
        setTimeout(() => {
            setIsSaved(false);
            router.push('/');
        }, 1500);
      } else {
        throw new Error("Invalid invitation code. Please try again.");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Verification failed");
    } finally {
      setIsLoading(false);
    }
  };

  const handleManualSave = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    
    setApiConfig({
      ...apiConfig,
      analysisKey,
      visualBaseUrl,
      visualModel,
      generationKey,
      inviteCode: undefined
    });
    
    setIsLoading(false);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  return (
    <div className="
      min-h-[100dvh] w-full 
      flex flex-col items-center justify-center 
      p-4 py-12 md:py-20  /* ✅ 核心修改：强制增加了上下的 py-12/20，确保永远不贴边 */
      relative overflow-hidden
    ">
      <SpiderWeb />

      {/* Back Button */}
      <button 
        onClick={() => router.back()}
        className="fixed top-4 left-4 md:top-6 md:left-6 z-50 p-2 bg-white/50 backdrop-blur-md rounded-full hover:bg-white/80 transition-all shadow-sm border border-white/60 group"
      >
        <ArrowLeft className="w-6 h-6 text-zinc-600 group-hover:text-zinc-900" />
      </button>

      {/* Glass Container */}
      {/* ✅ 核心修改：移除了 my-auto 和 py-10 md:py-0，完全由父容器控制间距 */}
      <div className="w-full max-w-xl z-10"> 
        <div className="
          relative flex flex-col gap-8 p-6 md:p-10
          bg-white/60 backdrop-blur-3xl border border-white/70 
          shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1),inset_0_1px_1px_rgba(255,255,255,0.8)] 
          ring-1 ring-white/60 rounded-2xl
        ">
          
          {/* Header */}
          <div className="flex flex-col gap-2 border-b border-black/5 pb-6">
            <div className="flex items-center gap-3 text-rose-600">
              {mode === 'invite' ? (
                <Ticket className="w-6 h-6 md:w-8 md:h-8" strokeWidth={2} />
              ) : (
                <Plug className="w-6 h-6 md:w-8 md:h-8" strokeWidth={2} />
              )}
              <h1 className="text-2xl md:text-3xl font-black tracking-tighter">
                {mode === 'invite' ? 'ACCESS GATEWAY' : 'API CONFIGURATION'}
              </h1>
            </div>
            <p className="text-xs md:text-sm font-mono text-zinc-500 tracking-wider">
              [ SECURE_CONNECTION_GATEWAY_V1.0 ]
            </p>
          </div>

          {/* Mode Switcher */}
          <div className="flex bg-zinc-100/50 p-1 rounded-xl">
            <button
              onClick={() => setMode('invite')}
              className={clsx(
                "flex-1 py-2 text-sm font-bold rounded-lg transition-all",
                mode === 'invite' ? "bg-white shadow-sm text-zinc-800" : "text-zinc-400 hover:text-zinc-600"
              )}
            >
              Invite Code
            </button>
            <button
              onClick={() => setMode('manual')}
              className={clsx(
                "flex-1 py-2 text-sm font-bold rounded-lg transition-all",
                mode === 'manual' ? "bg-white shadow-sm text-zinc-800" : "text-zinc-400 hover:text-zinc-600"
              )}
            >
              Manual API Keys
            </button>
          </div>

          {/* Form Fields - 增加最大高度限制以适应小屏幕 */}
          <div className="flex flex-col gap-6 max-h-[60vh] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-zinc-200 scrollbar-track-transparent">
            
            {mode === 'invite' ? (
               <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="space-y-3">
                    <label className="text-sm font-bold text-zinc-700 flex items-center gap-2">
                      <Ticket className="w-4 h-4 text-rose-500" />
                      ENTER INVITATION CODE
                    </label>
                    <div className="relative group">
                      <input 
                        type="text"
                        value={inviteCode}
                        onChange={(e) => {
                          setInviteCode(e.target.value);
                          setError(null);
                        }}
                        placeholder="e.g. TRIAL-2024"
                        className={clsx(
                          "w-full px-4 py-3 bg-white/40 border rounded-xl",
                          "text-zinc-800 font-mono text-lg tracking-wide text-center uppercase",
                          "focus:outline-none focus:ring-2 transition-all duration-300",
                          error 
                            ? "border-red-400 focus:border-red-500 focus:ring-red-500/10" 
                            : "border-white/60 focus:border-rose-500/50 focus:ring-rose-500/10"
                        )}
                      />
                    </div>
                    {error && (
                      <p className="text-xs text-red-500 font-medium text-center animate-pulse">
                        ⚠️ {error}
                      </p>
                    )}
                    <p className="text-[10px] text-zinc-400 text-center">
                      Code grants single-session access to Visual LLM & Image Gen features.
                    </p>
                  </div>
               </div>
            ) : (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                {/* Visual LLM Config */}
                <div className="space-y-3 p-4 bg-zinc-50/50 rounded-xl border border-zinc-100">
                  <label className="text-sm font-bold text-zinc-700 flex items-center gap-2">
                    <KeyRound className="w-4 h-4 text-rose-500" />
                    VISUAL LLM CONFIGURATION
                  </label>
                  
                  {/* Key */}
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase text-zinc-400 font-mono tracking-wider ml-1">API Key</label>
                    <div className="relative group">
                      <input 
                        type="password"
                        value={analysisKey}
                        onChange={(e) => setAnalysisKey(e.target.value)}
                        placeholder="sk-..."
                        className="
                          w-full px-4 py-2 bg-white border border-zinc-200 rounded-lg
                          text-zinc-800 font-mono text-sm tracking-wide
                          focus:outline-none focus:border-rose-500/50 focus:ring-2 focus:ring-rose-500/10
                          placeholder:text-zinc-300
                          transition-all duration-300
                        "
                      />
                    </div>
                  </div>

                  {/* Base URL & Model */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase text-zinc-400 font-mono tracking-wider ml-1 flex items-center gap-1">
                        <Globe className="w-3 h-3" /> Base URL
                      </label>
                      <input 
                        type="text"
                        value={visualBaseUrl}
                        onChange={(e) => setVisualBaseUrl(e.target.value)}
                        placeholder="https://api.openai.com/v1"
                        className="
                          w-full px-3 py-2 bg-white border border-zinc-200 rounded-lg
                          text-zinc-600 font-mono text-xs
                          focus:outline-none focus:border-rose-500/50 focus:ring-1 focus:ring-rose-500/10
                        "
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase text-zinc-400 font-mono tracking-wider ml-1 flex items-center gap-1">
                        <Cpu className="w-3 h-3" /> Model
                      </label>
                      <input 
                        type="text"
                        value={visualModel}
                        onChange={(e) => setVisualModel(e.target.value)}
                        placeholder="gpt-4o"
                        className="
                          w-full px-3 py-2 bg-white border border-zinc-200 rounded-lg
                          text-zinc-600 font-mono text-xs
                          focus:outline-none focus:border-rose-500/50 focus:ring-1 focus:ring-rose-500/10
                        "
                      />
                    </div>
                  </div>
                  
                  <p className="text-[10px] text-zinc-400 pt-1">
                    Compatible with OpenAI, DeepSeek, or any OpenAI-compatible Vision API.
                  </p>
                </div>

                {/* Generation API */}
                <div className="space-y-3 p-4 bg-zinc-50/50 rounded-xl border border-zinc-100">
                  <label className="text-sm font-bold text-zinc-700 flex items-center gap-2">
                    <KeyRound className="w-4 h-4 text-rose-500" />
                    IMAGE GENERATION (NANO-BANANA)
                  </label>
                  <div className="relative group">
                    <input 
                      type="password"
                      value={generationKey}
                      onChange={(e) => setGenerationKey(e.target.value)}
                      placeholder="nb-..."
                      className="
                        w-full px-4 py-3 bg-white border border-zinc-200 rounded-lg
                        text-zinc-800 font-mono text-sm tracking-wide
                        focus:outline-none focus:border-rose-500/50 focus:ring-2 focus:ring-rose-500/10
                        placeholder:text-zinc-300
                        transition-all duration-300
                      "
                    />
                  </div>
                  <p className="text-[10px] text-zinc-400">
                    Required. Only supports Nano-Banana API for generation.
                  </p>
                </div>
              </div>
            )}

          </div>

          {/* Action Footer */}
          <div className="pt-4 flex justify-end">
            <button
              onClick={mode === 'invite' ? handleVerifyInvite : handleManualSave}
              disabled={isLoading || isSaved}
              className={clsx(
                "px-8 py-3 rounded-xl font-bold tracking-wide transition-all duration-300 flex items-center gap-2 w-full justify-center md:w-auto",
                isSaved 
                  ? "bg-green-500 text-white shadow-lg scale-105"
                  : isLoading
                    ? "bg-zinc-200 text-zinc-400 cursor-not-allowed"
                    : "bg-rose-600 text-white shadow-[0_10px_20px_-5px_rgba(225,29,72,0.3)] hover:bg-rose-500 hover:shadow-[0_15px_30px_-5px_rgba(225,29,72,0.4)] hover:-translate-y-0.5 active:translate-y-0"
              )}
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  VERIFYING...
                </>
              ) : isSaved ? (
                <>
                  <Check className="w-5 h-5" />
                  {mode === 'invite' ? 'ACCESS GRANTED' : 'SAVED'}
                </>
              ) : (
                <>
                  {mode === 'invite' ? <Ticket className="w-5 h-5" /> : <Save className="w-5 h-5" />}
                  {mode === 'invite' ? 'REDEEM ACCESS' : 'CONNECT SYSTEM'}
                </>
              )}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}