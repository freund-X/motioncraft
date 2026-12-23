---
name: cursor-and-microinteractions
description: >-
  Builds tactile micro-interactions inspired by Osmo and Details.so: single
  gsap.quickTo context-aware cursor zones ([data-cursor-zone]), magnetic buttons
  and dual-layer rolling pill text, GSAP Flip / Motion shared-element tabs and
  filters, draggable flick-card stacks (Draggable + InertiaPlugin), and smooth
  accessible CSS accordions. Use for hover states, cursors, buttons, tabs,
  cards, and interactive UI controls.
---

# Cursor & Tactile Micro-Interactions

High-craft micro-interactions give instant physical feedback without getting in the user's way.

## 1. Context-Aware Cursor Zones (`[data-cursor-zone]` — Osmo Pattern)
- Mount **one** fixed cursor element (`pointer-events: none; z-index: 9999`) initialized **only** inside `matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)")`.
- Drive `x` and `y` with `gsap.quickTo(cursorEl, "x", { duration: 0.28, ease: "power3.out" })` (zero tween allocation per `pointermove`).
- Tag interactive media/sliders with `data-cursor-zone="drag"`, `data-cursor-zone="play"`, or `data-cursor-zone="view"`; delegate `pointerover`/`pointerout` to morph the cursor bubble's label/icon and scale (`scale: 0 -> 1`).

## 2. Magnetic Buttons & Dual-Layer Rolling Pill Text
- **Magnetic Pull:** On `pointermove` inside `[data-magnetic]`, compute offset from button center (`dx`, `dy`), clamp strength (`0.2–0.35`), translate outer pill slightly and inner label slightly more for depth; on `pointerleave`, snap back with `elastic.out(1, 0.4)` (`0.65s`).
- **Rolling Dual-Text Hover:** Place two copies of the button label stacked vertically inside an `overflow: hidden` mask (`aria-hidden="true"` on the second copy); on hover, translate both `-100%` with `cubic-bezier(0.16, 1, 0.3, 1)` (`0.35s`) — zero JavaScript required.

## 3. Shared-Element Tabs & Filter Grids (`GSAP Flip` or `Motion layoutId`)
- **GSAP `Flip` (Vanilla / React / Vue):** Capture `const state = Flip.getState(indicatorEl)`, move `indicatorEl` into the newly active tab button (or toggle filter item visibility), then run `Flip.from(state, { duration: 0.45, ease: "power3.inOut", absolute: true })`.
- **Motion (React):** Give the active pill `<motion.span layoutId="active-tab-pill" transition={{ type: "spring", stiffness: 420, damping: 32 }} />`.

## 4. Draggable Flick-Card Stack (`Draggable` + Velocity Detection)
- Stack cards with slight fanned rotation/scale offsets and set `zIndex` synchronously via `gsap.set()` — **never tween `zIndex` inside `gsap.to()`**, or flung cards will fly back on top of the deck!
- Attach GSAP `Draggable.create(topCard, { type: "x,y" })`, track pointer velocity (`px/s`) in `onDrag`, and rotate proportionally (`rotation = x * 0.065`).
- On `onRelease`: if distance (`Math.abs(x) > 85`) **or** flick velocity (`Math.abs(vx) > 420`) exceeds threshold, immediately promote the remaining cards forward while flinging the card outward (`opacity: 0`, `0.28s`, `power2.out`). On complete, teleport the flung card invisibly (`gsap.set`) to `zIndex: 1` at the back of the stack and fade it softly into place (`opacity: 0 -> 1`). Otherwise snap back with `elastic.out(1, 0.55)`.

## 5. Smooth Accessible CSS Accordion (Zero-JS Height Animation)
- Animate `grid-template-rows: 0fr -> 1fr` on the accordion body wrapper (with `overflow: hidden` on its inner child) synced to `aria-expanded="true|false"` and `[data-accordion-status="open|closed"]`.

## Code Reference
See [cursor-zone-and-magnetic.js](./examples/cursor-zone-and-magnetic.js) for production-ready cursor zone + magnetic button + CSS rolling-pill implementations.

## Verification Checklist
- Custom cursor never appears on touch devices and never blocks clicks (`pointer-events: none`).
- Every interactive control has clear `:focus-visible` keyboard styling matching the hover polish.
