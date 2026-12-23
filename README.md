# Motion Craft — Interactive Playground & Universal AI Skill Kit

A **100% free, open-source (MIT)** studio motion playground and universal AI coding skill kit for **Antigravity**, **Claude Code**, **OpenAI Codex CLI**, and **Grok Build** — built on zero-cost commercial engines (**GSAP 3.13+**, **Lenis**, **Smooothy**, raw **WebGL/Canvas**, and **Native CSS Scroll-Driven Animations**).

- **Live Playground (GitHub Pages):** https://freund-x.github.io/motioncraft/
- **Repository:** https://github.com/freund-X/motioncraft
- **Support the project on Ko-fi:** https://ko-fi.com/taroons

---

## What's Inside the Interactive Playground
1. **Live Typeface Switcher** — 6 curated `$0` studio font pairings (Google Fonts + Fontshare) + dynamic Google Font loader with motion-safe `SplitText` re-split & `ScrollTrigger.refresh()`.
2. **01 · Kinetic Typography** — Choreographed scroll-triggered + click-to-play Block-Mask Sweep, Rolling `0–9` Vertical Odometer, and Character Scramble.
3. **02 · Ease & Spring Visualizer** — Precision oscilloscope with real spring physics (`k`, `c`, `m`), peak overshoot badges, synchronized live tracer, 3 preview modes (`Translate Rail` with linear reference ghost, `Card Pop`, `Scale & Spin`), context-aware Cubic Bezier controls, and `CSS linear()` / `GSAP` export.
4. **03 · Smooothy Physics Slider** — Zero-clone infinite loop, velocity-coupled photographic parallax (`±19%` clamped overscan), drag-vs-click link protection, and live telemetry HUD.
5. **04 · Scroll Choreography** — Scroll-linked word illumination + progress meter, opaque sticky stacked cards (scrim dimming, zero bleed-through), CSS Scroll-Driven center-expand reveal, and desktop pinned horizontal track.
6. **05 · Cursor Zones & Micro-Interactions** — `gsap.quickTo` `[data-cursor-zone]` bubbles (`0px` offset), magnetic rolling-pill buttons, velocity-aware `Draggable` flick-card stack, GSAP `Flip` interactive mini-demo vault, and zero-JS CSS grid-row accordions.
7. **06 · Atmospheric Shader & Canvas Studio** — 4 zero-dep Canvas 2D & raw WebGL/GLSL presets (**Dual-Tone Nebula**, **Fluid GLSL Aurora**, **Halftone Matrix**, **Specular Horizon**) with theme-scoped typography/accents, DPR caps, and `IntersectionObserver` offscreen auto-pause.
8. **07 · Living Website Concepts** — Real-imagery editorial, 3D architectural, hardware, lookbook, and optics concepts with 1-click **Universal AI Prompt** export.

---

## Universal AI Skill Kit (`kit/`)

The [`kit/`](./kit) directory (also packaged as [`assets/downloads/motion-craft-kit.zip`](./assets/downloads/motion-craft-kit.zip)) bundles **9 modular `SKILL.md` skills**, `rules/AGENTS.md`, `CLAUDE.md`, `plugin.json`, `.claude-plugin/plugin.json`, and the `motion-director` agent.

### Antigravity
```bash
git clone --depth 1 https://github.com/freund-X/motioncraft.git /tmp/mc
cp -r /tmp/mc/kit ~/.gemini/config/plugins/motion-craft
```

### Claude Code
```bash
git clone --depth 1 https://github.com/freund-X/motioncraft.git /tmp/mc
cp /tmp/mc/kit/CLAUDE.md ./CLAUDE.md
mkdir -p .claude && cp -r /tmp/mc/kit/skills /tmp/mc/kit/agents .claude/
```

### OpenAI Codex CLI & Grok Build
```bash
git clone --depth 1 https://github.com/freund-X/motioncraft.git /tmp/mc
cp /tmp/mc/kit/AGENTS.md ./AGENTS.md
mkdir -p .agents/skills && cp -r /tmp/mc/kit/skills/* .agents/skills/
```

---

## Run Locally (Zero Install Required)
- **Windows PowerShell:** `.\serve.ps1` → open `http://localhost:4173`
- **macOS / Linux:** `python3 -m http.server 4173` → open `http://localhost:4173`

## Support
If Motion Craft saves you time or helps you ship a standout site, consider leaving a ★ on GitHub or buying a coffee on [Ko-fi](https://ko-fi.com/taroons).

## License
MIT License — see [LICENSE](./LICENSE).
