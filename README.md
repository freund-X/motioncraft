# Motion Craft — Interactive Playground & Universal AI Skill Kit

A **100% free, open-source (MIT)** studio motion playground and universal AI coding skill kit for **Antigravity**, **Claude Code**, **OpenAI Codex CLI**, and **Grok Build** — built on zero-cost commercial engines (**GSAP 3.13+**, **Lenis**, **Smooothy**, raw **WebGL/Canvas**, and **Native CSS Scroll-Driven Animations**).

- **Live Playground (GitHub Pages):** https://freund-x.github.io/motioncraft/
- **Repository:** https://github.com/freund-X/motioncraft
- **Support the project on Ko-fi:** https://ko-fi.com/taroons

---

## Clean 4-Page Architecture (`v1.3.0`)
Motion Craft is organized into four focused, zero-build pages linked by a decluttered 3-link floating pill navbar and native CSS `@view-transition`:
1. **`index.html` — Overview & Universal Starter Vault:** Preloader curtain, Hero `SplitText`, Live 6-Pairing Typeface Switcher (persisted across all pages), Curated 3-Card Directory, velocity-accelerated marquee, and the `#install-kit` 4-agent installer footer.
2. **`components.html` — Clustered Motion Components Lab:** Sticky 4-cluster jump bar grouping:
   - **01 · Type & Timing:** Kinetic Typography + Live Ease & Spring Visualizer
   - **02 · Scroll & Sliders:** Smooothy Physics Slider + Scroll Choreography
   - **03 · Micro-UI:** Cursor Zones, Magnetic Pills, Flick-Card Stack, Flip Mini-Demo Vault, CSS Accordions
   - **04 · Shaders & 3D:** Atmospheric Shader Studio (6 presets, Lime + Teal default) + Infinite 2D Spatial Wall & CSS 3D Card Arc / Exploded Layers
3. **`themes.html` — Signature Style Themes:** Dedicated full-world showcase for **`SIDE A`** (smoked-walnut 3D `preserve-3d` Vinyl Pressing Vault, brushed brass ledge, amber VU meter, Web Audio lo-fi tone, SVG ink-bleed gatefold notes) and **`YŪGEN TEA`** (4-stage full-bleed *kyūsu* pour → macro underwater leaf bloom → SVG steep ring → shoji double-shutter tea atelier).
4. **`concepts.html` — Living Website Concepts (`3×3` Grid):** Dedicated dark gallery of 9 interactive editorial, spatial, typography, and configurator hero concepts with GSAP `Flip` filtering and 1-click **Universal AI Prompts**.

---

## Universal AI Skill Kit (`kit/`)

The [`kit/`](./kit) directory (also packaged as [`assets/downloads/motion-craft-kit.zip`](./assets/downloads/motion-craft-kit.zip)) bundles **12 modular `SKILL.md` skills** (including `scroll-frame-sequences`, `interactive-3d-and-physics`, `tactile-themes-and-masks`, and `design-blueprint-first/references/craft-standards.md`), `rules/AGENTS.md`, `CLAUDE.md`, `plugin.json`, `.claude-plugin/plugin.json`, and the `motion-director` agent.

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
