import { PromptPayload } from "@/types";
import { useAppStore } from "@/store/useAppStore";

// Interface for Visual LLM (extracts prompt/params from image)
export interface VisualLLMService {
  analyzeImage(file: File): Promise<PromptPayload>;
}

// Interface for Nano-Banana API (generates image from prompt/params)
export interface NanoBananaService {
  generateImage(payload: PromptPayload): Promise<string>;
}

// Mock Implementation
export const mockVisualLLM: VisualLLMService = {
  analyzeImage: async (file: File) => {
    // In a real app, we would use the key here:
    // const apiKey = useAppStore.getState().apiConfig.analysisKey;
    // if (!apiKey) throw new Error("Missing API Key");

    // 1. Get original image dimensions
    const getDimensions = (file: File): Promise<{width: number, height: number}> => {
      return new Promise((resolve) => {
        const img = new Image();
        img.onload = () => {
          resolve({ width: img.width, height: img.height });
          URL.revokeObjectURL(img.src);
        };
        img.src = URL.createObjectURL(file);
      });
    };

    const { width, height } = await getDimensions(file);

    // 2. Normalize to standard sizes
    // We strictly preserve aspect ratio and avoid arbitrary snapping that causes misalignment
    
    // Cap max dimension to 1024 to avoid over-generation cost
    const maxDim = 1024;
    let finalWidth = width;
    let finalHeight = height;

    if (width > maxDim || height > maxDim) {
       const ratio = Math.min(maxDim / width, maxDim / height);
       finalWidth = width * ratio;
       finalHeight = height * ratio;
    }

    finalWidth = Math.round(finalWidth);
    finalHeight = Math.round(finalHeight);

    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          prompt: "A futuristic cityscape with neon lights, cyberpunk style, rain-soaked streets, 8k resolution, highly detailed.",
          negative_prompt: "blurry, low quality, distortion, ugly, text, watermark",
          width: finalWidth,
          height: finalHeight,
          num_inference_steps: 30,
          guidance_scale: 7.5,
          sampler_name: "Euler a",
          seed: -1,
        });
      }, 3000); // 3s delay
    });
  },
};

export const mockNanoBanana: NanoBananaService = {
  generateImage: async (payload: PromptPayload) => {
    // In a real app, we would use the key here:
    // const apiKey = useAppStore.getState().apiConfig.generationKey;
    
    return new Promise((resolve) => {
      setTimeout(() => {
        // Return dynamic size image
        resolve(`https://picsum.photos/${payload.width}/${payload.height}`); 
      }, 5000); // 5s delay
    });
  },
};
