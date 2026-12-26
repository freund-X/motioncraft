# SIDE A — Analog Pressing Vault (Universal AI Prompt)

Use this prompt in **Antigravity**, **Claude Code**, **OpenAI Codex CLI**, or **Grok Build** to recreate or remix this zero-cost interactive 3D vinyl listening lounge.

## Full Recreation Prompt

Build a standalone single-page **Analog Pressing Vault** titled **"SIDE A"** using zero-cost engines only (**pure CSS 3D `preserve-3d`**, **GSAP 3.13+**, **Lenis**, **SVG `feTurbulence` displacement masks**, and **Web Audio API**).

- **Visual Identity & Palette:** Smoked-walnut radial stage (`#110f0d → #171411 → #2b231b`), warm ivory ink (`#f3ece1`), muted cream (`rgba(243,236,225,0.62)`), amplifier amber accent (`#e5a93c`), brushed brass shelf ledge (`#b88a44 → #6f4e24 → #2c1e0f`). Pair **`Bricolage Grotesque`** display with **`DM Sans`** body and **`IBM Plex Mono`** catalog specs. Add a subtle soft-light fractal noise grain overlay (`opacity: 0.11`).
- **Original Content:** 8 fictional European/American pressings (`SA-014..SA-070`, Jazz / Ambient / Soul / Electronic) with zero Japanese or Vasari poster text styling.
- **Signature Interactions:**
  1. **CSS 3D Record Crate:** Render 8 LP sleeves as 3D prisms (`perspective: 2200px; transform-style: preserve-3d`) standing on a brass ledge. The active sleeve rotates `-86deg` forward (`translateZ(96px)`) and slides a grooved black vinyl disc smoothly outward (`translateX(40%)`) spinning at `18s linear infinite`.
  2. **Sliding Amber Genre Tabs:** Segmented pill bar (`All`, `Jazz`, `Ambient`, `Soul`, `Electronic`) with an animated sliding indicator pill calculated via `getBoundingClientRect()`. On `<= 820px`, tighten tab typography/padding so all 5 tabs fit without a visible scrollbar.
  3. **User-Gesture Web Audio Lo-Fi Chord + VU Meter:** Clicking `Lo-Fi Tone` synthesizes a warm low-pass filtered `Fmaj9` chord + subtle vinyl crackle buffer, animating a 5-bar amber VU meter (`scaleY`). Pause automatically on `visibilitychange`.
  4. **SVG Ink-Bleed Gatefold Liner Notes:** Clicking the active cover or `Liner Notes & Tracklist` opens a dark smoked modal whose square artwork blooms through 5 expanding `<circle>` shapes inside an `<feTurbulence> + <feDisplacementMap scale="95">` SVG `<mask>`.
- **Motion & Accessibility Tokens:** Editorial easing `cubic-bezier(0.16, 1, 0.3, 1)`, sleeve transition `620ms`, disc slide `680ms`, `prefers-reduced-motion: reduce` disables spin/transitions/ink animation, keyboard `ArrowLeft`/`ArrowRight`/`Escape`, and `data-lenis-prevent` inside the modal sheet.

## Shorter Remix Prompt

Remake **SIDE A** as a **rare photography monograph shelf** or **independent architecture journal archive**: keep the smoked-walnut/brass CSS 3D `preserve-3d` spine shelf, sliding category pill, and SVG ink-bleed detail sheet, swapping the vinyl disc for a pull-out numbered contact sheet or blueprint foldout.
