// Types Definition

export interface PromptPayload {
  prompt: string;
  negative_prompt: string;
  width: number;
  height: number;
  num_inference_steps: number; // e.g., 30
  guidance_scale: number;      // e.g., 7.5
  sampler_name: string;        // e.g., "Euler a"
  seed: number;                // -1 for random
}

export interface ArchiveMeta {
  title: string;
  style_tags: string[];        // e.g., ["Cyberpunk", "Realistic"]
  difficulty_rating: string;   // e.g., "S-Tier", "A-Tier"
  created_at: string;
}

// Complete Archive Object Structure
export interface PromptArchive {
  id: string;
  original_image_url: string;
  generated_image_url: string; // Successfully reproduced image
  payload: PromptPayload;
  meta: ArchiveMeta;
}
