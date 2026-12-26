# CHLADNI — Spatial Acoustics & Resonance Lab (Universal AI Prompt)

Use this prompt in **Antigravity**, **Claude Code**, **OpenAI Codex CLI**, or **Grok Build** to recreate or remix this WebGL2 acoustic shader template.

## Full Recreation Prompt

Build a standalone **Spatial Acoustics Lab** titled **"CHLADNI"** using zero-cost engines only (**raw WebGL2/GLSL** with **Canvas 2D fallback**, **GSAP 3.13+**, and **Web Audio API**).

- **Visual Identity & Palette:** Obsidian (`#090a0d`), carbon panel (`#0f1116`), warm bone ink (`#f3efe6`), phosphor amber (`#f2a93b`), `1px` hairline grid (`rgba(243,239,230,0.11)`). Typography: **`Space Grotesk`** + **`IBM Plex Mono`**.
- **Signature Interactions:**
  1. **GPU Chladni Nodal-Line Plate:** Fragment shader evaluates `cos(nπx)cos(mπy) − cos(mπx)cos(nπy)` with smooth exponential uniform damping (`1 - exp(-5.5 * dt)`), phosphor halo glow, and subtle film grain. Falls back gracefully to Canvas 2D when WebGL2 is unavailable.
  2. **Harmonic Presets & Manual Eigenmode Sliders:** `256 Hz (2,5)`, `432 Hz (3,7)`, `618 Hz (5,8)`, `880 Hz (4,9)` + `Mode N`, `Mode M`, and `Sharpness` sliders.
  3. **Optional User-Gesture Web Audio Sine Generator:** Plays the exact active frequency with soft gain ramp and smooth pitch glide when hovering cards.
  4. **Phase-Aligned 1px Architectural Grid:** Hovering any acoustic chamber card shifts the Chladni mode and glides an amber top-border indicator via `gsap.quickTo`.
- **Guardrails:** DPR cap `<= 2`, `IntersectionObserver` pausing offscreen RAF, `prefers-reduced-motion: reduce` support.

## Shorter Remix Prompt

Adapt **CHLADNI** for a **synthesizer plugin**, **quantum wave-function viewer**, or **acoustics consultancy**: keep the obsidian `1px` hairline grid, raw WebGL2 eigenfunction shader, and phase-aligned indicator bar.
