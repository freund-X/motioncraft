---
name: tactile-themes-and-masks
description: Builds original tactile archival and ceremonial motion themes using pure CSS 3D prisms (vinyl LP / book / archive shelves), SVG fractal-noise ink-bleed displacement masks, Canvas 2D rising steam & water-infusion bloom physics, horizontal shoji double-shutter clip-path wipes, animated SVG steep timer rings, harvest aroma meters, cursor ink-hole spotlights, hover-inflate mega-type, and colorway flood switchers. Use when crafting signature storytelling themes, listening bars, fine tea houses, editorial catalogs, or product configurators.
---

# Tactile Themes & Organic Masks

Build signature, tactile, zero-cost themes inspired by physical craft (12" vinyl LP crates, single-estate ceremonial tea houses, archival monographs, and product studios) without heavy 3D downloads or paid templates.

## 1. 3D Physical Archive Shelf / Vinyl LP Crate (`preserve-3d`)
- **Geometry:** Wrap items inside a container with `perspective: 2200px` and give each item `transform-style: preserve-3d`.
- **Two perpendicular faces:**
  - **Spine face** sits front-facing at `translateZ(depth / 2)` for unselected records.
  - **Cover face** sits perpendicular at `rotateY(90deg) translateZ(spineWidth / 2)` so rotating the active sleeve `rotateY(-86deg)` swings the artwork cleanly toward the viewer with a `-1.5deg` to `-2.5deg` editorial tilt.
- **Pull-out Vinyl Disc:** Place a glossy radial-groove disc inside the sleeve (`z-index: -1`) that slides horizontally out (`translateX(36%)`) and spins gently (`33⅓ RPM` ≈ `18s` linear infinite) only on `.is-active`, paused under `prefers-reduced-motion: reduce`.
- **Sliding Tab Indicator:** Use ONE shared indicator pill under genre/era filter tabs moving strictly via `transform: translate3d(x, 0, 0)` and `width` transitions.

## 2. Organic SVG Ink-Bleed Displacement Reveal
Replace rigid box fades on archival modal covers with organic liquid ink expansion:
```xml
<svg viewBox="0 0 400 400">
  <defs>
    <filter id="ink-filter">
      <feTurbulence type="fractalNoise" baseFrequency="0.015" numOctaves="3" result="noise" />
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="95" />
    </filter>
    <mask id="ink-mask">
      <g filter="url(#ink-filter)">
        <circle cx="110" cy="140" r="0" fill="#fff" />
        <circle cx="265" cy="120" r="0" fill="#fff" />
        <circle cx="200" cy="240" r="0" fill="#fff" />
        <circle cx="300" cy="295" r="0" fill="#fff" />
        <circle cx="120" cy="300" r="0" fill="#fff" />
      </g>
    </mask>
  </defs>
  <image href="./cover.jpg" width="400" height="400" mask="url(#ink-mask)" />
</svg>
```
- Animate circle `attr: { r: 190..220 }` with staggered `power3.out` (`0.85–1.0s`).
- Under `prefers-reduced-motion: reduce`, set final `r` immediately with no turbulence expansion.

## 3. Rising Steam & Infusion Bloom → SVG Steep Ring → Shoji Shutter Reveal
- **DPR-Capped Canvas 2D:** Cap `devicePixelRatio` at `2`, pause offscreen with `IntersectionObserver`. Draw multi-harmonic curling silk steam plumes rising over pale celadon water (`Stage 01`), morphing into radial amber-jade convection blooms with drifting sculpted Bezier tea leaves (`Stage 02`).
- **Animated SVG Steep Timer Ring:** Bind `stroke-dashoffset` directly to sequence progress (`circumference * (1 - pct)`) paired with frosted botanical telemetry cards (`Stage 03`).
- **Shoji Double-Shutter Reveal:** Unveil the interactive 2-column tasting atelier from center outward via `clip-path: inset(0% 50% 0% 50%)` → `inset(0% 0% 0% 0%)` (`Stage 04`).
- **GPU Aroma Meters:** Animate tasting bars (`Umami`, `Floral`, `Body`) strictly via `transform: scaleX(...)` with `transform-origin: left center` and a live brewed liquor color swatch (`--tea-liquor`).

## 4. Compact Interactive Hero Concepts
- **Cursor Ink-Hole Spotlight:** Track pointer coordinates into CSS variables (`--spot-x`, `--spot-y`) driving a `mask-image: radial-gradient(...)` over giant muted display type. Add gentle auto-orbit drift when idle so touch devices still perceive the reveal.
- **Hover-Inflate Mega-Type:** Wrap letters in inline-block spans and animate `scaleY`/`scaleX`/`y`/`rotation` with neighboring letter falloff on `pointerenter`, settling elastically (`elastic.out(1, 0.55)`) on leave.
- **Colorway Flood Switcher:** Expand an absolute circular backdrop (`scale: 0 -> 3.1`) from behind the product cut-out when a swatch is clicked, then commit the solid background color `onComplete` so repeated clicks always ripple freshly.

## Checklist
- GPU-only transforms (`translate3d`, `scale`, `rotate`, `clip-path`, `opacity`).
- Keyboard (`ArrowLeft`/`ArrowRight`/`Escape`) and ARIA tab/dialog support on shelves & sheets.
- Respect `prefers-reduced-motion: reduce` and touch viewports (`390×844` zero overflow).
