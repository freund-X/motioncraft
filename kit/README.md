# Motion Craft

A **100% free-of-cost** Antigravity plugin for building studio-grade websites — combining a 16-point pre-build design blueprint, scroll choreography, frame sequences, interactive 3D/physics, section transitions, atmospheric shaders, physics sliders, kinetic typography, and tactile micro-interactions without paid templates or subscriptions.

## Zero-Cost Tech Stack
- **GSAP 3.13+** (including `ScrollTrigger`, `SplitText`, `Flip`, `Draggable`, `InertiaPlugin`, `CustomEase`, `MotionPathPlugin`, `MorphSVG`, `DrawSVG`) — free for commercial use under Webflow's "No Charge" license.
- **Lenis** (`lenis`, MIT) — smooth inertial scrolling synced to `gsap.ticker`.
- **Smooothy** (`smooothy`, MIT) — lightweight physics slider with zero-clone infinite loops and velocity parallax.
- **Zero-Dep Canvas 2D & Raw WebGL/GLSL** — dual-tone nebulae, fluid aurora shaders, halftone matrices, horizon glows, reeded glass lens refraction, and 1-bit Bayer dithering.
- **Native CSS Scroll-Driven Animations & View Transitions API** — zero-JS GPU animations and route transitions.
- **Three.js** (MIT), **Rapier WASM** (Apache-2.0), **Barba.js** (MIT), **Motion** (MIT core), **OGL** (MIT) — optional interactive 3D, rigid-body physics, page transitions, and React spring layouts.

## Included Customizations

### Always-On Rule (when enabled)
- `rules/AGENTS.md` — Enforces GPU-only animation properties, lifecycle cleanup (`useGSAP` / `gsap.context`), `prefers-reduced-motion`, Lenis+ScrollTrigger ticker sync, and declarative `data-motion-*` conventions.

### 12 Modular Skills (Progressive Disclosure)
1. **`design-blueprint-first`** — 16-point "Decided Before You Code" architectural & motion spec plus quantitative craft standards (`references/craft-standards.md`: motion budget, z-ladder, 13-block numerical prompt template, anti-slop rules).
2. **`motion-foundation`** — Lenis + GSAP ticker sync, scroll telemetry attributes, React/Vanilla lifecycle, easing & physics tokens.
3. **`scroll-choreography`** — Pinned stages, scroll-linked word illumination, opaque stacked cards, horizontal tracks, SVG stroke draw, CSS scroll-driven animations.
4. **`section-and-page-transitions`** — `[data-theme-section]` polarity switching, curved dark-seam cut-ins, 1px specular rim highlights, `clip-path` wipes, View Transitions API, Barba.js.
5. **`physics-sliders-and-marquees`** — Smooothy (infinite, parallax+speed, variable-width, vertical, link disambiguation), infinite 2D spatial parallax walls, radial arc & pure CSS marquees.
6. **`kinetic-typography`** — Descender-safe `SplitText` line masks, block-mask sweeps, vertical odometer counters, character scrambles, blur-to-crisp streaming text, and 6 curated `$0` studio font pairings.
7. **`cursor-and-microinteractions`** — Context-aware `[data-cursor-zone]` bubbles (`quickTo` + `overwrite: "auto"`), magnetic buttons, `Flip` tabs, velocity flick-card stacks, smooth accordions.
8. **`shader-and-canvas-backgrounds`** — Zero-dep Canvas 2D & raw WebGL/GLSL backgrounds (Dual-Tone Particle Nebula, Fluid Aurora Mesh, Halftone Matrix, Specular Horizon, Reeded Glass Clear Lens, 1-Bit Bayer Dither) with DPR cap & offscreen auto-pause.
9. **`preloaders-and-webgl-spice`** — Asset/font warmup preloaders coordinated with hero entrances, lightweight OGL/Three.js shader & velocity-distortion hooks.
10. **`scroll-frame-sequences`** — Zero-library Canvas 2D WebP/AVIF scroll-scrubbed image sequences, chunked preloading, product disassembly, 360° turntables, and frame-synced pinned hotspots.
11. **`interactive-3d-and-physics`** — Free Three.js + Rapier WASM + Web Audio foley patterns: 3D radial product wheels, curved cylinder galleries, physics colliding with headline typography, and 3D page-curl spreads.
12. **`tactile-themes-and-masks`** — Pure CSS `preserve-3d` vinyl LP / archive shelves with pull-out spinning discs, organic SVG `feTurbulence` ink-bleed displacement masks, procedural vortex canvases → `clip-path: circle()` iris wipes → curved SVG `<textPath>` orbital rings, cursor ink-hole spotlights, hover-inflate mega-type, and colorway flood switchers.

### Specialized Agent
- **`motion-director`** — Runs the 16-point design blueprint upfront, selects the lightest primitive with capability badges, plans page-level pacing & polarity rhythm, and audits live smoothness in the browser.
