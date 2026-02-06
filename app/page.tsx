"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { useAppStore } from "@/store/useAppStore";
import { DropZone } from "@/components/DropZone";
import SpiderWeb, { SpiderWebRef } from "@/components/ui/SpiderWeb";

import { ParameterPanel } from "@/components/ParameterPanel";
import { GenerationLoader } from "@/components/GenerationLoader";
import { SplitComparison } from "@/components/SplitComparison";
import ActionControlDeck from "@/components/ActionControlDeck";
import { mockVisualLLM, mockNanoBanana } from "@/services/mockService";
import { llmService } from "@/services/llmService";
import { bananaService } from "@/services/bananaService";
import { AspectRatioSelector } from "@/components/AspectRatioSelector";
import { AnalysisVisualizer } from "@/components/AnalysisVisualizer";
import { AnimatePresence, motion } from "framer-motion";
import { PromptArchive } from "@/types";

import { IntroAnimation } from "@/components/IntroAnimation";

export default function Workbench() {
  const router = useRouter();
  const [showIntro, setShowIntro] = useState(true);
  
  const { 
    currentState, 
    setState, 
    currentImage, 
    setCurrentImage, 
    targetRatio,
    setTargetRatio,
    currentPayload, 
    setCurrentPayload, 
    currentResultUrl, 
    setCurrentResultUrl,
    addArchive,
    apiConfig,
    setApiConfig
  } = useAppStore();

  const spiderWebRef = useRef<SpiderWebRef>(null);

  // Create Object URL for the uploaded image
  const imageUrl = useMemo(() => {
    return currentImage ? URL.createObjectURL(currentImage) : "";
  }, [currentImage]);

  // State Machine Logic
  useEffect(() => {
    let isMounted = true;

    const runAnalysis = async () => {
      if (!currentImage) return;
      
      try {
        let payload;
        
        // 1. Check if user has configured Visual LLM keys
        const { analysisKey, visualBaseUrl, visualModel } = apiConfig;
        
        if (analysisKey && analysisKey !== "INVITE-SESSION-KEY" && analysisKey.trim() !== "") {
           // Use Real API Proxy
           payload = await llmService.analyzeImage({
             file: currentImage,
             apiKey: analysisKey,
             baseUrl: visualBaseUrl,
             model: visualModel,
             targetRatio: targetRatio
           });
        } else {
           // Use Mock Service
           payload = await mockVisualLLM.analyzeImage(currentImage);
           
           // Mock service needs manual override for ratio, Real API does it internally via Prompt
           if (isMounted && targetRatio) {
              const maxDim = 1024;
              let newWidth = maxDim;
              let newHeight = maxDim;
              
              if (targetRatio > 1) {
                 newHeight = Math.round(maxDim / targetRatio);
              } else {
                 newWidth = Math.round(maxDim * targetRatio);
              }
              payload.width = newWidth;
              payload.height = newHeight;
           }
        }
        
        if (isMounted) {
          setCurrentPayload(payload);
          setState('generating');
        }
      } catch (error) {
        console.error("Analysis failed", error);
        toast.error("Analysis Failed", {
          description: error instanceof Error ? error.message : "Could not analyze image."
        });
        setState('idle');
      }
    };

    const runGeneration = async () => {
      if (!currentPayload) return;

      try {
        let url;
        const { generationKey, inviteCode, remainingUsage } = apiConfig;
        
        // 2. Check if user has configured Generation keys
        if (generationKey && generationKey !== "INVITE-SESSION-KEY" && generationKey.trim() !== "") {
           // Use Real Nano-Banana API
           url = await bananaService.generateImage({
             payload: currentPayload,
             apiKey: generationKey
           });
        } else {
           // Use Mock Service
           url = await mockNanoBanana.generateImage(currentPayload);
        }

        if (isMounted) {
          setCurrentResultUrl(url);
          setState('review');

          // Consume invite usage
          if (inviteCode && (remainingUsage || 0) > 0) {
            setApiConfig({
              ...apiConfig,
              remainingUsage: (remainingUsage || 0) - 1
            });
          }
        }
      } catch (error) {
        console.error("Generation failed", error);
        toast.error("Generation Failed", {
          description: error instanceof Error ? error.message : "Could not generate image."
        });
        setState('idle');
      }
    };

    if (currentState === 'analyzing') {
      runAnalysis();
    } else if (currentState === 'generating') {
      runGeneration();
    }

    return () => { isMounted = false; };
  }, [currentState, currentImage, currentPayload, targetRatio, setState, setCurrentPayload, setCurrentResultUrl]);

  const handleSave = () => {
    if (!currentPayload || !currentResultUrl || !currentImage) return;

    const newArchive: PromptArchive = {
      id: crypto.randomUUID(),
      original_image_url: imageUrl, // In real app, this should be uploaded URL
      generated_image_url: currentResultUrl,
      payload: currentPayload,
      meta: {
        title: `Reverse Job #${Date.now().toString().slice(-4)}`,
        style_tags: ["Cyberpunk", "Neo-Brutalism"],
        difficulty_rating: "A-Tier",
        created_at: new Date().toISOString(),
      },
    };

    addArchive(newArchive);
    toast.success("Saved to Archive!", {
      description: `Job #${newArchive.meta.title.split('#')[1]} has been securely stored.`,
      duration: 2000,
      style: {
        color: 'rgb(225, 29, 72)',
      }
    });

    // Auto redirect to Archive page after a short delay
    setTimeout(() => {
        router.push('/archive');
    }, 1000);
  };

  const handleReset = () => {
    spiderWebRef.current?.triggerCapture();
    setCurrentImage(null);
    setCurrentPayload(null);
    setCurrentResultUrl(null);
    setState('idle');
  };

  if (showIntro) {
    return <IntroAnimation onComplete={() => setShowIntro(false)} />;
  }

  return (
    <div className="h-full w-full flex flex-col items-center justify-center p-4 md:p-8 relative overflow-hidden">
      {/* ... (rest of the component) */}
      
      {/* 1. SpiderWeb Background (Red/Capture Effect) */}
      <SpiderWeb ref={spiderWebRef} theme="light" />

      <AnimatePresence mode="wait">
        
        {/* IDLE STATE */}
        {currentState === 'idle' && (
          <motion.div 
            key="idle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full h-full flex items-center justify-center z-10"
          >
            <DropZone onFileSelect={(file) => {
              // Permission Check Logic:
              // 1. If keys are present, we use them (Real Mode)
              // 2. If invite code has quota, we use it (Invite Mode)
              // 3. If neither, we allow access but stay in "Mock Mode" (Demo Mode)
              
              // We no longer block access. The backend services (or mock services) 
              // will handle the actual API calls based on available credentials.
              
              spiderWebRef.current?.triggerCapture();
              setCurrentImage(file);
              setState('selecting_ratio'); // Go to selection step instead of analyzing
            }} />
          </motion.div>
        )}

        {/* SELECTING RATIO STATE */}
        {currentState === 'selecting_ratio' && currentImage && (
          <motion.div 
            key="selecting_ratio"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="w-full h-full flex items-center justify-center z-20"
          >
            <AspectRatioSelector 
              imageUrl={imageUrl}
              onSelect={(ratio) => {
                setTargetRatio(ratio);
                setState('analyzing');
              }}
              onCancel={() => {
                setCurrentImage(null);
                setState('idle');
              }}
            />
          </motion.div>
        )}

        {/* ANALYZING STATE */}
        {currentState === 'analyzing' && currentImage && (
          <motion.div 
            key="analyzing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full flex flex-col md:flex-row gap-8 items-center justify-center z-10 max-w-6xl"
          >
            <AnalysisVisualizer imageUrl={imageUrl} />
          </motion.div>
        )}

        {/* GENERATING STATE */}
        {currentState === 'generating' && currentPayload && (
          <motion.div 
            key="generating"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full flex flex-col items-center justify-center gap-8 z-10"
          >
            {/* Removed the dark background container wrapper */}
            <ParameterPanel payload={currentPayload} />
            <GenerationLoader />
          </motion.div>
        )}

        {/* REVIEW STATE */}
        {currentState === 'review' && currentResultUrl && (
          <motion.div 
            key="review"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full flex flex-col items-center justify-center z-10 gap-4"
          >
            {/* Removed outer container, kept SplitComparison directly with its own styling */}
            <div className="w-full max-w-5xl flex justify-center">
              <SplitComparison 
                originalUrl={imageUrl} 
                generatedUrl={currentResultUrl} 
                aspectRatio={targetRatio}
                onSave={() => {}} // Disabled internal save
              />
            </div>
            <div className="w-full max-w-5xl">
              <ActionControlDeck 
                onReset={handleReset} 
                onSave={handleSave} 
              />
            </div>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}
