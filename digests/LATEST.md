# Daily Skill Digest — 2026-12-31

> Automated daily briefing for **coding**, **Three.js / WebGPU / VRM game dev**, and **AI image generation**.
> Generated at `2026-12-31T20:11:28.629Z`

## 1. Tracked Stack Releases

| Repository | Latest Tag | Published | Status | Notes |
| --- | --- | --- | --- | --- |
| [mrdoob/three.js](https://github.com/mrdoob/three.js) | [r188](https://github.com/mrdoob/three.js/releases/tag/r188) | 2026-12-21 | stable | https://github.com/mrdoob/three.js/wiki/Migration-Guide 187--188 https://github.com/mrdoob/three.js/milestone/101?closed=1 - AnimationMixer - Improve setTime() . 35937 (@Mugen87) - Use Map for internal caches. 36032 (@mrdoob) - AnimationUt… |
| [pixiv/three-vrm](https://github.com/pixiv/three-vrm) | [v3.7.0](https://github.com/pixiv/three-vrm/releases/tag/v3.7.0) | 2026-12-22 | stable | https://github.com/pixiv/three-vrm/compare/v3.6.1...v3.7.0 https://github.com/pixiv/three-vrm/tree/v3.7.0 --- ✨ New Features - 1894: Add the opt-in migrateV0Surprised option to load VRM 0.x groups named Surprised with presetName: "unknown"… |
| [donmccurdy/glTF-Transform](https://github.com/donmccurdy/glTF-Transform) | [v4.5.1](https://github.com/donmccurdy/glTF-Transform/releases/tag/v4.5.1) | - | stable | Latest tag (no GitHub Release body). |
| [gkjohnson/three-mesh-bvh](https://github.com/gkjohnson/three-mesh-bvh) | [v0.10.1](https://github.com/gkjohnson/three-mesh-bvh/releases/tag/v0.10.1) | 2026-12-09 | stable | Fixed - wgslTagFn: Reading a function call's type before the function node is set up throwing an error. - LineLoopBVH: Closing the loop to the vertex after the draw range rather than its first vertex. - BVHComputeData: Meshes with morph ta… |
| [isaac-mason/recast-navigation-js](https://github.com/isaac-mason/recast-navigation-js) | [recast-navigation@0.44.0](https://github.com/isaac-mason/recast-navigation-js/releases/tag/recast-navigation%400.44.0) | 2026-10-30 | stable | What's Changed fix: 499 typescript 5.9 compatibility by @nyan-left in https://github.com/isaac-mason/recast-navigation-js/pull/500 chore: tooling refresh - pnpm, examples, github pages website, release workflow by @isaac-mason in https://g… |
| [vitejs/vite](https://github.com/vitejs/vite) | [v8.4.6](https://github.com/vitejs/vite/releases/tag/v8.4.6) | 2026-12-24 | NEW (<=7d) | Bug Fixes asset: cache built URLs by inlining policy ( 24384) (e2abf05) asset: check the loaded module when deciding whether to inline an entry asset ( 24278) (46e06b1) bundled-dev: don't lose an update when a page connects after it ( 2456… |
| [microsoft/TypeScript](https://github.com/microsoft/TypeScript) | [v7.1.2](https://github.com/microsoft/TypeScript/releases/tag/v7.1.2) | 2026-12-17 | stable | Downloads are available on npm. |

## 2. Active Open-Source Repositories (Updated Last 7 Days)

### Three.js, WebGPU & TSL
- **[meshy-dev/ThreeRT](https://github.com/meshy-dev/ThreeRT)** (★ 1163, updated 2026-12-31) — The native runtime for three.js: three.js, down to the metal. 45× smaller than Electron, on a Sony PS3, and path-traced at 60 fps on ray-tracing GPUs.
- **[ThreeNativeHQ/threenative-engine](https://github.com/ThreeNativeHQ/threenative-engine)** (★ 72, updated 2026-12-31) — ThreeNative — a small, vanilla-Three.js-first game framework for WebGPU games. Same source on web and native.
- **[Wendystar0628/AI-All-Round-Bench](https://github.com/Wendystar0628/AI-All-Round-Bench)** (★ 924, updated 2026-12-31) — AI全能测评 | AI All-Round Bench: a benchmark suite for AI coding agents on autonomous, end-to-end tasks under uniform conditions. Topics: AI Decathlon (13 scored tasks), AI Aesthetics…
- **[eugenehp/threers](https://github.com/eugenehp/threers)** (★ 88, updated 2026-12-31) — Drop-in three.js replacement in Rust: one core renders natively, headless and in the browser on WebGPU or WebGL2. THREE. API, path tracing, Gaussian splats, physics, OpenSCAD/CAD…
- **[Eray114514/Deep-Space](https://github.com/Eray114514/Deep-Space)** (★ 210, updated 2026-12-31) — 打开网页就能玩的太空探索游戏：1,024 个程序化恒星系，从轨道一路飞到草地上，没有加载画面。 | A space exploration game in your browser: 1,024 procedural star systems, seamless flight from orbit to the grass.

### VRM & Three.js Game Dev
- **[SkyeShark/eidoverse-video](https://github.com/SkyeShark/eidoverse-video)** (★ 155, updated 2026-12-31) — Video-production toolkit for AI agents: Deno + WebGPU + three.js/TSL render engine with VRM character locomotion, simulations, effects, and a full audio pipeline — real-time GPU r…

### AI Image & 3D Asset Generation
- **[Sstobo/bloodlathe](https://github.com/Sstobo/bloodlathe)** (★ 196, updated 2026-12-31) — A Blood language pipeline that converts images to 3d models with skeletons and procedural animation. Run by your Claude Code or Codex agent.
- **[alisson-anjos/MAGI-2-ComfyUI](https://github.com/alisson-anjos/MAGI-2-ComfyUI)** (★ 148, updated 2026-12-31) — ComfyUI custom nodes for running 482B MAGI-2 W4A8 + Qwen3.5-27B W4A8 on consumer <=32 GB VRAM GPUs (single-file & sharded NVMe streaming, Triton grouped MoE)
- **[islandmed/SculptForge](https://github.com/islandmed/SculptForge)** (★ 966, updated 2026-12-31) — The open 3D sculpting studio. Millions of polygons with layers and micro detail, Booleans, quad remeshing, cloth simulation, posing, PBR painting, UVs and map baking, Gaussian spl…
- **[sfumato-ai/tela](https://github.com/sfumato-ai/tela)** (★ 3524, updated 2026-12-31) — Bare-metal C++20/CUDA inference engine for MiniMax-H3 — +81% faster than ComfyUI, 3 GB VRAM streaming, native 4–16 MP stills, FL2VA & decoder-free pi-H3 1.5
- **[Comfy-Org/ComfyUI-Manager](https://github.com/Comfy-Org/ComfyUI-Manager)** (★ 17225, updated 2026-12-31) — ComfyUI-Manager is an extension designed to enhance the usability of ComfyUI. It offers management functions to install, remove, disable, and enable various custom nodes of ComfyU…

## 3. Technical Discussions (Hacker News, Last 7 Days)

### Three.js & WebGPU
- [Claymation with Three.js](https://github.com/fournarin/claymation) (964 pts · [160 comments](https://news.ycombinator.com/item?id=51090336))
- [Record Labels Tried to Walk Away from Grande Piracy Lawsuit, Now They Must Pay](https://torrentfreak.com/record-labels-tried-to-walk-away-from-grande-piracy-lawsuit-now-they-must-pay/) (81 pts · [6 comments](https://news.ycombinator.com/item?id=51053626))
- [Show HN: Uncraq – Put Humpty Dumpty back together with AI in the browser](https://omalled.com/projects/apps/uncraq/) (19 pts · [2 comments](https://news.ycombinator.com/item?id=51096951))

### Game Dev & Shaders
- [Ask HN: How are you hoping to build a business in the AI era?](https://news.ycombinator.com/item?id=51063812) (242 pts · [400 comments](https://news.ycombinator.com/item?id=51063812))
- [My framework for AI-free game dev](https://www.joelotter.com/posts/2026/12/ai-free-dev/) (28 pts · [21 comments](https://news.ycombinator.com/item?id=51078967))

### AI Image & 3D Generation
- [Ask HN: What skills do you want to develop or improve in 2027?](https://news.ycombinator.com/item?id=51067587) (65 pts · [76 comments](https://news.ycombinator.com/item?id=51067587))
- [An image diffusion model inside a font](https://glyphs.maxbridgland.com/) (58 pts · [8 comments](https://news.ycombinator.com/item?id=51099688))

## 4. Recent Research Papers (arXiv)

### Graphics & Real-Time Rendering (cs.GR)
- **[City-Mesh3R-v2: Efficient and High-Quality City-Scale 3D Mesh Reconstruction](http://arxiv.org/abs/2612.48892v1)** (2026-12-30) — High-fidelity, simulation-ready city-scale 3D mesh reconstruction from multi-view RGB images remains an open challenge due to the scale and geometric complexity of recovering fine-grained urban surfa…
- **[HighVisc-GS: Physics-Aware Simulation of Highly Viscous Materials with 3D Gaussian Splatting](http://arxiv.org/abs/2612.47900v1)** (2026-12-30) — 3D Gaussian Splatting (3DGS) is moving from static reconstruction toward interactive physical simulation, yet visually realistic results are not physically correct. This gap is particularly evident f…
- **[Computational Design of Visuotactile Lattices](http://arxiv.org/abs/2612.47772v1)** (2026-12-30) — Tactile sensing is essential for contact-rich robotic tasks, yet high performance and low-cost fabrication remain difficult to reconcile. Electrical and magnetic sensors can be cheaper, but they ofte…
- **[Horizon4D: Scaling Text-Driven 4D Mesh Generation with Compact Trajectory Voxel Latents](http://arxiv.org/abs/2612.47492v1)** (2026-12-29) — Generating realistic 4D mesh animations from text is a significant challenge in 3D content creation. While recent methods achieve promising results, they struggle to generate spatially and temporally…

### Image & 3D Asset Generation (cs.CV)
- **[Image Generation Is Not Pixel Reconstruction](http://arxiv.org/abs/2612.49053v1)** (2026-12-30) — Most latent image generators model representations learned for pixel reconstruction, preserving image-specific fine details. Yet image generation is not pixel reconstruction, as many realizations of…
- **[The Plankton Imaging Format (PIF): A Common Format, Library and Toolkit for Harmonizing Image Data across Instruments and Deployments](http://arxiv.org/abs/2612.49013v1)** (2026-12-30) — To investigate plankton and particle dynamics in terms of species diversity, ecosystem health, and carbon fluxes, a variety of in situ imaging systems and benchtop instruments have been developed and…
- **[R-DiT: Recursive Diffusion Transformers](http://arxiv.org/abs/2612.48479v1)** (2026-12-30) — Diffusion models have primarily scaled along two axes: increasing the number of model estimations and increasing the capacity of the denoiser. The former exhibits diminishing returns as sampling dept…
- **[FlowMentor: A Generative Critic for RL and On-Policy Distillation in Text-to-Image Generation](http://arxiv.org/abs/2612.48368v1)** (2026-12-30) — Online reinforcement learning (RL) has proven effective for improving text-to-image (T2I) generation. However, most methods rely on external rewards that evaluate only the final image, providing no d…

---
_To merge insights from this digest into your Antigravity skills database, ask Antigravity: `run daily skill learner`._
