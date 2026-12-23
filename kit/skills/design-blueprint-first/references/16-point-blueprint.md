# 16-Point "Decided Before You Code" Reference Rubric

Use this compact template before scaffolding any creative website so every component shares one art direction and motion language:

| # | Decision | Concrete Studio Default Example |
| :--- | :--- | :--- |
| 1 | **Grid & Measure** | `max-width: 1220px`, 12-col editorial grid, body measure `62ch`, subtle vertical hairline rails on light bands |
| 2 | **Type Pairing** | `Instrument Serif` (Display) + `DM Sans` (Body) + `IBM Plex Mono` (Telemetry) — or Fontshare `Clash Display` + `Satoshi` |
| 3 | **Tracking & Masks** | Display `-0.025em`, `line-height: 1.08–1.12`, SplitText line masks with `padding-bottom: 0.2em; margin-bottom: -0.2em;` |
| 4 | **Polarity & Ratios** | 60% Warm Bone (`#f4f2ed`) / 30% Obsidian (`#0e0e11`) / 10% Signal Coral (`#ff4d2e`) or Tide Cyan (`#00d2ff`) |
| 5 | **Section Seams** | `[data-theme-section]` auto-switching floating glass nav + `36px` curved dark-seam cut-ins |
| 6 | **Easing Personality** | Editorial `expo.out` (`cubic-bezier(0.16, 1, 0.3, 1)`) for reveals; CSS `linear()` spring (`k=320, c=24`) for micro-UI |
| 7 | **Timing Scale** | Hover `220ms`, reveal `780ms`, line stagger `75ms`, scrub `0.8` |
| 8 | **Scroll Budget** | Max 1 pinned horizontal/narrative stage + 1 scrubbed word-illumination or stacked depth section |
| 9 | **Specular & Hover** | 1px top-edge radial rim highlight on dark cards, dual-layer rolling pill text, magnetic strength `0.28` |
| 10 | **Atmosphere** | Single DPR-capped, `IntersectionObserver`-paused Canvas 2D/GLSL shader behind hero or footer horizon glow |
| 11 | **Imagery** | Art-directed photography or 3D renders with consistent `3:4` / `16:9` aspect framing and dark readability scrims |
| 12 | **Responsive Collapse** | Horizontal pin -> vertical stack below `768px`; zero horizontal overflow at `390px` |
| 13 | **Keyboard & Focus** | Native `<dialog data-lenis-prevent>`, `aria-expanded` accordions, `2px` high-contrast `:focus-visible` rings |
| 14 | **Reduced Motion** | `gsap.matchMedia("(prefers-reduced-motion: no-preference)")`; static frame on shaders; cursor disabled on coarse pointers |
| 15 | **Editorial Copy** | Short, crisp, architectural headlines (<= 10 words); tabular-nums monospace for telemetry/metrics |
| 16 | **What NOT to Do** | No generic purple SaaS gradients, no `opacity` tween on stacked sticky cards, no `overwrite: true` with `quickTo`, no `zIndex` inside `gsap.to()` |
