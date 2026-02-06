import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import { z } from "zod";

// Schema for request validation
const RequestSchema = z.object({
  image: z.string(), // Base64 or URL
  apiKey: z.string(),
  baseUrl: z.string().optional(),
  model: z.string().optional(),
  targetRatio: z.number().nullable().optional(),
});

// The Core "Visual DNA" Methodology
const SYSTEM_PROMPT = `
# Role: Visual DNA Architect (视觉基因架构师)

# Objective:
You are an advanced visual analysis engine. Your task is to "reverse engineer" the input image into a highly structured, modular JSON prompt.
The goal is **100% Fidelity Reconstruction** while maintaining **Modularity** for future editing.

# The "Visual DNA" Protocol:
Analyze the image layer by layer using this strict framework:

## 1. Subject & Composition (The "What")
- **Identify**: Main subject(s) and exact pose/orientation.
- **Geometry**: Spatial relationships (e.g., golden ratio, symmetrical).
- **Editability**: Keep the subject distinct so it can be swapped later.

## 2. Material & Texture (The "Feel")
- **Physics**: Use rendering terms: "diffuse", "specular", "refraction", "roughness", "subsurface scattering".
- **Imperfections**: Look for "dust", "scratches", "patina".

## 3. Optical & Camera (The "Lens")
- **Equipment**: Focal length (e.g., 16mm vs 200mm), Aperture (f/1.8).
- **Focus**: Bokeh quality, depth of field.
- **Style**: Cinematic, Editorial, Macro, 3D Render, etc.

## 4. Lighting & Color (The "Mood")
- **Architecture**: Key, Fill, Rim light positions.
- **Temperature**: Warm vs Cool.
- **Grading**: Color palette keywords.

# Output Format (JSON Only):
Return ONLY a valid JSON object with this schema:
{
  "subject_anchor": "string",
  "environment_context": "string",
  "art_direction": "string",
  "technical_specs": "string",
  "full_combined_prompt": "string"
}
`;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { image, apiKey, baseUrl, model, targetRatio } = RequestSchema.parse(body);

    const openai = new OpenAI({
      apiKey: apiKey,
      baseURL: baseUrl || "https://api.openai.com/v1",
    });

    // Construct User Prompt with context awareness
    let userPrompt = "Analyze this image and reconstruct its Visual DNA.";
    
    if (targetRatio) {
      userPrompt += `\n\nIMPORTANT: The user intends to regenerate this image with a target aspect ratio of ${targetRatio.toFixed(2)}. Please ensure the 'subject_anchor' and 'composition' descriptions are compatible with this ratio, possibly suggesting framing adjustments if necessary to fit the subject perfectly within this new frame.`;
    }

    const response = await openai.chat.completions.create({
      model: model || "gpt-4o",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        {
          role: "user",
          content: [
            { type: "text", text: userPrompt },
            {
              type: "image_url",
              image_url: {
                url: image, // Supports both http URL and base64 data URI
                detail: "high",
              },
            },
          ],
        },
      ],
      response_format: { type: "json_object" },
      max_tokens: 1000,
    });

    const content = response.choices[0].message.content;
    if (!content) throw new Error("No content returned from LLM");

    const result = JSON.parse(content);
    
    // Map to our internal PromptPayload structure
    // Note: The LLM returns structural parts, we need to map them to Stable Diffusion parameters
    // For now, we map the 'full_combined_prompt' to 'prompt'
    // In a real scenario, we might want LLM to output SD params directly, but based on the requested schema:
    
    return NextResponse.json({
        prompt: result.full_combined_prompt,
        negative_prompt: "blurry, low quality, distortion, ugly, text, watermark, bad anatomy", // Default safe negative
        // We let the frontend calculate width/height based on ratio, but here we could potentially override
        // based on "technical_specs" if we parsed it deeper. For now, keep it simple.
        width: 1024, // Default fallback
        height: 1024, // Default fallback
        num_inference_steps: 30,
        guidance_scale: 7.0,
        sampler_name: "Euler a",
        seed: -1,
        // Include raw analysis for potential UI display
        _raw_analysis: result
    });

  } catch (error) {
    console.error("Visual Analysis Error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to analyze image" },
      { status: 500 }
    );
  }
}
