# Show HN Draft

## Title

Show HN: AutoVio – Open-source AI video generation pipeline (text to MP4)

## Post Body

```
I built AutoVio, an open-source pipeline that takes a text prompt and produces a finished MP4 video. It handles the entire workflow: scripting, image generation, video generation, editing, and export.

The pipeline:
1. You describe what you want (a product demo, a story, etc.)
2. An LLM writes a scene-by-scene scenario with prompts
3. AI generates an image for each scene (Gemini or DALL-E)
4. Those images get animated into video clips (Veo or Runway)
5. A timeline editor lets you arrange clips, add overlays, transitions, and audio
6. Export as MP4

It's self-hosted — you bring your own API keys and run it on your infra. The architecture is multi-provider, so you can mix and match different AI services per project.

Two modes: Style Transfer (replicate the style of a reference video) and Content Remix (build from scratch with a style guide).

Tech stack: TypeScript, React, Express, MongoDB, FFmpeg.

There's a REST API with OpenAPI spec and an MCP server for integration with AI assistants like Claude.

GitHub: https://github.com/Auto-Vio/autovio
Docs: https://auto-vio.github.io/autovio-docs/

I'd love feedback on the pipeline design and what features would be most useful. Happy to answer questions about the architecture.
```

## HN Posting Tips

- **Best time to post**: Tuesday-Thursday, 8-10 AM ET
- **Do NOT ask for upvotes** — against HN rules
- **Respond to every comment** within 1-2 hours
- **Be honest about limitations**: PolyForm Noncommercial license, current star count, early stage
- **Anticipated questions to prepare for**:
  - "Why not just use Runway?" → Self-hosted, no per-video cost, multi-provider, full pipeline
  - "What's the license?" → PolyForm Noncommercial 1.0.0 — free for non-commercial use
  - "How's the video quality?" → Depends on provider; Veo 2 gives near-commercial quality
  - "Can I use my own models?" → Multi-provider architecture; adding local model support is on the roadmap
  - "What's the cost to run?" → Only API costs from your chosen providers; no AutoVio fee
