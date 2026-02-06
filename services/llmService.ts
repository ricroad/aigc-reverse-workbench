import { PromptPayload } from "@/types";

interface AnalyzeParams {
  file: File;
  apiKey: string;
  baseUrl?: string;
  model?: string;
  targetRatio?: number | null;
}

export const llmService = {
  analyzeImage: async ({ file, apiKey, baseUrl, model, targetRatio }: AnalyzeParams): Promise<PromptPayload> => {
    // 1. Convert File to Base64
    const base64Image = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });

    // 2. Call Backend Proxy
    const response = await fetch("/api/analyze", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        image: base64Image,
        apiKey,
        baseUrl,
        model,
        targetRatio
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || "Failed to analyze image");
    }

    const data = await response.json();
    return data as PromptPayload;
  },
};
