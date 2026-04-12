# AutoVio Reddit Strategy

## Target Subreddits

### Tier 1 — High Priority (Launch Week)

| Subreddit | Members | Post Type | Angle |
|-----------|---------|-----------|-------|
| r/opensource | 100k+ | Show post | "Show r/opensource: AutoVio — open-source AI video generation pipeline" |
| r/selfhosted | 300k+ | Show post | "AutoVio: self-hosted AI video generation from text to MP4" |
| r/artificial | 500k+ | Discussion | "How we built an open-source AI video pipeline with multi-provider support" |
| r/SideProject | 100k+ | Show post | "I built an open-source AI video generation pipeline" |

### Tier 2 — Week 2-3

| Subreddit | Members | Post Type | Angle |
|-----------|---------|-----------|-------|
| r/webdev | 1M+ | Resource | "Open-source tool: generate product demo videos from text prompts" |
| r/MachineLearning | 2M+ | Project | Technical deep-dive on multi-provider architecture |
| r/typescript | 100k+ | Show post | "Full-stack TypeScript project: AI video generation pipeline" |
| r/node | 200k+ | Show post | "Express + MongoDB + AI: building a video generation pipeline" |

### Tier 3 — Ongoing

| Subreddit | Members | Post Type | Angle |
|-----------|---------|-----------|-------|
| r/videography | 400k+ | Tool | "AI-powered video generation for quick product demos (open source)" |
| r/startups | 1M+ | Resource | "Free tool to create product videos without hiring a video editor" |
| r/saas | 50k+ | Tool | "Create SaaS demo videos with AI — open-source pipeline" |
| r/devops | 300k+ | Tool | "Automate video generation in your CI/CD with AutoVio's REST API" |

## Posting Guidelines

### Do
- Follow each subreddit's rules exactly (check sidebar before posting)
- Use the subreddit's preferred post format (some require flair, tags, etc.)
- Be transparent: mention it's your project, link to GitHub
- Respond to every comment within 2-4 hours
- Share genuine value (how it works, what you learned building it)
- Use Reddit-native formatting (no emoji spam, no marketing speak)

### Don't
- Cross-post the same text to multiple subreddits
- Ask for upvotes or stars
- Post and disappear — engagement in comments is critical
- Use link posts when text posts perform better (most tech subs prefer text)
- Spam — max 1-2 subreddits per day during launch, then 1 per week

## Post Templates

### r/opensource Format
```
Title: Show r/opensource: AutoVio — open-source AI video generation pipeline

Body:
Hey r/opensource,

I've been working on AutoVio, an open-source AI video generation pipeline. It takes a text prompt and produces a finished MP4 video, handling the full workflow:

Text → LLM scenario → AI images → AI video clips → Timeline editor → Export

Key points:
- Self-hosted with your own API keys
- Multi-provider: mix Gemini/DALL-E for images, Veo/Runway for video
- Full timeline editor with overlays, transitions, audio
- REST API + MCP server for automation
- TypeScript, React, Express, MongoDB

GitHub: [link]
Docs: [link]

Looking for feedback on the pipeline design and contributions. The repo has good-first-issues tagged if you want to get started.

License: PolyForm Noncommercial 1.0.0
```

### r/selfhosted Format
```
Title: AutoVio: self-hosted AI video generation from text to MP4

Body:
If you've wanted to generate videos with AI without relying on cloud services like Runway or Synthesia, AutoVio might interest you.

It's a full pipeline: you give it a text prompt, and it generates a scenario, creates images, animates them into video clips, and lets you edit everything in a timeline editor before exporting.

Stack: Express + React + MongoDB + FFmpeg
Requirements: Node.js, MongoDB, FFmpeg, API keys for your chosen AI providers

You bring your own API keys (Gemini, OpenAI, Runway, etc.). The multi-provider architecture means you can swap providers without changing anything else.

Docker setup is available. [Details in docs]

GitHub: [link]
```

## Engagement Strategy

- **Day 1**: Post to Tier 1 subreddits (max 2 per day)
- **Day 2-3**: Respond to all comments, engage in discussions
- **Week 2**: Post to Tier 2 subreddits with different angles
- **Week 3+**: Post to Tier 3 subreddits, share updates in relevant threads
- **Ongoing**: Monitor mentions of "AI video generation" in target subs, comment helpfully when relevant (don't spam)

## Tracking

Track per subreddit:
- Post karma and comment count
- GitHub referral traffic (check GitHub Insights → Traffic)
- Star spikes correlated with post timing
