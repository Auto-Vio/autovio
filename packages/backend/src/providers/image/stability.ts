import type { ModelOption } from "@autovio/shared";
import type { IImageProvider } from "../interfaces.js";

export class StabilityProvider implements IImageProvider {
  readonly id = "stability";
  readonly name = "Stability AI";
  readonly models: ModelOption[] = [
    { id: "stable-diffusion-xl-1024-v1-1", name: "SDXL 1.1", description: "High quality, 1024x1024" },
    { id: "stable-diffusion-v1-6", name: "SD 1.6", description: "Classic stable diffusion" },
  ];

  async generate(
    prompt: string,
    negativePrompt: string,
    apiKey: string,
    modelId = "stable-diffusion-xl-1024-v1-1",
    resolution?: { width: number; height: number },
  ): Promise<string> {
    const width = resolution?.width || 1024;
    const height = resolution?.height || 1024;

    const response = await fetch(
      `https://api.stability.ai/v1/generation/${modelId}/text-to-image`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          text_prompts: [
            { text: prompt, weight: 1 },
            ...(negativePrompt ? [{ text: negativePrompt, weight: -1 }] : []),
          ],
          cfg_scale: 7,
          height,
          width,
          steps: 30,
          samples: 1,
        }),
      }
    );

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Stability AI API error: ${error}`);
    }

    const result = await response.json();
    const base64Image = result.artifacts?.[0]?.base64;
    if (!base64Image) throw new Error("Stability AI returned no image");

    return `data:image/png;base64,${base64Image}`;
  }
}
