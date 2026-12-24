# Motion Craft Guardrails

When building frontend UI, marketing sites, portfolios, or interactive web experiences while this plugin is enabled, apply the following motion-engineering standards:

## 1. Zero-Cost Commercial Stack Only
- Never recommend or require paid template vaults, paid motion subscriptions, or proprietary licensed components.
- Prefer: **GSAP 3.13+** (core + `ScrollTrigger`, `SplitText`, `Flip`, `Draggable`, `InertiaPlugin`, `CustomEase`, `MotionPathPlugin` — all free under Webflow's no-charge license), **Lenis** (MIT), **Smooothy** (MIT), **Motion** core (MIT), **Barba.js** (MIT), **OGL** / **Three.js** (MIT), and **native CSS Scroll-Driven Animations + View Transitions API**.
- Always check whether pure CSS (`animation-timeline`, `linear()`, `@view-transition`) solves an effect cleanly before adding JavaScript.

## 2. Frame-Rate & Core Web Vitals Discipline
- Animate **compositor-friendly properties only**: `transform` (`translate3d`, `scale`, `rotate`), `opacity`, and `clip-path`. Never animate `top`, `left`, `width`, `height`, `margin`, or `padding` inside scroll or hover loops.
- Use frame-rate-independent exponential damping (`1 - Math.exp(-lambda * deltaTime)`) for custom physics/RAF loops instead of raw frame-dependent `lerp(a, b, 0.1)`.
- Pause offscreen `requestAnimationFrame` loops, sliders, and WebGL canvases using `IntersectionObserver`.
- Call `ScrollTrigger.refresh()` after web fonts (`document.fonts.ready`) and layout-affecting media settle to prevent drifted scroll triggers.
- Avoid `will-change` sprawl; apply `will-change: transform` only to actively animating hero/pinned layers and release it when idle.

## 3. Clean Lifecycle & Framework Safety
- **React / Next.js:** Always wrap GSAP setup inside `@gsap/react`'s `useGSAP(() => { ... }, { scope: containerRef })` so StrictMode double-mounts and route unmounts revert cleanly with zero leaked triggers.
- **Vanilla JS / Astro / Vue:** Wrap page/component animations in `gsap.context(() => { ... }, rootEl)` and call `ctx.revert()` on teardown or Barba/View Transition swap.
- **Lenis + GSAP Sync:** Drive Lenis from `gsap.ticker` (`gsap.ticker.lagSmoothing(0)`) and pipe `lenis.on('scroll', ScrollTrigger.update)`. Never run two uncoordinated `requestAnimationFrame` loops for scroll and scroll triggers.
- Mark any nested scrollable modal, drawer, or code block with `data-lenis-prevent` so smooth scroll never hijacks inner scrolling.

## 4. Accessibility & Device Ergonomics
- Wrap non-essential motion in `gsap.matchMedia()` checking `(prefers-reduced-motion: no-preference)`. Under `prefers-reduced-motion: reduce`, skip spatial translations/scrubs and fall back to instant visibility or subtle opacity fades (`<= 0.2s`).
- Disable custom cursor followers on touch/coarse devices (`(hover: hover) and (pointer: fine)`).
- Keep text split reveals screen-reader friendly (use GSAP 3.13+ `SplitText` with built-in aria handling or preserve accessible `aria-label` on headings).

## 5. Declarative Hooks & Taste
- Prefer declarative `data-motion-*` attributes (`data-motion-reveal`, `data-theme-section`, `data-cursor-zone`, `data-scrolling-direction`) so parameters are self-documenting, inspectable in DevTools, and portable across React, Vue, Astro, and Vanilla HTML.
- Use intentional, tactile easing curves (e.g., `power3.out`, `expo.out`, custom Bezier `0.16, 1, 0.3, 1`, or damped springs) rather than default `ease` or `linear` for UI interactions.
- Choreograph contrast and restraint: combine calm editorial typography with 1–2 signature hero/scroll moments per page instead of animating every element identically.
- **Motion Budget:** Limit each viewport to at most **1 `heavy`** technique (WebGL/GLSL shader, Canvas 2D vortex, pinned scroll scrub, SVG displacement mask, or Rapier physics) paired with 2–4 quiet `light`/`medium` supporting interactions.
- **Zero White-Flash & Fail-Safe Visibility:** Always set matching `html, body { background: var(--bg); color: var(--fg); }` as the first CSS rule, and use `gsap.from(...)` or a 2-frame JS readiness guard so above-the-fold hero content never remains permanently trapped at `opacity: 0`.
