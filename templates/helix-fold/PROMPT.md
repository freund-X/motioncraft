# HELIX FOLD — 13-Block Studio Specification & Universal AI Prompt

Use this prompt in **Antigravity**, **Claude Code**, **OpenAI Codex CLI**, or **Grok Build** to recreate or remix this 5-act scientific flagship.

## Full Recreation Prompt (13-Block Numerical Spec)

### 1. Brief
Build a 5-act **AI Drug Discovery & Structural Biology** editorial flagship titled **"HELIX FOLD"**. Mood: *quiet, monolithic, optical*. Signature idea: full-bleed WebGL2 optical glass hero → scroll-scrubbed Three.js PBR molecular diffusion fold (`t = 1000 → 0`) → curved polarity shift into a sunlit Zurich porcelain lab monograph.

### 2. Stack & Zero-Build Files
- Native ES Modules import map: `gsap@3.13.0`, `gsap/ScrollTrigger`, `gsap/SplitText`, `lenis@1.3.1`, `three@0.170.0`.
- Raw WebGL2/GLSL hero shader, Canvas 2D cryo-EM density map, inline SVG sigmoidal assay curve. Zero paid plugins, zero build step.

### 3. Typography (`clamp()` Scale)
- Google Fonts: `Instrument Serif` (`400`, `italic`) + `Plus Jakarta Sans` (`400;500;600`) + `IBM Plex Mono` (`400;500`).
- Hero `h1`: `clamp(3.15rem, 7.2vw, 7.15rem)`, `line-height: 0.96`, tracking `-0.025em`.
- Section `h2`: `clamp(2.55rem, 5vw, 4.9rem)`, `line-height: 0.98`, tracking `-0.025em`.
- Manifesto: `clamp(1.95rem, 3.25vw, 3.05rem)`, `line-height: 1.08`.
- Body: `16px`, `line-height: 1.55`. Mono labels: `10px–11px`, uppercase, tracking `+0.14em`.
- Descender-safe `SplitText` line masks: `padding-bottom: 0.2em; margin-bottom: -0.2em;`.

### 4. Color Tokens (60/30/10 Editorial Restraint)
- Dark Cryo-EM World: `--bg-dark: #06090d`, `--fg-dark: #f2f1ec`, `--muted-dark: rgba(242,241,236,0.58)`, `--line-dark: rgba(242,241,236,0.13)`.
- Light Porcelain Monograph: `--bg-light: #f2f0eb`, `--fg-light: #101418`, `--muted-light: #5c6268`, `--line-light: rgba(16,20,24,0.14)`.
- Restrained Accents: `--teal: #3ad6c6` (dark micro dots/indicators), `--teal-ink: #0f7b72` (light), `--amber: #e28a47` (active highlights/IC50).

### 5. Global Utilities
- First CSS rule: `html, body { background: #06090d; color: #f2f1ec; }` (zero white flash).
- Archival SVG noise film grain (`opacity: 0.042`, `mix-blend-mode: overlay`, `pointer-events: none`, `z-index: 100`).
- Easing: `--ease-editorial: cubic-bezier(0.16, 1, 0.3, 1)`.

### 6. Bespoke Assets
- `assets/images/hf-02-diffusion-chamber.jpg` (`16:9`) — frosted quartz & radial-brushed titanium spheres in dark cryo-mist fading into `#06090D` obsidian (left third reserved for copy).
- `assets/images/hf-04-cryo-microscope.jpg` (`16:9`) — monolithic stainless & obsidian cryo-EM column in sunlit Zurich concrete-and-porcelain lab.

### 7. Z-Index Ladder
- `0`: Hero media / WebGL2 shader, `1`: Three.js stage, `2`: Directional edge scrims, `8`: Corner crosshairs, `10`: Foreground content, `79`: Mobile drawer, `80`: Polarity-aware masthead, `100`: Film grain, `120`: Custom cursor, `200`: Preloader curtain.

### 8. Navigation
- Floating 3-column masthead (`HELIX FOLD · 1.42 Å` | `Structure`, `Diffusion`, `Wet-Lab`, `Pipeline` | magnetic rolling `Request Dossier` pill). Switches polarity via `[data-nav-theme="dark|light"]`; collapses to burger + full-screen drawer at `<= 820px`.

### 9. Hero Content Table (`100svh`)
- Eyebrow: `Equivariant Generative Discovery`
- H1: `Folding tomorrow’s medicine at *atomic* resolution.`
- Bottom rail: concise 2-line deck + `SCROLL TO DENOISE ↓` + `Enter Diffusion Lab` solid rolling pill.

### 10. 5-Act Section Rhythm
1. **Act 0:** Diegetic cryo-EM preloader (`4.80 Å → 1.42 Å`, `0.85s` + `2.1s` fail-safe) lifting via `clip-path: inset(0 0 100% 0)`.
2. **Act 1:** Full-bleed WebGL2 optical refraction hero over `hf-02-diffusion-chamber.jpg`.
3. **Act 2:** Desktop-pinned (`+=1400px`) Three.js PBR 3D molecular folding stage (`t = 1000 → 0`), word-by-word serif illumination, and hairline target switcher (`KRAS G12C`, `EGFR T790M`, `GLP-1R`, `TAU FIBRIL`).
4. **Act 3:** Curved `#f2f0eb` porcelain cut-in (`border-radius: 36px 36px 0 0; margin-top: -36px`), 3 Swiss metric columns, Zurich cryo-EM plate + animated 2Fo−Fc Fourier contour Canvas plate.
5. **Act 4:** Swiss candidate ledger (`HF-104..HF-412`) with `gsap.quickTo` vertical teal bar + animated SVG IC50 assay curve + GPU `scaleX` ADMET bars.
6. **Act 5:** Curved obsidian return curtain with oversized edge-to-edge `HELIX FOLD` wordmark.

### 11. Motion Table & Cost Tiers
| Effect | Trigger | Duration / Scrub | Cost | Reduced-Motion |
|---|---|---|---|---|
| Cryo-EM Preloader Lift | Load | `0.8s` `expo.inOut` | `medium` | Hidden immediately |
| Hero WebGL2 Refraction | Pointer + RAF | damped `exp(-5dt)` | `heavy` | Static `<img>` |
| Three.js Molecular Fold | ScrollTrigger pin | `scrub: 0.7` | `heavy` | Locked converged pose |
| Aperture Reveals | ScrollTrigger | `scrub: 0.8` | `medium` | Static `inset(0)` |
| SVG Assay Curve Draw | Row click | `0.72s` `power3.out` | `light` | Instant draw |

### 12. Responsive (`390×844`)
- Stacked single-column flow at `<= 960px`, unpinned Three.js stage (`height: 320px`) at `<= 820px`, `0` horizontal overflow verified, custom cursor disabled on `(hover: none)` / `(pointer: coarse)`.

### 13. Ban List
- Do NOT add 2-column rounded widget boxes, neon gradient text, raw `<input type="range">` sliders, debug `"DRAG TO ORBIT"` badges, or any third-party award trademarks.

## Shorter Remix Prompt
Adapt **HELIX FOLD** for a **quantum materials lab** or **photonic chip foundry**: keep the 5-act dark-to-porcelain polarity rhythm, WebGL2 optical refraction hero, scroll-scrubbed Three.js PBR lattice, cryo-contour Canvas plate, and Swiss hairline candidate ledger.
