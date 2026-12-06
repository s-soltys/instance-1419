# CLAUDE.md

This repo's agent harness is shared with other runtimes (Antigravity / agy reads `.agents/`). The operating map is `AGENTS.md`; read it first:

@AGENTS.md

Claude Code specifics:
- Skills: `.claude/skills` is a link to `.agents/skills`, so the same `SKILL.md` files load here.
- Hooks: `.claude/settings.json` runs the same `scripts/hooks/*.mjs` guards as `.agents/hooks.json` (session boot context, Electron/Capacitor deny, ask before `generate:voices` or full `verify`, Ink compile + prose lint when content is dirty at turn end). `scripts/hooks/hookIO.mjs` translates between the two hook formats.
- Personas in `.agents/personas/` are role briefs; when a skill says to run an independent critic, use a subagent that did not write the text.
- Cloud sessions: `npm run test:visual:smoke` and `lint-narrative` (needs LFS audio) can fail for environment reasons; CI's 9-Gate Verify is the reference.
