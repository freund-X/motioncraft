# Motion Craft v2.0 — Repository Guide for AI Agents

- **Live Templates Gallery:** https://freund-x.github.io/motioncraft/
- **Repository:** https://github.com/freund-X/motioncraft
- **License:** MIT (`$0` commercial stack — GSAP 3.13+, Lenis, Smooothy, WebGL2/GLSL, Canvas 2D, Web Audio API, native CSS)
- **Machine-Readable Index:** `llms.txt`, `llms-full.txt`, `catalog.json`

## Key Directories
- `templates/<slug>/` — 8 standalone full-bleed animated templates (`helix-fold`, `lattice-ops`, `valois-caliber`, `chladni`, `solaris-atelier`, `kineta-foundry`, `side-a`, `yugen-tea`). Each folder contains `index.html`, `PROMPT.md`, and `preview.jpg`.
- `templates/_shared/` — Shared floating pill chrome (`template-bar.css`, `template-bar.js`) for prompt copying and gallery navigation.
- `kit/` — Universal 12-skill AI coding kit (`plugin.json`, `.claude-plugin/plugin.json`, `AGENTS.md`, `CLAUDE.md`, `rules/AGENTS.md`, `agents/motion-director.md`, `skills/*`). Packaged as `assets/downloads/motion-craft-kit.zip`.
- `index.html` — Templates-first v2.0 gallery landing, Font Studio, FAQ, and 4-agent installer.
- `components.html` — Clustered motion component labs (4 clusters).
- `concepts.html` — Dark 3×3 Living Website Concepts gallery.
- `themes.html` — Embedded archive of `SIDE A` and `YŪGEN TEA`.

## Guardrails
- Never use paid animation plugins or proprietary template vaults.
- Animate GPU-friendly properties only (`transform`, `opacity`, `clip-path`, `font-variation-settings`).
- Cap DPR at `<= 2`, pause offscreen loops with `IntersectionObserver`, and respect `prefers-reduced-motion: reduce`.
- Always list supported AI tools as **Antigravity**, **Claude Code**, **OpenAI Codex CLI**, and **Grok Build**.
