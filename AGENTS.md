# Motion Craft — Agent Entrypoint (`v1.3.0`)

Welcome! This repository hosts the **Motion Craft** zero-cost interactive playground (`index.html`, `components.html`, `themes.html`, `concepts.html`) and the **12-skill Universal AI Kit** (`./kit/`).

## Quick Discovery for AI Coding Agents
- **Always-on Motion Guardrails:** Read `./kit/rules/AGENTS.md` (mirror of `./kit/CLAUDE.md`).
- **Pre-Build Standards & 13-Block Prompt Template:** Read `./kit/skills/design-blueprint-first/references/craft-standards.md`.
- **All 12 Modular Skills:** Browse `./kit/skills/*/SKILL.md` (or fetch the single-file bundle at `./llms-full.txt`).
- **Machine-Readable Catalog:** `./catalog.json`
- **LLM Directory:** `./llms.txt`

## Core Rules (Summary)
1. **Zero-Cost Stack Only:** GSAP 3.13+, Lenis, Smooothy, Three.js, Rapier WASM, raw WebGL/GLSL, Canvas 2D, and native CSS.
2. **GPU-Only Properties:** Animate `transform`, `opacity`, and `clip-path` only; cap canvas DPR (`<= 2`); pause offscreen loops via `IntersectionObserver`.
3. **Motion Budget:** At most **1 `heavy`** technique per viewport paired with 2–4 quiet `light`/`medium` interactions.
4. **Accessibility & Safety:** Respect `prefers-reduced-motion: reduce`, disable custom cursor bubbles on coarse touch pointers, and keep above-the-fold copy fail-safe visible.
5. **Local Verification:** Run `.\serve.ps1 -Port 4175` (Windows) or `python3 -m http.server 4175` (macOS/Linux).
