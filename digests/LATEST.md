# Daily Skill Digest — 2027-01-02

> Automated daily briefing for **coding**, **Three.js / WebGPU / VRM game dev**, and **AI image generation**.
> Generated at `2027-01-02T01:46:45.284Z`

## 1. Tracked Stack Releases

| Repository | Latest Tag | Published | Status | Notes |
| --- | --- | --- | --- | --- |
| [mrdoob/three.js](https://github.com/mrdoob/three.js) | [r188](https://github.com/mrdoob/three.js/releases/tag/r188) | 2026-12-21 | stable | https://github.com/mrdoob/three.js/wiki/Migration-Guide 187--188 https://github.com/mrdoob/three.js/milestone/101?closed=1 - AnimationMixer - Improve setTime() . 35937 (@Mugen87) - Use Map for internal caches. 36032 (@mrdoob) - AnimationUt… |
| [pixiv/three-vrm](https://github.com/pixiv/three-vrm) | [v3.7.0](https://github.com/pixiv/three-vrm/releases/tag/v3.7.0) | 2026-12-22 | stable | https://github.com/pixiv/three-vrm/compare/v3.6.1...v3.7.0 https://github.com/pixiv/three-vrm/tree/v3.7.0 --- ✨ New Features - 1894: Add the opt-in migrateV0Surprised option to load VRM 0.x groups named Surprised with presetName: "unknown"… |
| [donmccurdy/glTF-Transform](https://github.com/donmccurdy/glTF-Transform) | [v4.5.1](https://github.com/donmccurdy/glTF-Transform/releases/tag/v4.5.1) | - | stable | Latest tag (no GitHub Release body). |
| [gkjohnson/three-mesh-bvh](https://github.com/gkjohnson/three-mesh-bvh) | [v0.10.1](https://github.com/gkjohnson/three-mesh-bvh/releases/tag/v0.10.1) | 2026-12-09 | stable | Fixed - wgslTagFn: Reading a function call's type before the function node is set up throwing an error. - LineLoopBVH: Closing the loop to the vertex after the draw range rather than its first vertex. - BVHComputeData: Meshes with morph ta… |
| [isaac-mason/recast-navigation-js](https://github.com/isaac-mason/recast-navigation-js) | [recast-navigation@0.44.0](https://github.com/isaac-mason/recast-navigation-js/releases/tag/recast-navigation%400.44.0) | 2026-10-30 | stable | What's Changed fix: 499 typescript 5.9 compatibility by @nyan-left in https://github.com/isaac-mason/recast-navigation-js/pull/500 chore: tooling refresh - pnpm, examples, github pages website, release workflow by @isaac-mason in https://g… |
| [vitejs/vite](https://github.com/vitejs/vite) | [v8.4.6](https://github.com/vitejs/vite/releases/tag/v8.4.6) | 2026-12-24 | stable | Bug Fixes asset: cache built URLs by inlining policy ( 24384) (e2abf05) asset: check the loaded module when deciding whether to inline an entry asset ( 24278) (46e06b1) bundled-dev: don't lose an update when a page connects after it ( 2456… |
| [microsoft/TypeScript](https://github.com/microsoft/TypeScript) | [v7.1.2](https://github.com/microsoft/TypeScript/releases/tag/v7.1.2) | 2026-12-17 | stable | Downloads are available on npm. |

## 2. Active Open-Source Repositories (Updated Last 7 Days)

### Three.js, WebGPU & TSL
- **[ThreeNativeHQ/threeblood](https://github.com/ThreeNativeHQ/threeblood)** (★ 239, updated 2027-01-02) — The Three.js API as fast native code. One Blood source runs in the browser on WebGPU and natively on Linux, Windows, macOS and Android.
- **[metavert-io/daedala](https://github.com/metavert-io/daedala)** (★ 31, updated 2027-01-02) — Procedural 3D and physics simulation for three.js and WebGPU, built for AI agents to drive.
- **[Eray114514/Deep-Space](https://github.com/Eray114514/Deep-Space)** (★ 223, updated 2027-01-02) — 打开网页就能玩的太空探索游戏：1,024 个程序化恒星系，从轨道一路飞到草地上，没有加载画面。 | A space exploration game in your browser: 1,024 procedural star systems, seamless flight from orbit to the grass.
- **[Glenn332/Empire-At-War-Browser-Edition](https://github.com/Glenn332/Empire-At-War-Browser-Edition)** (★ 193, updated 2027-01-01) — Star Wars: Empire at War and Forces of Corruption in your browser, on a new engine built for huge battles. Bring your own copy of the game.
- **[maxliebscher/GeoloJS](https://github.com/maxliebscher/GeoloJS)** (★ 94, updated 2027-01-01) — Procedural rock formations for Three.js and headless geometry pipelines. Follow the same sandstone from bedrock to fractured slabs, river cobbles and gravel.

### VRM & Three.js Game Dev
- **[SkyeShark/eidoverse-video](https://github.com/SkyeShark/eidoverse-video)** (★ 156, updated 2027-01-01) — Video-production toolkit for AI agents: Deno + WebGPU + three.js/TSL render engine with VRM character locomotion, simulations, effects, and a full audio pipeline — real-time GPU r…
- **[hyp3rclaw/crayon-humans](https://github.com/hyp3rclaw/crayon-humans)** (★ 207, updated 2027-01-01) — Open-source 3D character creator & animation editor in the browser — zero install, 2,113+ animations, cloth sim, sculpting, scriptable by AI agents (AGENTS.md), and GLB/FBX/VRM/US…
- **[CGIC-AI/hermes-psfn-avatar](https://github.com/CGIC-AI/hermes-psfn-avatar)** (★ 18, updated 2027-01-01) — 3D VRM VTuber & companion avatar overlay for Hermes Desktop and Web Dashboard (Three.js + @pixiv/three-vrm, 42 ARDY motion clips, 27 GoEmotions moods, PSFN Lite bridge)

### AI Image & 3D Asset Generation
- **[robertvoy/ComfyUI-Distributed](https://github.com/robertvoy/ComfyUI-Distributed)** (★ 669, updated 2027-01-02) — ComfyUI extension that enables multi-GPU processing locally, remotely and in the cloud
- **[guaardvark/guaardvark](https://github.com/guaardvark/guaardvark)** (★ 445, updated 2027-01-02) — Self-hosted AI studio on your own GPU: chat with your files (RAG), screen and browser agents, coding swarms, LoRA training, an MCP server for Claude Code and Cursor, and local vid…
- **[sfumato-ai/tela](https://github.com/sfumato-ai/tela)** (★ 3578, updated 2027-01-02) — Bare-metal C++20/CUDA inference engine for MiniMax-H3 — +81% faster than ComfyUI, 3 GB VRAM streaming, native 4–16 MP stills, FL2VA & decoder-free pi-H3 1.5
- **[Comfy-Org/ComfyUI](https://github.com/Comfy-Org/ComfyUI)** (★ 154297, updated 2027-01-02) — The most powerful and modular diffusion model GUI, api and backend with a graph/nodes interface. The fastest local inference engine in the world.
- **[BrightRaider/universal-gpu-unlock](https://github.com/BrightRaider/universal-gpu-unlock)** (★ 291, updated 2027-01-02) — Universal UEFI pre-boot tensor-rate unlocker for NVIDIA GeForce RTX 40, 30 & 20 (Ada, Ampere & Turing) across Windows, PyTorch, CUDA & WSL2. Features ACPI S3 sleep persistence (Ad…

## 3. Technical Discussions (Hacker News, Last 7 Days)

### Three.js & WebGPU
- [Claymation with Three.js](https://github.com/fournarin/claymation) (964 pts · [161 comments](https://news.ycombinator.com/item?id=51090336))
- [Show HN: Uncraq – Put Humpty Dumpty back together with AI in the browser](https://omalled.com/projects/apps/uncraq/) (36 pts · [6 comments](https://news.ycombinator.com/item?id=51096951))

### Game Dev & Shaders
- [Ask HN: How are you hoping to build a business in the AI era?](https://news.ycombinator.com/item?id=51063812) (242 pts · [399 comments](https://news.ycombinator.com/item?id=51063812))
- [My framework for AI-free game dev](https://www.joelotter.com/posts/2026/12/ai-free-dev/) (28 pts · [21 comments](https://news.ycombinator.com/item?id=51078967))

### AI Image & 3D Generation
- [Ask HN: What skills do you want to develop or improve in 2027?](https://news.ycombinator.com/item?id=51067587) (65 pts · [76 comments](https://news.ycombinator.com/item?id=51067587))
- [An image diffusion model inside a font](https://glyphs.maxbridgland.com/) (58 pts · [8 comments](https://news.ycombinator.com/item?id=51099688))
- [Show HN: PhotoBomb3D – Print any image and fold it into a 3D cube](https://henrygetz.github.io/PhotoBomb3D/) (54 pts · [5 comments](https://news.ycombinator.com/item?id=51143447))

## 4. Recent Research Papers (arXiv)

### Graphics & Real-Time Rendering (cs.GR)
- **[LEGO SAM: Segment Any LEGO Model through Chain of Disassembly](http://arxiv.org/abs/2612.51139v1)** (2026-12-31) — This paper introduces LEGO SAM, the first 3D segmentation framework for partitioning LEGO models into semantic parts. To start, we formulate LEGO segmentation at atom level with our generalized LEGO-…
- **[CATCH: Conservative Analytic Tile Coverage Hierarchy for Nonlinear 3D Gaussian Splatting](http://arxiv.org/abs/2612.51075v1)** (2026-12-31) — CATCH (Conservative Analytic Tile Coverage Hierarchy) is a training-free method for deciding which image tiles a 3D Gaussian can reach through nonlinear and rolling-shutter cameras. It replaces 3DGUT…
- **[PrefixSplat: Shared Level of Detail for Multi-Camera Gaussian Splatting](http://arxiv.org/abs/2612.51054v1)** (2026-12-31) — PrefixSplat is a training-free level-of-detail algorithm for 3D Gaussian splatting. Its goal is to preserve more visible detail at the same rendering budget, using a single scene shared by many camer…
- **[The Next Step in 3D Generation Post-Training](http://arxiv.org/abs/2612.50153v1)** (2026-12-31) — Post-training has become an effective approach for aligning generative models with human preferences and task-specific objectives, yet its application to 3D generation remains limited. Existing metho…

### Image & 3D Asset Generation (cs.CV)
- **[CulturalScenes: Do Image Generators Respect Local Cultural Norms?](http://arxiv.org/abs/2612.50873v1)** (2026-12-31) — While safety alignment aims to prevent image generators from producing harmful content, culturally inappropriate depictions may fall outside conventional safety policies. Whether image generators acc…
- **[ShadowFiend: HDR Lighting Tokens for Shadow-Consistent Vehicle Insertion in Driving Videos](http://arxiv.org/abs/2612.50313v1)** (2026-12-31) — Inserting vehicles into real driving videos offers a controllable way to create test scenarios, yet an inserted vehicle looks real only if it is lit like its surroundings and casts a shadow that agre…
- **[When Perspective Becomes Control: Verifying Role-Conditioned Image Generation](http://arxiv.org/abs/2612.50114v1)** (2026-12-31) — Role prompts are increasingly used in image generation as a soft form of control, allowing users to render scenes from perspectives such as a newcomer, visitor, local resident, or urban planner. Unli…
- **[Radar2Cam: 4D-Radar-to-Camera Image Generation with Detector Consistency and Camera-Plane Radar Tokens](http://arxiv.org/abs/2612.50074v1)** (2026-12-31) — Cameras lose vehicles at night and in bad weather, whereas 4D imaging radar keeps measuring, but its sparse point cloud is not intuitive to a human. A camera view generated from radar could serve rem…

---
_To merge insights from this digest into your Antigravity skills database, ask Antigravity: `run daily skill learner`._
