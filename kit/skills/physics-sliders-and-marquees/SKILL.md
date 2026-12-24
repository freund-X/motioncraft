---
name: physics-sliders-and-marquees
description: >-
  Implements physics-driven smooth sliders and marquees using MIT-licensed
  Smooothy (infinite zero-clone loops, exponential damping, velocity-coupled
  parallax, variable-width center snapping, auto-scroll, vertical mode, drag-vs-click
  links) plus pure CSS infinite marquees and velocity-accelerated radial arc
  marquees. Use whenever building carousels, showcases, logo tickers, or interactive
  card tracks.
---

# Physics Sliders & Marquees

Replace stiff CSS scroll-snap carousels with buttery, inertial motion modeled on **Smooothy** (`vallafederico/smooothy`) and **Osmo**.

## 1. Smooothy Physics Slider (`npm install smooothy`, MIT)

Why Smooothy stands out:
- **Frame-rate-independent damping:** `damp(current, target, 1 / lerpFactor, deltaTime)` using `1 - Math.exp(-lambda * dt)`.
- **Zero-DOM-clone infinite wrap:** Wraps each slide via `symmetricMod(current + i, items.length)` so slides recycle seamlessly without duplicating nodes or breaking React/event listeners.
- **Built-in `parallaxValues[]` & `speed`:** Every frame exposes per-slide normalized offset and live velocity for inner image parallax or WebGL shader skew.
- **Auto-pauses offscreen** via `IntersectionObserver`.

### Core Configuration Patterns
- Standard infinite snap slider: `{ infinite: true, snap: true, lerpFactor: 0.3, dragSensitivity: 0.005, snapStrength: 0.1 }`.
- **Parallax + Velocity Elastic Lag:** Subclass `Core` (or pass `onUpdate`), damp `speed` with `damp(this.lerpedSpeed, speed, 5, deltaTime)`, and counter-translate inner `[data-p]` media by `parallaxValues[i] * intensity` + velocity offset. See [smooothy-parallax-speed.js](./examples/smooothy-parallax-speed.js).
- **React / Next.js Hook:** Mount `Core` inside `useEffect`, drive `slider.update()` from `gsap.ticker` (or `requestAnimationFrame`), and call `slider.destroy()` on unmount. See [smooothy-react-hook.tsx](./examples/smooothy-react-hook.tsx).
- **Link Drag-vs-Click Disambiguation:** Track `pointerdown` coordinates and timestamp; suppress `<a>` navigation if pointer movement exceeds `8px` or drag duration exceeds `220ms`.
- **Variable Width / Vertical / Auto-Scroll:** Set `variableWidth: true` for mixed-aspect editorial galleries, `vertical: true` with `flex-col` for vertical reels, or nudge `slider.target -= dt * speed` when `!slider.isDragging && !isHovered` for smooth hover-pausing auto-scroll.

## 2. Pure CSS Infinite Logo / Strip Marquee (Zero-JS)
- Duplicate the track once (`aria-hidden="true"` on the duplicate), place both inside a `display: flex; width: max-content` wrapper, and translate `-50%` on a linear `@keyframes` loop.
- Pause smoothly on hover (`animation-play-state: paused`) and disable animation under `@media (prefers-reduced-motion: reduce)`.

## 3. Velocity-Accelerated Marquee & Radial Card Arc (Osmo Pattern)
- **Scroll-Velocity Acceleration:** Track Lenis scroll `velocity` and temporarily boost a GSAP `timeScale` tween (`gsap.to(marqueeTween, { timeScale: 1 + Math.abs(velocity) * 0.25, duration: 0.3, overwrite: true })`), returning to `1` (or reversing direction to `-1` when scrolling up).
- **Radial Card Arc:** Arrange cards around a large off-center circle (`transform-origin: 50% 180%`, evenly distributed `rotate(calc(var(--i) * var(--step)))`) inside a clipped hero stage, rotating the parent container continuously and accelerating with scroll velocity.

## 4. Infinite 2D Spatial Parallax Wall (Zero-Clone Panning Canvas)
- Extend frame-rate-independent `damp()` and `symmetricMod(value, base)` into **two axes (`x`, `y`)** over a virtual wrapping tile (`wrapW × wrapH`).
- Assign each card a depth multiplier (`0.68` background, `1.0` mid, `1.32` foreground) so pointer dragging drifts layers at authentic parallax speeds without cloning DOM nodes.
- Lock `document.body.classList.add("is-dragging-slider")` (`user-select: none`) during active drags, suppress accidental link clicks after `>8px` movement, and pause RAF offscreen via `IntersectionObserver`.

## Verification Checklist
- Dragging a slide containing an `<a>` link never triggers accidental navigation.
- Infinite loop shows zero seam jump at desktop (`1440px`), tablet, and mobile widths.
- Keyboard arrows (`ArrowLeft` / `ArrowRight`) and visible prev/next controls work for accessibility.
