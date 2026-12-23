---
name: motion-foundation
description: >-
  Sets up the zero-cost Awwwards motion foundation: Lenis smooth scrolling synced
  with GSAP 3.13+ ticker, global scroll-state telemetry attributes
  (data-scrolling-direction, data-scrolling-started), React useGSAP and Vanilla
  gsap.context lifecycle cleanup, reduced-motion handling, and studio easing tokens.
  Use at the start of any animated website or when diagnosing jittery scroll triggers.
---

# Motion Foundation (GSAP 3.13+ & Lenis)

Establish a rock-solid, 120fps-capable motion backbone before layering individual scroll or UI effects.

## Free Packages
- `gsap` (3.13+ includes `ScrollTrigger`, `SplitText`, `Flip`, `Draggable`, `InertiaPlugin`, `CustomEase`, `MotionPathPlugin` at zero cost)
- `@gsap/react` (for React / Next.js projects)
- `lenis` (MIT smooth scroll)

## Core Setup Steps

1. **Single-Ticker Sync (Zero Jitter)**
   - Register GSAP plugins once at app bootstrap (`gsap.registerPlugin(ScrollTrigger)`).
   - Instantiate `Lenis` with `autoRaf: false`, pipe `lenis.on('scroll', ScrollTrigger.update)`, drive `lenis.raf(time * 1000)` from `gsap.ticker.add(...)`, and disable lag smoothing (`gsap.ticker.lagSmoothing(0)`).
   - Add `data-lenis-prevent` to any inner scrollable modal, drawer, dropdown, or code viewer.

2. **Global Scroll Telemetry Attributes**
   - Inside Lenis's `scroll` callback (or native passive scroll fallback), update `document.documentElement.dataset`:
     - `data-scrolling-started`: `"true"` once `scroll > 24`, else `"false"`.
     - `data-scrolling-direction`: `"down"` when `direction === 1`, `"up"` when `direction === -1`.
   - Drive compact sticky navbars, logo-to-mark morphs, and hide-on-scroll headers via pure CSS selectors targeting `[data-scrolling-started="true"]` and `[data-scrolling-direction="down"]`.

3. **Framework-Safe Cleanup & Font Refresh**
   - **React / Next.js:** See [lenis-gsap-react.tsx](./examples/lenis-gsap-react.tsx) — use `useGSAP(..., { scope })` and clean up Lenis on unmount.
   - **Vanilla / Astro / Static HTML:** See [lenis-gsap-vanilla.js](./examples/lenis-gsap-vanilla.js) — wrap animations in `gsap.context()` and expose a `destroy()` handle for route swaps.
   - Always run `document.fonts.ready.then(() => ScrollTrigger.refresh())` after custom fonts load.

4. **Reduced Motion & Easing Consistency**
   - Wrap spatial/scrubbed timelines in `gsap.matchMedia()` using `(prefers-reduced-motion: no-preference)`.
   - Pick **one** primary motion personality from [easings-and-physics.md](./references/easings-and-physics.md) (studio Bezier curves, CSS `linear()` springs, and exponential `damp` math) and reuse it consistently across the project.

## Verification Checklist
- Scrolling feels smooth on wheel and trackpad without double-inertia.
- Scrolling inside a modal with `data-lenis-prevent` does not move the background page.
- Resizing the viewport or toggling `prefers-reduced-motion: reduce` in DevTools leaves zero broken pinned spacers or invisible elements.
