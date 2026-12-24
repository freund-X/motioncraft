---
name: scroll-frame-sequences
description: >-
  Builds zero-library scroll-scrubbed Canvas 2D WebP/AVIF frame sequences for
  chapter-by-chapter product disassembly, 360-degree turntable rotation, pinned
  frame-synced hotspots, real-progress chunked preloaders, and reduced-motion
  poster fallbacks. Use when scrubbing image sequences directly on scroll.
---

# Scroll-Scrubbed Frame Sequences (Zero-Library Canvas 2D)

Deliver cinema-grade product teardowns, 360° fashion/hardware rotations, and exploded reveals using a single DPR-capped `<canvas>` instead of heavy 3D meshes or janky `<video>.currentTime` scrubbing.

## Architecture & Best Practices

1. **Format & Frame Budget:**
   - Export **AVIF or WebP** frames (`96–240` frames for smooth disassembly/turntable, sized around `1280px–1600px` wide at quality `72–80`).
   - Paint Frame `0` immediately as a visible hero poster so LCP stays instant while the remaining frames stream in the background.

2. **Progressive Chunked Preloading + Real Progress:**
   - Load frame `0` first, then fetch remaining frames in small batches (`concurrency = 6`) calling `await img.decode()` when available so the first scroll never stalls the main thread.
   - Report true loaded ratio (`loaded / total`) to a subtle preloader progress bar rather than a fake timer.

3. **DPR-Capped `object-fit: cover` Drawing:**
   - Clamp `dpr = Math.min(window.devicePixelRatio || 1, 1.75)` on `<canvas>`.
   - Compute cover-fit source/destination coordinates (`imgAspect` vs `canvasAspect`) so the sequence fills any desktop or mobile viewport with zero distortion.
   - Deduplicate redraws: only call `ctx.drawImage(...)` when `frameIndex !== lastDrawnFrame` or on resize.

4. **Frame-Synced Pinned Hotspots:**
   - Define editorial callouts declaratively as `{ el, startFrame, endFrame, xPct, yPct }`.
   - Toggle `data-active="true|false"` inside the scrub callback so crisp spec pills fade/lift in cleanly during their target chapter and hide outside it.

5. **Reduced Motion & Cleanup:**
   - Under `(prefers-reduced-motion: reduce)`, draw only frame `0` (plus an optional static gallery of key frames) and skip the pinned `ScrollTrigger`.
   - Revert `ScrollTrigger` and detach `resize` listeners on unmount.

## Code Reference
See [canvas-frame-scrubber.js](./examples/canvas-frame-scrubber.js) for a complete, production-ready DPR-capped frame scrubber with chunked preloading, `cover` math, and hotspot windowing.
