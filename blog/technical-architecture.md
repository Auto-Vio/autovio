# How AutoVio Works: A Technical Deep Dive into AI Video Generation

> AutoVio is an open-source pipeline that turns a text prompt into a finished video. Here's how the architecture works under the hood.

---

## The Problem

AI video generation is fragmented. You need one tool to write a script, another to generate images, a third to animate them, and then manual editing to stitch everything together. Each tool has its own API, its own formats, its own quirks.

AutoVio unifies the entire workflow into a single, self-hosted pipeline.

## Architecture Overview

AutoVio is a TypeScript monorepo with three packages:

```
autovio/
├── packages/backend/    → Express API server (Node.js/Bun)
├── packages/frontend/   → React + Vite SPA
└── packages/shared/     → Shared TypeScript types
```

The backend exposes a REST API with full OpenAPI documentation. The frontend consumes it through a typed client. A shared types package ensures end-to-end type safety across the stack.

## The Five-Stage Pipeline

Every video goes through the same five stages:

### 1. Init

The user defines their project: subject, target audience, resolution (16:9, 9:16, 1:1), generation mode (Style Transfer or Content Remix), and optional reference assets.

### 2. Analyze

In Style Transfer mode, the user uploads a reference video. A vision AI model (currently Google Gemini) watches the video and extracts structured metadata: visual style, color palette, pacing, camera movements, and compositional patterns. This becomes the "style guide" that downstream stages follow.

### 3. Scenario

An LLM (Gemini, OpenAI, or Claude) writes a scene-by-scene script. Each scene gets:
- A narrative description
- An optimized image generation prompt
- A video animation prompt
- Transition instructions

The output is structured JSON, not freeform text — the pipeline needs machine-readable output to feed into the next stage.

### 4. Generate

This is where the AI models do the heavy lifting:
1. **Image generation** — each scene's image prompt is sent to an image model (Gemini Image, DALL-E 3, Flux, or Ideogram). The result is a high-quality still frame.
2. **Video generation** — each still image plus its video prompt is sent to a video model (Google Veo, Runway Gen-3, Kling, or Luma). The result is an animated clip (typically 4-8 seconds).

All generation is parallelizable — scenes are independent of each other.

### 5. Editor

A browser-based timeline editor lets users arrange clips, add text and image overlays, set transitions between scenes, mix audio tracks, and trim clips frame-by-frame. The final output is an exported MP4.

## Provider Architecture

The most interesting engineering decision in AutoVio is how it handles multiple AI providers. Instead of hard-coding provider logic, we use a clean interface pattern:

```typescript
interface IImageProvider {
  readonly id: string;
  readonly name: string;
  readonly models: ModelOption[];
  generate(
    prompt: string,
    negativePrompt: string,
    apiKey: string,
    modelId?: string,
    resolution?: { width: number; height: number },
  ): Promise<string>; // returns image URL
}

interface IVideoProvider {
  readonly id: string;
  readonly name: string;
  readonly models: ModelOption[];
  convert(
    imageUrl: string,
    prompt: string,
    duration: number,
    apiKey: string,
    modelId?: string,
    resolution?: { width: number; height: number },
  ): Promise<string>; // returns video URL
}
```

Each provider implements one of four interfaces (`IVisionProvider`, `ILLMProvider`, `IImageProvider`, `IVideoProvider`), and a central registry makes them available to the pipeline. Users can mix and match — use Claude for scenario writing, Gemini for images, and Runway for video, all in the same project.

Adding a new provider means implementing one interface and registering it. No pipeline code changes required.

## Data Model

Projects and "Works" (individual video generation runs) are stored in MongoDB. Each Work captures the full state of its pipeline run:

- Project configuration and style guide
- Scene-by-scene scenario output
- Generated image URLs per scene
- Generated video clip URLs per scene
- Editor state (timeline, overlays, transitions, audio)

This means any pipeline run is fully reproducible and resumable.

## MCP Integration

AutoVio ships with a Model Context Protocol (MCP) server. This lets AI coding assistants (Claude Code, Cursor, Claude Desktop) drive the entire pipeline programmatically:

```bash
npx @anthropic-ai/autovio-mcp
```

Your AI assistant can create projects, run the pipeline, and export videos — all through natural language.

## Self-Hosted by Design

AutoVio never phones home. You bring your own API keys, your own MongoDB instance, and your own storage. The entire pipeline runs on your infrastructure. You own every generated asset.

## What's Next

We're actively developing:
- More video providers as the market evolves
- Batch generation for producing multiple video variants
- A plugin system for custom pipeline stages
- Webhook support for CI/CD integration with content pipelines

---

## Get Involved

AutoVio is open-source and actively looking for contributors. Check out the repo at [github.com/Auto-Vio/autovio](https://github.com/Auto-Vio/autovio) and look for issues labeled `good first issue` to get started.

---

*Originally published on [dev.to/autovio](https://dev.to/autovio)*
