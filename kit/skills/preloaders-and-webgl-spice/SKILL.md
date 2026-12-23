---
name: preloaders-and-webgl-spice
description: >-
  Guides purposeful preloaders coordinated with hero entrance choreography and
  selective, performance-safe WebGL effects using lightweight OGL or Three.js
  (ambient gradient/plasma orbs, image hover displacement, and DOM-synced
  velocity distortion planes). Use when adding an opening curtain sequence or
  WebGL visual depth without tanking Core Web Vitals.
---

# Preloaders & Selective WebGL Spice

Use preloaders and WebGL intentionally: Osmo achieves Awwwards SOTD with **0 canvases** on its homepage, while Annnimate and Smooothy use **1–2 focused WebGL canvases** for signature atmosphere and slider velocity distortion.

## 1. Purposeful Preloader -> Hero Handoff
- Never show a fake 3-second spinner on fast loads. Gate the preloader on **real readiness** (`Promise.all([document.fonts.ready, heroMediaReady])` with a hard ceiling timeout of `1200ms–1800ms`) and skip it on repeat in-session visits (`sessionStorage.getItem('visited')`) or under `prefers-reduced-motion: reduce`.
- Coordinate the exit with hero entrance (`[data-load-reveal]`):
  - Preloader progress reaches `100%` -> curtain wipes up (`clip-path: inset(0 0 100% 0)` or `yPercent: -100`, `0.75s`, `expo.inOut`),
  - At `-=0.35s` overlap, launch hero headline `SplitText` mask reveal + media subtle scale settle (`1.06 -> 1`) so the transition feels like one continuous motion.
- Reference implementation: [preloader-curtain.js](./examples/preloader-curtain.js).

## 2. Selective WebGL Architecture (100% Free & MIT)
Choose the lightest library for the job:
- **OGL (`ogl`, ~10 KB MIT):** Best for fullscreen ambient noise/plasma backgrounds, orbital glow spheres (Annnimate style), and 2D image displacement/hover liquid shaders.
- **Three.js (`three`, MIT):** Best when loading 3D `.glb` models with HDR environment maps or mixing 3D lighting with DOM overlays (Smooothy style).

### Performance & DOM-Sync Rules for WebGL
1. **Cap Device Pixel Ratio:** `Math.min(window.devicePixelRatio, 2)` (use `1.5` on mobile) to avoid 4K fragment shader bottlenecks.
2. **Pause Offscreen:** Attach an `IntersectionObserver` to every `<canvas>` and halt its render loop when `!isVisible` or `document.hidden`.
3. **Sync DOM Planes with Smooothy / Scroll:** Read `getBoundingClientRect()` on resize and shift mesh position via scroll/slider offset, feeding damped `speed` into a vertex shader uniform (`uVelocity`) to bend or skew planes smoothly on drag/scroll.
4. **Progressive Fallback:** Render real `<img>` / CSS gradient backgrounds underneath the canvas (`opacity: 0` on `<img>` only once the WebGL texture finishes uploading) so SEO, LCP, and low-power/WebGL-disabled devices degrade gracefully.
5. **Prevent First-Frame Stutter:** Compile shaders during idle/preloader time so the first scroll never drops frames.

## Verification Checklist
- First Contentful Paint / hero readability is never permanently blocked if JS fails (`<noscript>` or CSS fallback).
- GPU memory and event listeners (`resize`, `WebGLRenderer.dispose()` / geometry & texture disposal) clean up cleanly on unmount.
- Scrolling past a WebGL section pauses its RAF loop when out of view.
