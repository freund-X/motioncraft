---
name: design-blueprint-first
description: >-
  Runs the 16-point "Decided Before You Code" architectural and motion blueprint
  before building any landing page, portfolio, or marketing website. Prevents
  generic AI-template aesthetics by locking typography, grid measure, color
  polarity, easing curves, scroll budget, atmosphere, and anti-slop rules upfront.
  Use at the start of any new website or major page redesign.
---

# Design Blueprint First (16-Point Pre-Build Spec)

Great agency websites feel cohesive because **design, motion, and restraint are decided before writing a single line of HTML or CSS** — eliminating the 20-turn generic-AI redesign loop.

## Workflow

Before scaffolding a new page or landing site, output a concise **16-Point Blueprint** (see full rubric in [16-point-blueprint.md](./references/16-point-blueprint.md)) and calibrate exact numerical rules (motion budget, typography ratios, z-index ladder, zero white-flash guard, and 13-block cross-agent prompt template) using [craft-standards.md](./references/craft-standards.md):

1. **Grid & Measure:** Max container width (`1180px–1280px`), column rhythm, and body measure (`56ch–68ch`).
2. **Type Pairing & Scale:** Pick a curated `$0` studio pairing (never default generic Inter + Space Grotesk) with clear display-to-body ratio (`>= 3.2×`).
3. **Display Tracking & Descender Safety:** Set tight display tracking (`-0.02em` to `-0.04em`), `line-height >= 1.08`, and `0.2em` bottom mask buffers on `SplitText` lines so `g/y/p/j` never clip.
4. **Color Polarity & 60/30/10 Ratios:** Define exact bone/ink surface polarity (`light` vs `dark`), 1 primary signal accent, and secondary muted ink.
5. **Section Cadence & Seams:** Plan light/dark polarity shifts (`[data-theme-section]`) and curved dark-seam cut-ins (`32px–40px` radius) over architectural hairline grids instead of flat stripes.
6. **Primary Easing Personality:** Commit to **one** signature easing feel across the site (e.g., Editorial `expo.out` + `cubic-bezier(0.16, 1, 0.3, 1)` or Snappy Spring `linear()`).
7. **Stagger & Micro-Timing Scale:** Standardize micro hover (`180ms–320ms`), reveal (`650ms–850ms`), and stagger (`40ms–80ms`).
8. **Scroll Trigger Budget:** Limit to **1–2 signature pinned/scrubbed moments** per page (e.g., one word-illumination or stacked deck + one horizontal/slider showcase).
9. **Hover & Specular Rim Behavior:** Define tactile feedback (1px top-edge specular rim highlight on dark cards, dual-layer rolling pill text, magnetic pull `0.24–0.32`).
10. **Atmosphere & Shader Restraint:** Decide whether a single Canvas 2D / GLSL ambient hero or horizon glow adds depth — or stick to pure editorial photography + typography (`0` canvases).
11. **Imagery & Aspect Framing:** Use art-directed photography or sculptural 3D renders with consistent aspect ratios (`4:3`, `3:4`, `16:9`) — never flat placeholder gradients.
12. **Responsive Collapse Rules:** Specify how pinned horizontal tracks collapse to vertical stacks (`< 768px`) and how navbars/tabs avoid overflow at `390px`.
13. **Keyboard & Focus Ergonomics:** High-contrast `:focus-visible` outlines, semantic landmarks, and native `<dialog>` for drawers/modals.
14. **Reduced-Motion Fallbacks:** Wrap all spatial scrubs and custom cursors in `(prefers-reduced-motion: no-preference)` and `(hover: hover) and (pointer: fine)`.
15. **Editorial Copy Tone:** Concrete, crisp, high-signal headlines and labels; zero filler marketing clichés.
16. **Explicit "What NOT to Do" Ban List:** Name 3–5 specific traps to avoid on this project (e.g., no glowing purple SaaS blobs, no `opacity` fade on overlapping sticky cards, no `overwrite: true` with `quickTo`, no fake 3-second preloaders).

## Output Rule
Present the 16-point blueprint in a compact table (<= 25 lines) before generating page code, enforce at most **1 `heavy`** technique per viewport (`light`/`medium`/`heavy` budget from `craft-standards.md`), and keep hero copy fail-safe visible if JavaScript fails.
