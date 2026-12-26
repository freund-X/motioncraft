# VALOIS CALIBER — 13-Block Studio Specification & Universal AI Prompt

Use this prompt in **Antigravity**, **Claude Code**, **OpenAI Codex CLI**, or **Grok Build** to recreate or remix this 5-act light-first Geneva horology monograph.

## Full Recreation Prompt (13-Block Numerical Spec)

### 1. Brief
Build a 5-act **Light-First Swiss Horology Monograph** titled **"VALOIS CALIBER"**. Mood: *quiet, calligraphic, precision-machined*. Signature idea: sunlit full-bleed titanium movement hero with real-time `1.75×` sapphire watchmaker's loupe → curved dark vault with scroll-scrubbed 5-layer coaxial exploded caliber → return to alabaster Geneva finishing monograph with live Canvas 2D escapement blueprint and Witschi chronoscope tape.

### 2. Stack & Zero-Build Files
- Native ES Modules import map: `gsap@3.13.0`, `gsap/ScrollTrigger`, `gsap/SplitText`, `lenis@1.3.1`.
- Pure CSS `clip-path: circle()` optical loupe + CSS 3D coaxial stack + two bespoke Canvas 2D horology plates. Zero paid plugins, zero build step.

### 3. Typography (`clamp()` Scale)
- Google Fonts: `Cormorant Garamond` (`400;500;600`, `italic`) + `DM Sans` (`400;500`) + `IBM Plex Mono` (`400;500`).
- Hero `h1`: `clamp(3.15rem, 7vw, 7rem)`, `line-height: 0.93`, tracking `-0.025em`.
- Section `h2`: `clamp(2.55rem, 5vw, 4.9rem)`, `line-height: 0.96`.
- Body: `16px`, `line-height: 1.55`. Mono labels: `9.5px–11px`, uppercase, tracking `+0.14em`.

### 4. Color Tokens
- Light Atelier World: `--bg-light: #f3f0ea`, `--paper-light: #ebe6dc`, `--fg-light: #161513`, `--muted-light: #6a655d`, `--line-light: rgba(22,21,19,0.14)`.
- Dark Vault World: `--bg-dark: #11100e`, `--fg-dark: #f2ede4`, `--muted-dark: rgba(242,237,228,0.56)`, `--line-dark: rgba(242,237,228,0.14)`.
- Signature Accents: Geneva Vermilion `--vermilion: #d94e28`, Brushed Gilt `--gilt: #b9935b`.

### 5. Global Utilities
- First CSS rule: `html, body { background: #f3f0ea; color: #161513; }`.
- Archival multiply grain (`opacity: 0.036`, `z-index: 100`), descender-safe `SplitText` line masks (`padding-bottom: 0.2em; margin-bottom: -0.2em`).

### 6. Asset
- `assets/images/tpl-valois-caliber.jpg` (`16:9`) — macro brushed titanium skeleton watch movement with ruby jewel bearings, gilt gears, and vermilion seconds hand.

### 7. Z-Index Ladder
- `0`: Hero movement base, `1`: Optical loupe zoom layer, `2`: Directional alabaster scrim, `3`: Loupe ring, `8`: Corner crosshairs, `10`: Content, `79`: Drawer, `80`: Polarity-aware masthead, `100`: Paper grain, `120`: Custom cursor, `200`: Preloader.

### 8. Navigation
- Light-first 3-column masthead (`VALOIS CALIBER · 4 HZ · 28,800` | `Caliber`, `Escapement`, `Atelier`, `Dossier` | magnetic `Allocation` pill). Auto-flips to dark vault ink via `[data-nav-theme="light|dark"]`.

### 9. Hero Content Table (`100svh`)
- Eyebrow: `Hand-Regulated Titanium Architecture`
- H1: `Engineered to *four tenths* of a second.` (*four tenths* italic vermilion)
- Bottom rail (`padding-bottom: clamp(76px, 9.8vh, 94px)`): 2-line deck + `SCROLL TO EXPLODE CALIBER ↓` + `Inspect Escapement` pill clear of floating bar.

### 10. 5-Act Section Rhythm
1. **Act 0:** ISO 3159 calibration preloader (`+3.2 s/d → +0.4 s/d`, `0.85s` + `2.1s` fail-safe).
2. **Act 1:** Sunlit full-bleed movement hero with `1.75×` cursor-tracked sapphire loupe.
3. **Act 2:** Curved `#11100e` obsidian vault with pinned (`+=1400px`) 5-layer coaxial exploded caliber + word-illuminated serif manifesto + 4-stat telemetry rail.
4. **Act 3:** Curved `#f3f0ea` return with 3 hairline metrics + locked-baseline Canvas 2D **Live 4 Hz Escapement Blueprint** & **Witschi Chronoscope Timing Tape**.
5. **Act 4:** Technical dossier tabs with sliding vermilion `gsap.quickTo` underline + ISO 3159 six-position rate bars.
6. **Act 5:** Monumental obsidian closing vault with `VALOIS CALIBER` wordmark (`clamp(2.35rem, 9.6vw, 9.4rem)`).

### 11. Motion Table
| Effect | Trigger | Timing | Cost | Reduced-Motion |
|---|---|---|---|---|
| ISO Preloader | Load | `0.78s` `expo.inOut` | `medium` | Hidden immediately |
| Optical Loupe `1.75×` | Pointer | `gsap.quickTo` `0.18s` | `light` | Click-toggle static |
| 5-Layer Coaxial Explode | ScrollTrigger pin | `scrub: 0.7` | `medium` | Static `62%` |
| Live Escapement & Tape | IntersectionObserver | `60fps` Canvas 2D | `medium` | Static draw |

### 12. Responsive (`390×844`)
- Unpinned vertical stack at `<= 820px`, burger menu drawer, touch-friendly loupe toggle, `0` horizontal overflow.

### 13. Ban List
- Do NOT add boxed hero image frames, raw `<input type="range">` sliders, generic SaaS grids, or third-party award trademarks.

## Shorter Remix Prompt
Adapt **VALOIS CALIBER** for a **cinema prime lens**, **turntable tonearm**, or **surgical micro-instrument**: keep the light-first alabaster ↔ obsidian rhythm, `1.75×` optical loupe hero, scroll-scrubbed coaxial disassembly, and twin live technical canvas plates.
