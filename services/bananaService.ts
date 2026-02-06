import { PromptPayload } from "@/types";

interface GenerateParams {
  payload: PromptPayload;
  apiKey: string;
}

export const bananaService = {
  generateImage: async ({ payload, apiKey }: GenerateParams): Promise<string> => {
    const response = await fetch("/api/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        payload,
        apiKey,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || "Failed to generate image");
    }

    const data = await response.json();
    return data.url;
  },
};
