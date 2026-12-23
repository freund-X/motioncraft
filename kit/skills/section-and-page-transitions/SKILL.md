---
name: section-and-page-transitions
description: >-
  Implements scroll-driven light/dark theme polarity switching
  ([data-theme-section]), clip-path and curtain section reveals, native View
  Transitions API route morphs, and Barba.js SPA-like page transitions. Use when
  choreographing section-to-section contrast shifts or seamless navigation
  transitions between pages.
---

# Section & Page Transitions

Avoid jarring white flashes and monotonous single-background pages by treating sections as coordinated chapters and routes as continuous surfaces.

## 1. Scroll-Driven Theme Polarity Switching (Osmo Pattern)
- Tag major page bands with `data-theme-section="light"` or `data-theme-section="dark"` (or brand accents like `"accent"`).
- Use `ScrollTrigger` (or `IntersectionObserver` centered at the navbar height) to update `data-nav-theme` and `data-page-theme` on `<html>` / `<header>` whenever a band crosses the trigger line.
- Style navbar text, pill background, and page surface using CSS custom properties keyed off `[data-nav-theme="dark"]` / `[data-page-theme="dark"]` with a `300ms–450ms` `cubic-bezier(0.16, 1, 0.3, 1)` color transition.
- Reference implementation: [theme-polarity-switch.js](./examples/theme-polarity-switch.js).

## 2. Cinematic Section Reveals (`clip-path`, Curved Seams & Specular Rims)
- **Curved Dark-Seam Cut-Ins (Scrolltide Pattern):** Instead of flat horizontal color stripes between bone-light and obsidian-dark bands, float dark chapters inside rounded curved seams (`border-radius: 36px`, subtle horizontal margin) over light bands lined with faint architectural vertical hairlines (`rgba(18, 18, 20, 0.055)`).
- **1px Top-Edge Specular Rim Highlight:** On dark cards, replace uniform heavy borders with a concentrated `1px` radial top-edge highlight (`linear-gradient(90deg, transparent, rgba(0, 210, 255, 0.55), transparent)`) and a soft radial horizon glow emerging from deep black above footers.
- **Center-Expand Media Section:** Start a media frame with `clip-path: inset(12% 14% round 24px)` and scrub to `clip-path: inset(0% 0% round 0px)` as it enters the center viewport — zero layout reflow, pure GPU compositing.
- **Curtain / Split Reveal:** Pair a solid background mask (`scaleY: 1 -> 0` with `transform-origin: top`) with a subtle `scale: 1.08 -> 1` image settle inside an `overflow: hidden` container.

## 3. Native View Transitions API (Zero-JS / MPA & SPA)
- For multi-page sites (Astro, static HTML, Rails, Next.js MPA), opt in with `@view-transition { navigation: auto; }` and assign matching `view-transition-name` values to persistent headers or hero thumbnails for shared-element morphs.
- For SPA state/route changes, wrap DOM updates in `if (document.startViewTransition) document.startViewTransition(updateDOM)` with custom `::view-transition-old(root)` / `::view-transition-new(root)` blur-fade or curtain-wipe keyframes.
- Reference stylesheet: [view-transitions.css](./examples/view-transitions.css).

## 4. Barba.js for Custom Timeline Page Transitions (Static / Astro / Webflow-Style HTML)
- Structure HTML as `<body data-barba="wrapper"><main data-barba="container" data-barba-namespace="home">...</main></body>`.
- In `leave(data)`: animate a full-viewport transition curtain in (`clip-path` or `yPercent`), `await` completion, and call `ctx.revert()` on the departing page's `gsap.context()` + `ScrollTrigger.getAll().forEach(t => t.kill())`.
- In `enter(data)`: scroll to `0`, re-initialize Lenis + page modules, animate the curtain out, and trigger hero `[data-load-reveal]` choreography.
- Add `data-barba-prevent` to external, download, or anchor-only links.

## Verification Checklist
- Floating navbar contrast remains WCAG AA readable across every light, dark, and accent section.
- Navigating back/forward (`popstate`) restores scroll position and leaves zero orphaned `ScrollTrigger` instances.
