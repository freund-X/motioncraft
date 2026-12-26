# CHLADNI — 13-Block Studio Specification & Universal AI Prompt

Use this prompt in **Antigravity**, **Claude Code**, **OpenAI Codex CLI**, or **Grok Build** to recreate or remix this 5-act sound-art & spatial acoustics monograph.

## Full Recreation Prompt (13-Block Numerical Spec)

### 1. Brief
Build a 5-act **Spatial Acoustics & Resonance Monograph** titled **"CHLADNI"**. Mood: *tactile, Scandinavian, scientific-editorial* (Bang & Olufsen acoustic craft × Copenhagen sound-art monograph). Signature idea: full-bleed WebGL2 standing-wave brass resonator hero → pinned Canvas 2D quartz-sand eigenmode physics lab → curved shift into a sunlit pale-birch listening room spread with live polar directivity plot.

### 2. Stack & Zero-Build Files
- Native ES Modules import map: `gsap@3.13.0`, `gsap/ScrollTrigger`, `gsap/SplitText`, `lenis@1.3.1`.
- Raw **WebGL2/GLSL** Chladni nodal-line fragment shader (with graceful Canvas 2D fallback), **Canvas 2D** 1,400-grain quartz-brass physics simulator, **Canvas 2D** polar directivity plot, and **Web Audio API** dual-oscillator harmonic synthesizer (`sine` + subtle `triangle` fifth). Zero paid plugins, zero build step.

### 3. Typography (`clamp()` Scale)
- Google Fonts: `Fraunces` (`opsz,wght 400;500`, italic `400;500`) + `DM Sans` (`400;500;600`) + `IBM Plex Mono` (`400;500`).
- Hero `h1`: `clamp(2.85rem, 6.2vw, 5.9rem)`, `line-height: 0.98`, tracking `-0.03em`.
- Section `h2`: `clamp(2.15rem, 4.4vw, 4.15rem)`, `line-height: 1.03`, tracking `-0.028em`.
- Body: `16px`, `line-height: 1.55`. Mono telemetry: `10px–11px`, uppercase, tracking `+0.13em`.
- Descender-safe `SplitText` line masks: `padding-bottom: 0.2em; margin-bottom: -0.2em;`.

### 4. Color Tokens (60/30/10 Restraint)
- Anechoic Carbon World: `--bg-dark: #070709`, `--fg-dark: #f2ede2`, `--muted-dark: rgba(242,237,226,0.58)`, `--line-dark: rgba(242,237,226,0.12)`.
- Birch-Plaster World: `--bg-light: #efeae0`, `--bg-light-plate: #e5dfd3`, `--fg-light: #151412`, `--muted-light: #5c574e`, `--line-light: rgba(21,20,18,0.14)`.
- Harmonic Accents: `--brass: #eaa638` (dark polarity), `--ochre: #b36f12` (light polarity).

### 5. Global Utilities
- First CSS rule: `html, body { background: #070709; color: #f2ede2; }` (zero white flash).
- Archival SVG noise film grain (`opacity: 0.038`, `mix-blend-mode: overlay`, `z-index: 100`).
- Easing: `--ease-editorial: cubic-bezier(0.16, 1, 0.3, 1)`.

### 6. Bespoke Assets
- `assets/images/ch-01-anechoic-hall.jpg` (`16:9`) — symmetrical medium-format photograph of an empty Scandinavian acoustic listening room lined with vertical pale birch diffuser slats, honed lime-plaster rear wall (`#EFEAE0`), pale terrazzo floor, and overhead north skylight.

### 7. Z-Index Ladder
- `0`: Hero WebGL2 canvas, `2`: Directional scrims, `8`: Corner crosshairs, `10`: Hero content, `12`: Light birch-plaster acts, `14`: Dark closing curtain, `79`: Mobile drawer, `80`: Polarity-aware masthead, `100`: Film grain, `120`: Custom cursor, `200`: Preloader.

### 8. Navigation
- Floating 3-column masthead (`CHLADNI` + harmonic dot | `Resonance`, `Eigenmodes`, `Listening Room`, `Specs` | user-gesture `Tone: OFF / ON` Web Audio toggle). Auto-flips via `[data-nav-theme="dark|light"]`; collapses to burger + drawer at `<= 820px`.

### 9. Hero Content Table (`100svh`)
- Eyebrow: `Eigenfunction Acoustic Monograph · 04`
- H1: `Standing waves carved in _brass_ and silence.` (*brass* italic phosphor brass `#eaa638`).
- Bottom rail (`padding-bottom: clamp(78px, 10vh, 96px)`): quick-switch harmonic pills (`256 Hz`, `432 Hz`, `618 Hz`, `880 Hz`) + live `MODE (3, 7) · 432 HZ` + `WEBGL2` badge + `SCROLL TO TUNE ↓` clear of bottom-right template bar.

### 10. 5-Act Section Rhythm
1. **Act 0:** Acoustic sweep preloader (`080 HZ → 432 HZ · MODE 3, 7`, `0.82s` + `2.1s` fail-safe) lifting via `clip-path: inset(0 0 100% 0)`.
2. **Act 1:** Full-bleed WebGL2 Chladni standing-wave circular resonator plate offset right (`cos(nπx)cos(mπy) − cos(mπx)cos(nπy)`), pointer acoustic ripple perturbation damped with `1 - exp(-4.8*dt)`.
3. **Act 2:** Desktop-pinned eigenmode lab (`+=760px`) pairing word-by-word `Fraunces` illumination, 4 hairline chamber rows (`Sub-Bass Well 256 Hz (2,5)`, `Brass Plate 432 Hz (3,7)`, `QRD Diffuser 618 Hz (5,8)`, `Ribbon Array 880 Hz (4,9)`), and `Scatter Sand` pill with a live 1,400-grain Canvas 2D quartz-brass sand simulator and 4-stat hairline rail. No `<input type="range">` sliders.
4. **Act 3:** Curved `#efeae0` birch-plaster shift (`border-radius: 36px 36px 0 0; margin-top: -36px`), 3 Swiss metrics (`0.08 s`, `±0.5 dB`, `18–42 kHz`), and locked-baseline two-plate spread (`align-items: stretch`): Plate 01 (`ch-01-anechoic-hall.jpg` with `clip-path` aperture + parallax) + Plate 02 (live Canvas 2D Polar Directivity plot synced to active mode).
5. **Act 4:** 4 hairline chamber specification columns with pointer-tracked burnished-ochre `gsap.quickTo` top phase bar + Sabine absorption ledger (`125 Hz..16 kHz`) with GPU `scaleX` bars.
6. **Act 5:** Curved dark return curtain, magnetic rolling pill (`Get This Blueprint ($0) →`), oversized `CHLADNI` wordmark (`clamp(3.3rem, 15.2vw, 14.2rem)`).

### 11. Motion Table & Cost Tiers
| Effect | Trigger | Timing | Cost | Reduced-Motion |
|---|---|---|---|---|
| Acoustic Sweep Preloader | Load | `0.78s` `expo.inOut` | `medium` | Hidden immediately |
| Hero WebGL2 Standing Wave | Pointer + RAF | damped `exp(-4.8dt)` | `heavy` | Static shader/2D frame |
| Quartz-Sand Physics (1,400) | IntersectionObserver | `60fps` Canvas 2D | `medium` | Single static draw |
| Aperture Photo Reveal | ScrollTrigger | `scrub: 0.7` | `medium` | Static `inset(0)` |
| Polar Directivity Plot | IntersectionObserver | `60fps` Canvas 2D | `light` | Single static draw |
| Absorption `scaleX` Bars | ScrollTrigger once | `0.9s` `expo.out` | `light` | Instant full width |

### 12. Responsive (`390×844`)
- Single-column stack below `1024px`, mobile burger + drawer at `<= 820px`, `0` horizontal overflow verified, custom cursor disabled on touch/coarse pointers, unpinned vertical Act 2 on mobile.

### 13. Ban List
- Do NOT add raw `<input type="range">` sliders, boxed glowing shader cards, neon gradients, or third-party award trademarks.

## Shorter Remix Prompt
Adapt **CHLADNI** for a **synthesizer instrument**, **architectural acoustics consultancy**, or **quantum wave-function viewer**: keep the anechoic-carbon ↔ birch-plaster polarity shift, right-offset WebGL2 standing-wave plate, 1,400-grain quartz sand physics, and locked-baseline listening-room/polar-plot spread.
