---
name: scroll-choreography
description: >-
  Builds Awwwards-caliber scroll animations: pinned narrative stages, scrubbed
  timelines, stacked overlapping cards, horizontal scroll tracks driven by vertical
  scroll, parallax media reveals, scroll-drawn SVG strokes, and zero-JS CSS
  Scroll-Driven Animations. Use when designing or implementing scroll-linked
  sections and storytelling flows.
---

# Scroll Choreography

Choose the lightest primitive that delivers the desired feel: **CSS Scroll-Driven Animations** for simple progress/entry parallax, and **GSAP ScrollTrigger** for pinned multi-step timelines and horizontal tracks.

## Decision Matrix

| Effect | Best Primitive | Reference / Example |
| :--- | :--- | :--- |
| Reading progress bar, subtle image entry zoom, card reveal on enter | **Native CSS** (`animation-timeline: scroll() / view()`) | [css-scroll-driven.css](./examples/css-scroll-driven.css) |
| Pinned multi-step feature showcase (`pin: true`, `scrub: 1`) | **GSAP ScrollTrigger** | [pinned-and-stacked.js](./examples/pinned-and-stacked.js) |
| Stacked overlapping cards (cards pin & scale down behind next card) | **GSAP ScrollTrigger** + sticky/pinned stack | [pinned-and-stacked.js](./examples/pinned-and-stacked.js) |
| Horizontal showcase track driven by vertical scroll | **GSAP ScrollTrigger** (`xPercent` / `x: () => -(track.scrollWidth - window.innerWidth)`) | [pinned-and-stacked.js](./examples/pinned-and-stacked.js) |
| Scroll-linked SVG hand-drawn dividers / callouts | **GSAP ScrollTrigger** + `stroke-dasharray` / `stroke-dashoffset` (or `DrawSVGPlugin`) | See SVG pattern below |

## Core Patterns

1. **Pinned Multi-Step Stage (Annnimate / Details.so Pattern)**
   - Give the stage a crisp `100svh` height and use `ScrollTrigger` with `pin: true`, `scrub: 0.8`, and `end: "+=250%"` (scaled to step count).
   - Crossfade visual frames, animate stat pills or rolling counters, and shift background color tokens cleanly inside a single timeline rather than overlapping multiple independent ScrollTriggers.
   - Always pass `invalidateOnRefresh: true` when using function-based end/translation values so responsive resizes recalculate accurately.

2. **Stacked Overlapping Cards**
   - Use `position: sticky; top: var(--stack-top); z-index: calc(var(--i) + 1);` on each card inside a tall wrapper, and keep every card **100% opaque (`opacity: 1`)** — **never animate `opacity` on overlapping stacked cards**, or receding cards behind them will bleed through the upper card's text!
   - Instead, scrub `scale: 0.94`, `yPercent: -3`, and an internal dark scrim overlay (`::after` opacity `0 -> 0.48` via `--dim-opacity`) as the next card enters.
   - Under `prefers-reduced-motion: reduce`, render a clean vertical stack without pinning or scaling.

3. **Horizontal Track on Desktop, Vertical Stack on Mobile**
   - Wrap horizontal scroll triggers in `gsap.matchMedia().add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", ...)` so touch mobile users get natural vertical browsing instead of awkward horizontal scrubbing.

4. **Scroll-Drawn SVG Accents (Smooothy / Osmo Pattern)**
   - Measure each `<path>` length with `path.getTotalLength()`, initialize `strokeDasharray: len` and `strokeDashoffset: len`, then tween `strokeDashoffset` to `0` on scroll (`start: "top 80%"`) with `power2.out` or `scrub: 0.5`.

5. **Scroll-Linked Word Illumination & Narrative Meter (Scrolltide Pattern)**
   - Split an editorial statement into word spans initialized at muted opacity (`0.22`), then scrub `stagger` to `opacity: 1` (`scrollTrigger: { trigger, start: "top 78%", end: "bottom 42%", scrub: 0.5 }`) synchronized with a hairline reading progress bar (`0% -> 100%`).
   - Under `prefers-reduced-motion: reduce`, render all words at full `opacity: 1` immediately.

## Verification Checklist
- Check pinned sections on short viewports (`1280×720`) so no headline or CTA clips offscreen.
- Confirm `invalidateOnRefresh: true` handles window resize cleanly without dead whitespace.
- Confirm progressive enhancement (`@supports (animation-timeline: view())`) when using CSS Scroll-Driven Animations.
