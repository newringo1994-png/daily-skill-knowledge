# Daily Skill Knowledge

Hands-free daily collector for **coding**, **Three.js / WebGPU / VRM game dev**, and **AI image generation** updates.

- **Latest Digest:** [`digests/LATEST.md`](./digests/LATEST.md)
- **Archive Index:** [`digests/INDEX.md`](./digests/INDEX.md)
- **Schedule:** Runs every day at **01:00 UTC (09:00 Asia/Taipei)** via [`.github/workflows/daily-skill-digest.yml`](./.github/workflows/daily-skill-digest.yml) and commits directly to `main`.

## What It Collects
1. **Tracked Stack Releases** — Latest releases for `three.js`, `three-vrm`, `glTF-Transform`, `three-mesh-bvh`, `recast-navigation-js`, `vite`, and `TypeScript`.
2. **Active Open-Source Repos** — High-signal repos updated in the last 7 days across Three.js/WebGPU/TSL, 3D web game dev, and AI game-asset generation.
3. **Technical Discussions** — Recent Hacker News threads (`>= 15` points) on WebGPU, shaders, game dev, and image generation.
4. **Research Papers** — Latest arXiv papers in `cs.GR` (Graphics) and `cs.CV` (Image & 3D Asset Generation).

## Customization
- Edit [`config.json`](./config.json) to add or remove tracked GitHub repositories, search queries, or arXiv topics.
- **Optional AI Skill Synthesis:** Add a `GEMINI_API_KEY` repository secret (*Settings → Secrets and variables → Actions*) to automatically include a **Skill Merge Candidates** section distilled by Gemini at the top of each daily digest. Without it, the workflow runs 100% free using public APIs.

## Merging into Antigravity Skills
Whenever you want to review and merge recent digests into your Antigravity skills database, tell Antigravity:
> `run daily skill learner`
