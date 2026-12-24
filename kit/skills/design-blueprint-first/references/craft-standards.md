# Craft Standards & Quantitative Spec Guide

Distilled from studio-grade zero-cost motion references and `Motionsites-AI/claude-skill` methodology: start with numerical constraints and a single signature idea instead of vague style adjectives.

## 1. The Motion Budget Rule
- **One Signature + 2–4 Quiet Supports:** Never stack competing heavy animations inside a single viewport.
- Assign explicit cost tiers:
  - `light` — CSS transform/opacity fades, border highlights, single-property hover shifts, hairline reveals.
  - `medium` — GSAP `SplitText` line masks, `Flip` shared-element tabs, Smooothy damped sliders, SVG stroke draws, CSS 3D hover tilt.
  - `heavy` — WebGL/GLSL fragment shaders, Canvas 2D vortex/particle fields, pinned multi-stage scroll scrubs, SVG turbulence displacement masks, Rapier physics.
- **Hard Limit:** At most **1 `heavy`** technique visible per viewport on desktop; degrade cleanly to static poster/CSS transform under `prefers-reduced-motion: reduce` or coarse touch pointers (`(hover: none)`).

## 2. Quantitative Typography Ratios
| Role | Desktop Size (`clamp`) | Line-Height | Tracking | Weight |
|------|------------------------|-------------|----------|--------|
| Mega Wordmark | `14vw – 24vw` | `0.80 – 0.90` | `-0.04em` to `-0.07em` | `700 – 900` |
| Hero H1 | `5× – 6×` body (`3.4rem – 6rem`) | `1.05 – 1.12` (descender-safe) | `-0.02em` to `-0.04em` | `400 – 700` |
| Section H2 | `2.2rem – 3.5rem` | `1.06 – 1.15` | `-0.02em` to `-0.03em` | `400 – 700` |
| Body | `15px – 18px` | `1.50 – 1.60` | `0` | `400 – 500` |
| Mono Micro-Label | `10px – 13px` | `1.0 – 1.2` | `+0.08em` to `+0.18em` | `500 – 600` (uppercase) |

- Always apply `padding-bottom: 0.2em; margin-bottom: -0.2em;` on `SplitText` overflow line masks so descenders (`g`, `y`, `p`, `j`) never clip.

## 3. Z-Index Ladder (Single Source of Truth)
| Layer | `z-index` | Contents |
|-------|-----------|----------|
| Background Media | `0` | Video, canvas shader, full-bleed photograph |
| Scrims & Lighting | `1 – 5` | Directional edge gradients, contrast scrims |
| Foreground Content | `10` | Headlines, cards, interactive stages |
| Floating Navigation | `20` (or `800` app-wide) | Pill navbar, telemetry badge |
| Drawers & Modals | `50` (or `900` app-wide) | Mobile nav drawer, recipe dialog, detail sheet |
| Archival Grain | `100` | `pointer-events: none` SVG `feTurbulence` grain (`0.04–0.12` opacity) |

## 4. Zero White-Flash & Fail-Safe Visibility
- First CSS rule in every standalone page: `html, body { background: var(--bg); color: var(--fg); }` matching the hero edge color.
- Never leave above-the-fold text permanently hidden at `opacity: 0` if JS fails: prefer `gsap.from(...)` or a 2-frame `.js` readiness guard.
- When capturing automated screenshots, check an **early-load frame** (`desktop-early`) alongside settled desktop and mobile (`390×844`) to catch FOUC, flash, and font-swap drift.

## 5. Anti-Slop Checklist
Reject before shipping:
- Generic purple/indigo gradient hero backdrops or floating blurred blobs as the primary visual
- Flat 50% black washes over photography/video (use directional edge scrims matched to copy zones)
- Placeholder boxes or lorem ipsum where real imagery / procedural shaders belong
- Default CSS `ease` or `linear` on UI interactions (use `cubic-bezier(0.16, 1, 0.3, 1)`, `expo.out`, or damped springs)
- Stacked transparent cards bleeding text from the card beneath (use opaque backgrounds + `::after` scrim)
- Custom cursors active on touch devices (`(hover: none)`)

## 6. 13-Block Numerical Spec Template
When producing a reusable build prompt for any AI coding agent, lock all 13 blocks with explicit numbers:
1. **Brief** (visitor, 3-word mood, 1 signature idea)
2. **Stack & files** (zero-cost libraries + pinned versions)
3. **Typography** (exact font URL, weights, `clamp()` scale, tracking)
4. **Color tokens** (1 bg, 1 fg, 1–2 muted greys, ≤ 1 accent)
5. **Global utilities** (reset, anti-flash rule, grain overlay, easing tokens)
6. **Assets** (aspect ratio, focal point, edge color, safe copy zone)
7. **Z-index ladder**
8. **Navigation** (desktop links + mobile burger/drawer breakpoint)
9. **Hero content table** (copy, role, size, spacing, entrance timing)
10. **Section rhythm** (light/dark polarity, sheet seams, curved radii)
11. **Motion table** (trigger, target, duration, easing, cost tier, reduced-motion fallback)
12. **Responsive** (`390×844` mobile overflow check, `100dvh`, touch fallbacks)
13. **Constraints & acceptance** (`"Do not add..."` guardrails placed last)
