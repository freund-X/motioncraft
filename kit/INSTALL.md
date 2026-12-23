# Motion Craft Kit — Universal AI Agent Setup ($0 · MIT)

- **Repository:** https://github.com/freund-X/motioncraft
- **Live Playground:** https://freund-x.github.io/motioncraft/
- **Support on Ko-fi:** https://ko-fi.com/taroons

Works with **Antigravity**, **Claude Code**, **OpenAI Codex CLI**, and **Grok Build**.

## 1. Antigravity
Copy this `kit/` folder into `~/.gemini/config/plugins/motion-craft/` (macOS/Linux) or `%USERPROFILE%\.gemini\config\plugins\motion-craft\` (Windows). All 9 skills, guardrails, and the `motion-director` agent load automatically.

## 2. Claude Code
Copy `CLAUDE.md` to your project root and copy `skills/` + `agents/` into `./.claude/` (or `~/.claude/`), or point Claude Code's plugin loader at `.claude-plugin/plugin.json`.

## 3. OpenAI Codex CLI & Grok Build
Copy `AGENTS.md` to your project root and copy `skills/*` into `.agents/skills/` (project) or `~/.codex/skills/` (global).
