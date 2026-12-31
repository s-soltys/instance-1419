# AGENTS.md — Operating Map for *Instance-1419*

Read this first every session. Keep this file `<80` lines; deeper specs live in `docs/`.

## 1. Mission & Stack
* **Game:** *Instance-1419* — a **2-hour**, single-arc narrative & astronomy indie game (pure HTML through Phase 5; Steam Electron + Mobile Capacitor packaging in Phase 6).
* **Stack:** `Vite` + strict `TypeScript` + `Three.js` (GLSL) + `inkjs` (Hybrid Storylet JSON + `.ink`) + CSS UI + Web Audio.
* **Workflow:** Creative Director steers taste, pacing, and editorial sign-off; agents execute code, shaders, scripts, asset pipelines, and verification.

## 2. System of Record (Single Source of Truth — Load On Demand)
* [`docs/CANON.md`](docs/CANON.md) — Locked lore, physics, persona-pool & scan rules, and **Do Not Violate** boundaries.
* [`docs/BEAT_SHEET.md`](docs/BEAT_SHEET.md) — 2-hour pacing spine (Prologue + 6 Shifts + 3 Endings + Dream Persona pool).
* [`docs/STYLE_GUIDE.md`](docs/STYLE_GUIDE.md) — How lines are written: show don't state, one image per run, uneven register, choice style. Read before any player-facing text.
* [`docs/EXPOSITION_LEDGER.md`](docs/EXPOSITION_LEDGER.md) — Which fact may reach the player when, how often, and the motif budget.
* [`docs/VOICE_GUIDE.md`](docs/VOICE_GUIDE.md) — Voice cards (no sample lines), choice-tag contract, low-jargon rules, & VoxCPM2-8bit TTS pipeline.
* [`docs/ART_DIRECTION.md`](docs/ART_DIRECTION.md) — 3D/2D lookdev, Zeiss-glass optics, Layout A dialogue & choice-plate UI rules.
* [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — Engine vs. Content isolation, 3-Axis contract, `VoiceEngine`, & `?dev=1` spec.
* [`docs/HARNESS.md`](docs/HARNESS.md) — Taste Compass, 1-by-1 calibration, Harness 4.0 factory (`shift_factory.py`), hooks, & SSOT map.
* [`docs/ROADMAP.md`](docs/ROADMAP.md) & [`docs/ORIGINAL_CONCEPT.md`](docs/ORIGINAL_CONCEPT.md) — Stage gates & unmodified original concept.

## 3. Agent Personas & Modular Skills
* **Personas (`.agents/personas/`):** `showrunner`, `narrative-director`, `ink-dialogue-writer`, `visual-shader-director`, `game-systems-engineer`, `consistency-auditor`.
* **Skills (`.agents/skills/<name>/SKILL.md`):** `plot-architect`, `ink-dialogue-writer`, `prose-critic`, `voice-critic`, `visual-shader-studio`, `astro-asset-curator`, `audio-atmosphere-designer`, `engine-builder`, `consistency-auditor`, `playtest-verifier`, `ai-playtest` (Haiku-pinned headless Claude Code playthrough + `?dev=1` `window.__i1419` console; verify its claims before acting), `flow-author` (shift beats & set pieces as data), `architecture-guardian` (layer map, boundaries, 500-line ratchet).
* **Creator vs. Critic Rule:** Authors never self-approve. Run `npm run lint:prose` and an independent `prose-critic` (a Claude agent that didn't write the text) on every `.ink`/`ui_copy.json`/`codex.json` edit, run `voice-critic` + `npm run audit:voices:strict` after every `npm run generate:voices` pass, and run `consistency-auditor` + `playtest-verifier` before marking any feature `"passing"`.

## 4. Director Interaction & Audio Handoff Defaults
1. **1-by-1 Director Steering:** Use `ask_question` **one question at a time** at Creative Director abstraction (no multi-question walls). Confirm suspicious STT homophones whenever canon/scope-critical.
2. **1-Shift-at-a-Time Factory Cadence:** `Draft -> Critics (prose-critic + consistency-auditor) -> Verify -> HTML Review Pack -> Confirm VO -> Multi-Take VO + voice-critic -> Live Playtest -> Next Shift`.
3. **HTML Review Pack Before VO:** Export and present the 1-file HTML Shift Review Pack (`npm run export:review` -> `artifacts/shift_review.html`) first, and **ALWAYS ask the Director to confirm before running `npm run generate:voices`**.

## 5. Non-Negotiable Boundaries
1. **No Loved-One Names & Humane Address:** Personal names stay redacted (`[RELATION:*]`). Never address the protagonist as `"Instance-1419"` or `"1419"` in spoken dialogue.
2. **Stay Ambiguous Where Locked:** Never explain *why* the biological original volunteered/was selected, or *how* Sol–Centauri humanity evolved over 41,802 years.
3. **Permanent Pruning Ceiling:** Every prune (`90 → 72 → 54 → 36 → 18%`) permanently lowers `Max_H` for the entire run; warmth never climbs back.
4. **IP & Commercial License Hygiene:** 100% original prose/characters/lore (zero overlap with *Lena* or `CC BY-SA` sources). Every file under `assets/` MUST be logged in `assets/MANIFEST.json`.
5. **Engine vs. Content Isolation & Pure HTML:** Zero hardcoded prose/balance in `src/engine/`; keep saves/platform calls in `src/platform/PlatformAdapter.ts`; no Electron/Capacitor until Phase 6.
6. **Taste & Cohesion (SSOT):** Honor `docs/STYLE_GUIDE.md`, `docs/EXPOSITION_LEDGER.md`, `docs/HARNESS.md`, `docs/VOICE_GUIDE.md` (plain speech, `1–3`-line bursts, `<=5` choices, `◇` Q&A hubs), `docs/ART_DIRECTION.md` (Zeiss-glass, Layout A, zero Warm/Cold dots), and Shift Cohesion (`docs/HARNESS.md` §1.6: 3 required Shift 1 / 2 required Shifts 2–6 + `1–2` optional).
7. **Canon Is Not Script:** `CANON.md`, `BEAT_SHEET.md` and `CHARACTER_BIBLE.md` are background truth. Never paraphrase them into lines; after the Overseer briefing, facts are shown, not restated.
8. **Code Layout:** story progression is data in `src/engine/flow/` (`mainFlow.ts` + `FlowDirector`); screens are scenes in `src/ui/scenes/<scene>/` that report flow events; `src/ui/shell/` (incl. `AppShell.ts`) only composes and routes; reusable UI pieces live in `src/ui/kit/`; unified dev mode (`?dev=1`, incl. lazy Scene Tuner `Shift+T`) lives in `src/dev/` + `src/studio/live/` (zero standalone studios; rejected options pruned same commit, enforced by `scripts/check-hygiene.mjs`). Files stay ≤500 lines (ratchet: `scripts/max-lines-baseline.json`). See `docs/ARCHITECTURE.md` §1.

## 6. Session Protocol & CLI Commands
* **Protocol:** Read `PROGRESS.md`, `features.json`, and `git log -n 5`; pick **one** pending item; verify with `npm run verify:fast` (+ targeted `--smoke`/`--flows=` for UI/shader changes); update `features.json` + `PROGRESS.md` in the same atomic commit.
* **Git LFS:** audio/images (`*.mp3|wav|webp|bin|...`) live in LFS — run `git lfs install` once per machine; `verify` fails on unfetched pointers.
* `npm run dev` — Local Vite dev server (unified `?dev=1` QA Harness + Scene Tuner `Shift+T`).
* `npm run build` — Static pure-HTML playtest bundle (`dist/`, keeps `?dev=1`). `npm run build:release` strips it into `dist-release/`.
* `npm run export:review` — Export `artifacts/playscript.md` + 1-file HTML `artifacts/shift_review.html` (with anchor players & Voice QA badges).
* `npm run lint:prose` — Style & exposition lint (`docs/STYLE_GUIDE.md`, limits in `src/content/narrative_rules.json`); hard rules fail, style rules warn.
* `npm run audit:voices` / `npm run audit:voices:strict` — Deterministic audio consistency, anchor lock, loudness & prosody QA check.
* `npm run lint` / `npm run typecheck` / `npm run verify:release` — ESLint layer + size rules, `tsc` for src and tests, release-bundle check (no dev tools shipped).
* `npm run verify:fast` / `npm run verify:smoke` / `npm run verify` — Fast Gates 1–8 (~5s), + smoke Playwright, or full 9-gate CI matrix.
