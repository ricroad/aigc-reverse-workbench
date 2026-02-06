import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const RequestSchema = z.object({
  payload: z.object({
    prompt: z.string(),
    negative_prompt: z.string(),
    width: z.number(),
    height: z.number(),
    num_inference_steps: z.number(),
    guidance_scale: z.number(),
    seed: z.number(),
    sampler_name: z.string(),
  }),
  apiKey: z.string(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { payload, apiKey } = RequestSchema.parse(body);

    // Call Nano-Banana API
    const response = await fetch("https://api.banana.dev/v1/inference/call", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${apiKey}`
        },
        body: JSON.stringify({
            // Assuming standard Banana model inputs
            // Adjust based on specific model requirements if needed
            modelInputs: payload
        })
    });

    if (!response.ok) {
        throw new Error(`Banana API Error: ${response.statusText}`);
    }

    const data = await response.json();
    
    // Banana typically returns base64 or URL depending on model
    // Assuming standard format: { id: "...", modelOutputs: [{ image_base64: "..." }] }
    // We need to verify the actual response structure of the deployed model
    // For now, let's assume it returns a direct image URL or Base64 in a standard field
    
    // Placeholder logic for response parsing:
    // If real API, we would extract data.modelOutputs[0].image_base64
    // For safety, let's assume we get a URL or Base64 string back
    
    // Note: Since we don't have the exact Nano-Banana model endpoint schema documentation here,
    // I will implement a standard proxy. If the model returns base64, we might need to prefix it.
    
    const output = data.modelOutputs?.[0]?.image_base64 || data.modelOutputs?.[0]?.image_url;
    
    if (!output) {
         // Fallback or Error
         // If this is a simulation for now, we can throw
         throw new Error("No output from model");
    }
    
    // If base64 and missing prefix
    let finalUrl = output;
    if (!output.startsWith("http") && !output.startsWith("data:")) {
        finalUrl = `data:image/png;base64,${output}`;
    }

    return NextResponse.json({ url: finalUrl });

  } catch (error) {
    console.error("Generation Error:", error);
    // Fallback for demo purposes if API call fails (since we might not have a real valid key in testing)
    // return NextResponse.json({ url: "https://picsum.photos/1024/1024" }); // Debug fallback
    
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to generate image" },
      { status: 500 }
    );
  }
}
