# Motion Craft

A **100% free-of-cost** Antigravity plugin for building studio-grade websites — combining a 16-point pre-build design blueprint, scroll choreography, section transitions, atmospheric shaders, physics sliders, kinetic typography, and tactile micro-interactions without paid templates or subscriptions.

## Zero-Cost Tech Stack
- **GSAP 3.13+** (including `ScrollTrigger`, `SplitText`, `Flip`, `Draggable`, `InertiaPlugin`, `CustomEase`, `MotionPathPlugin`, `MorphSVG`, `DrawSVG`) — free for commercial use under Webflow's "No Charge" license.
- **Lenis** (`lenis`, MIT) — smooth inertial scrolling synced to `gsap.ticker`.
- **Smooothy** (`smooothy`, MIT) — lightweight physics slider with zero-clone infinite loops and velocity parallax.
- **Zero-Dep Canvas 2D & Raw WebGL/GLSL** — dual-tone nebulae, fluid aurora shaders, halftone matrices, and horizon glows.
- **Native CSS Scroll-Driven Animations & View Transitions API** — zero-JS GPU animations and route transitions.
- **Barba.js** (MIT), **Motion** (MIT core), **OGL / Three.js** (MIT) — page transitions, React spring layouts, and selective 3D scenes.

## Included Customizations

### Always-On Rule (when enabled)
- `rules/AGENTS.md` — Enforces GPU-only animation properties, lifecycle cleanup (`useGSAP` / `gsap.context`), `prefers-reduced-motion`, Lenis+ScrollTrigger ticker sync, and declarative `data-motion-*` conventions.

### 9 Modular Skills (Progressive Disclosure)
1. **`design-blueprint-first`** — 16-point "Decided Before You Code" architectural & motion spec to prevent generic AI output.
2. **`motion-foundation`** — Lenis + GSAP ticker sync, scroll telemetry attributes, React/Vanilla lifecycle, easing & physics tokens.
3. **`scroll-choreography`** — Pinned stages, scroll-linked word illumination, opaque stacked cards, horizontal tracks, SVG stroke draw, CSS scroll-driven animations.
4. **`section-and-page-transitions`** — `[data-theme-section]` polarity switching, curved dark-seam cut-ins, 1px specular rim highlights, `clip-path` wipes, View Transitions API, Barba.js.
5. **`physics-sliders-and-marquees`** — Smooothy (infinite, parallax+speed, variable-width, vertical, link disambiguation), radial arc & pure CSS marquees.
6. **`kinetic-typography`** — Descender-safe `SplitText` line masks, block-mask sweeps, vertical odometer counters, character scrambles, and 6 curated `$0` studio font pairings.
7. **`cursor-and-microinteractions`** — Context-aware `[data-cursor-zone]` bubbles (`quickTo` + `overwrite: "auto"`), magnetic buttons, `Flip` tabs, velocity flick-card stacks, smooth accordions.
8. **`shader-and-canvas-backgrounds`** — Zero-dep Canvas 2D & raw WebGL/GLSL backgrounds (Dual-Tone Particle Nebula, Fluid Aurora Mesh, Halftone Matrix, Specular Horizon) with DPR cap & offscreen auto-pause.
9. **`preloaders-and-webgl-spice`** — Asset/font warmup preloaders coordinated with hero entrances, lightweight OGL/Three.js shader & velocity-distortion hooks.

### Specialized Agent
- **`motion-director`** — Runs the 16-point design blueprint upfront, plans page-level pacing & polarity rhythm, and audits live smoothness in the browser.
