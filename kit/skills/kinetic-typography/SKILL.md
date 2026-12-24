---
name: kinetic-typography
description: >-
  Creates editorial kinetic typography effects: accessible GSAP 3.13+ SplitText
  overflow line/word/character mask reveals, Annnimate-style rectangular
  block-mask sweeps, rolling vertical 0-9 odometer counters, and Smooothy-style
  character-scramble transitions. Use when animating hero headlines, section
  titles, pricing numbers, stats, or dynamic slide metadata.
---

# Kinetic Typography & Masked Reveals

Typography carries 80% of the perceived polish on Awwwards sites. Favor crisp masked motion over generic opacity fades.

## 1. Overflow Line-Mask Reveal (`.text-line-mask` — Osmo Pattern)
- Use **GSAP 3.13+ `SplitText`** (free, rewritten, accessible) with `type: "lines"`, `mask: "lines"` (or wrap lines in `overflow: hidden` clips).
- **Prevent Descender Clipping (`g`, `y`, `p`, `j`, `q`):** Keep display `line-height >= 1.08` (up to `1.16` for wide faces like `Syne`/`Unbounded`), and give every line-mask wrapper `padding-bottom: 0.18em; margin-bottom: -0.18em; padding-top: 0.04em; margin-top: -0.04em;` so `overflow: hidden` never slices descenders while keeping visual line rhythm tight.
- Animate lines from `{ yPercent: 115 }` to `{ yPercent: 0 }` with `duration: 0.85`, `stagger: 0.08`, `ease: "power3.out"`.
- Always wait for `document.fonts.ready` before splitting so line breaks match the final webfont metrics, and pass `autoSplit: true` (GSAP 3.13+) so responsive resizes re-split cleanly.

## 2. Rectangular Block-Mask Sweep (Annnimate Pattern)
- Wrap each headline line in a `position: relative; display: inline-block; overflow: hidden` span containing:
  - the text node (initially `opacity: 0`), and
  - a crisp overlay bar (`.block-mask`, solid accent or high-contrast ink, `inset: 0`, `transform: scaleX(0)`).
- Timeline per line:
  1. `scaleX: 0 -> 1` (`transformOrigin: "left center"`, `duration: 0.35`, `ease: "power3.inOut"`),
  2. Set text `opacity: 1` at peak coverage,
  3. `scaleX: 1 -> 0` (`transformOrigin: "right center"`, `duration: 0.35`, `ease: "power3.out"`).

## 3. Rolling Vertical Odometer Counters (Pricing & Stats — Annnimate Pattern)
- Render each digit slot inside a `1em`-tall `overflow: hidden` mask containing a vertical strip of digits `0` through `9` (`line-height: 1`, `font-variant-numeric: tabular-nums`).
- When toggling billing cycles (e.g., Monthly <-> Yearly) or scrolling into view, tween each digit column's `yPercent` to `-digit * 10` (`duration: 0.6`, `ease: "expo.out"`, slight `stagger: 0.04`).
- Keep a visually hidden `aria-live="polite"` span with the actual numeric string for screen readers.

## 4. Character Scramble Metadata (Smooothy Pattern)
- Ideal for active slide titles, telemetry readouts, or hoverable navigation codes.
- Progressively lock characters left-to-right over `300ms–500ms` while cycling unresolved slots through a restrained glyph set (`"ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"`), preserving string length to avoid horizontal layout jitter (`font-variant-numeric: tabular-nums` or monospace).

## 5. Blur-to-Crisp Streaming Text Reveal (AI / Editorial Pattern)
- Wrap each word in an inline-block span initialized at `opacity: 0; filter: blur(10px); transform: translateY(6px);` and stagger cleanly to `opacity: 1; filter: blur(0px); transform: translateY(0px);` (`duration: 0.48`, `stagger: 0.045`, `ease: "power2.out"`).
- Clear `filter` after completion so settled text stays GPU-crisp; under `prefers-reduced-motion: reduce`, render all words immediately at `opacity: 1; filter: none;`.

## Code & Font References
- See [text-reveals-and-odometer.js](./examples/text-reveals-and-odometer.js) for ready-to-adapt implementations of all four patterns with `prefers-reduced-motion` fallbacks.
- See [typography-pairings.md](./references/typography-pairings.md) for 6 curated \$0 Awwwards-caliber font pairings (Google Fonts + Fontshare) and motion-safe runtime font-swap rules.

## Verification Checklist
- Wait for `document.fonts.ready` before running `SplitText`.
- Numeric counters use `font-variant-numeric: tabular-nums` so columns never jitter horizontally.
- Screen readers read the whole headline/number cleanly (not letter-by-letter).
