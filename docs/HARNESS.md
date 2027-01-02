# AI Harness, Agent Personas & Skills Architecture: *Instance-1419*

This blueprint defines the **AI-driven indie game harness** for vibe-coding *Instance-1419* (pure HTML/TypeScript/Three.js + Ink + shaders, Steam-first packaging at the end).

Locked Creative Director rulings governing this harness:
* **Coordinated Overseer Network & 10-ly Spherical Probe Net:** Dozens of sibling probes ring Sol–Centauri at 10 light-years; Overseers sync local neighbor wake-ups (with `1420` as nearest—and quietly most talkative, never revealed at wakeup—neighbor, plus mid-game desynchronization tension and off-phase Secondary Sibling `1418` elsewhere on the net).
* **Shift Scan Budget:** **3 required scans in Shift 1 calibration (`CON-02` → `PRM-09` → `LNS-04`) and 2 required optical scans in Shifts 2–6 + 1–2 optional push-your-luck deeper scans per shift** across the 20-instrument sky in `src/content/shifts.json`.
* **Dream Personas:** **1 Prologue Anchor + 8 Dream Personas** in the pool, surfacing **4 per playthrough (`2 Shift-1 Fixed Anchors [spouse + younger_self] + 1 Shift-2 Fixed Anchor [parent] + 1 rotating`)**; under One-Way Memory Defense from `90%`, every downward prune sacrifices a specific cached persona and permanently drops `Max_H` (`90 → 72 → 54 → 36 → 18%`), with Shift 1 using a 2-room Cloud → Wake Threshold flow before the Overseer audit and Shifts 2–5 using direct mid-conversation emotional-peak interrupts. Every persona painting must pass the **Wiped Facial Abstraction** gate (soft impasto shadow hollows matching `dream_upload_witness_impasto.webp`; zero sharp eyes, pupils, sclera, or catchlights).
* **Permanently Ambiguous:** Biological volunteer motive and how Sol–Centauri humanity evolved over 41,802 years remain unexplained.
* **Prior 1,417 Copies (Silent Codex Logs Only):** Intimate active waking cast (`1420` + optional `1418`). Active Archive Bleed comms messages are **retired across Shifts 1–6**; predecessor notes (`1406`, `1411`, `0812`) surface strictly as silent Codex entries (`inst_prior_copies`) starting Shift 2+ via a quiet clickable `"Archive log detected · Codex"` HUD hint.
* **Intro Tone & UX Baseline:** Verified intro tone (dry gallows wit + creeping cosmic horror, plain low-jargon speech, reserved Cast 2 voices, Layout A + Style 1 & 4 color-coded choice plates) is the canonical bar (`docs/VOICE_GUIDE.md`, `docs/ART_DIRECTION.md`). Keep `docs/IDEAS_LEDGER.md` as optional candidates rather than forcing a comedic shift.

---

## 1. Harness 4.0 Engineering Principles

1. **Map, Not Encyclopedia (`AGENTS.md` + `docs/`):** Keep root `AGENTS.md` `<80` lines as an operating map pointing into Single-Source-of-Truth `docs/` files loaded on demand.
2. **Compacted Cross-Session Memory (`features.json` + `PROGRESS.md`):** Keep active `PROGRESS.md` `<120` lines (older sessions live in `docs/archive/PROGRESS_PHASE0_3.md`). Every session reads `PROGRESS.md` + `git log`, works on **one** pending feature in `features.json`, verifies it, and updates both `features.json` and `PROGRESS.md` in the same atomic milestone commit.
3. **Lifecycle Hooks (`.agents/hooks.json` + `scripts/hooks/*.mjs`):**
   * `SessionStart` (`session-start.mjs`): Injects active pending `features.json` item, branch/dirty git state, and a compact 6-line Director Taste / 1-by-1 / Ask-Before-VO reminder.
   * `PreToolUse` (`pre-tool-guard.mjs`): Blocks `electron`/`capacitor` edits to `package.json` while Phase 6 is pending (`deny`), requires explicit Director confirmation before `npm run generate:voices` (`ask`, exempting `--extract-only`), and prompts before bare full `npm run verify` locally (`ask`, suggesting `verify:fast` or `verify:smoke`).
   * `Stop` (`stop-verify.mjs`): When `src/content/dialogue/` or `src/content/*.json` is dirty at turn end (`!continuationActive && terminationReason === "NO_TOOL_CALL"`), automatically runs `compile-ink.mjs && lint-narrative.mjs` and forces continuation on failure (never runs TTS or Playwright inside `Stop`).
4. **Two-Speed Verification (Fast LLM Loop + Full CI Matrix):** During active LLM development, run `npm run verify:fast` (~5s for Gates 1–8b: `compile-ink`, `tsc` (src + tests), `eslint`, `vitest`, `sim-playthroughs`, `lint-narrative`, `lint-prose`, `audit:voices`, `check-hygiene`, `MANIFEST`, `vite build`) on every change. Reserve the exhaustive 9-gate matrix (`npm run verify`) for GitHub Actions CI (`.github/workflows/ci.yml`) or explicit milestone sign-off.
5. **Targeted Browser-in-the-Loop Checks:** Verify real DOM/WebGL output with targeted Playwright runs (`npm run test:visual:smoke` or `node scripts/e2e-visual.mjs --flows=... --mg=...`), including non-skipped `#reticle-brief` dive/dismissal and clickable `[[target:...]]` hyperlink checks.
6. **Creator vs. Critic Separation & Mandatory `prose-critic` / `voice-critic`:** Authors never self-approve a milestone—run `consistency-auditor` and `playtest-verifier` before marking `"passing"`. Whenever `.ink` dialogue or player-facing copy (`ui_copy.json`, `codex.json`) is authored or edited, **always run `npm run lint:prose` and invoke the independent read-only `prose-critic` skill** (`.agents/skills/prose-critic/SKILL.md`, a Claude agent that did not write the text) to audit exposition against `docs/EXPOSITION_LEDGER.md`, repetition and taste against `docs/STYLE_GUIDE.md`, plain down-to-earth speech, zero unprompted sci-fi jargon, zero spoken `Instance-1419` address, `1–3`-line bursts across knot jumps, `<=5` choices, `◇ ASK` depth, and speaker voice separation. Whenever VO clips or derived emotion prompts are generated, **always run `npm run audit:voices:strict` and invoke the independent read-only `voice-critic` skill** (`.agents/skills/voice-critic/SKILL.md`) to listen directly to new/regenerated audio before marking a shift ready.
7. **Two-Tier Voice/Prose Gates & Ask-Before-VO-Gen:** `lint-narrative.mjs` enforces `[RELATION:*]` parity across `characters.json` / `.ink` / `pronunciation.json`, cross-knot `knotChainTargets` burst chains, the spoken `Instance-1419` address ban, the **Single-Biological-Anchor Invariant** (`1` committed WAV per character in `assets/voice-anchors/` + optional timbre-locked `derivedEmotionPrompts` under `assets/voice-anchors/prompts/`), and `pronunciation.json.cutoffCompletions` for trailing-`—` interrupt lines. Style gates (spoken sci-fi jargon, `>35%` em-dash ratio, per-shift `>=2` `◇ ASK` hubs), `.ink` ↔ `voice_script.json` drift, `24000 Hz / <=72 kbps` mono MP3 parity (64 kbps delivery), and `audit-voices.mjs` (live WER, Parakeet punctuation alignment, LUFS, non-speech tail drone, and cross-emotion speaker-swap checks) warn on local drafts and hard-block on `--release` / `VOICE_SYNC_STRICT=1` / PRs to `main`. **ALWAYS export & present `artifacts/shift_review.html` first and ask the Director to confirm before running `npm run generate:voices`.**

---

## 1.5 Creative Director Taste Compass & 1-by-1 Calibration Protocol

### The 4-Point Taste Compass
1. **Unhurried, meditative pacing with inertia:** Give dialogue room to breathe (`◇` Q&A hubs, 1–3-line beats, contemplative reveal); give instruments soft inertial lock-rings, `2.6s` `optical_dive` zooms, and smooth cross-dissolves instead of snapping cuts.
2. **Show, don't info-dump or spoil:** Prefer the visual Horizon Arc Ring + Shift Constellation over post-completion trivia walls; color-code choice weight without Warm/Cold spoiler dots; style Psyche interjections as quiet lowercase marginalia.
3. **Reserved, grounded adult craft:** Zero-theatrics Cast 2 voices, plain down-to-earth speech without sci-fi technobabble, curved Zeiss-optical glass over crude primitives, dry gallows wit over sitcom pep or melodrama.
4. **Narrative cohesion over standalone widgets:** Every minigame, completion moment, audio cue, and telemetry line must serve *Instance-1419*'s cosmic mystery.

### 1-by-1 Director Interaction & STT Protocol
1. **Inspect live reality first** (code, HTML Shift Review Pack, or rendered screenshots/audio metrics) before proposing changes.
2. **Ask 1 question at a time at Director abstraction:** Use `ask_question` **one question per turn** (never multi-question walls), offering concrete A/B/C/D options or `(Recommended)` defaults focused on feel, pacing, and story.
3. **Confirm suspicious STT homophones:** When a voice-dictated Director prompt contains an unusual or canon-conflicting phrase (e.g., `"unwilling participant"` vs. willing volunteer), double-check intent before editing canon.
4. **HTML Shift Review Pack Before VO:** Run `npm run export:review` (`artifacts/shift_review.html`) so the Director reviews rendered dialogue, branch headers, `preScanBrief`/`postScanEcho`, and audio clips in browser—never raw `.ink`/`.json`—and confirm explicitly before calling `npm run generate:voices`.

---

## 1.6 Shift Expansion & Cohesion Methodology (1-Shift-at-a-Time Factory)

Shifts `2–6` ship **one Shift at a time** along a fixed cross-persona sequence (`Draft -> Critics -> Verify -> HTML Review Pack -> Confirm VO -> Live Playtest -> Next Shift`) automated by `scripts/workflows/shift_factory.py` (with `scripts/workflows/playtest_personas.py` evaluating 5 player archetypes over the compiled playscript):

1. **Shift Vertical Slice Order (Per Shift Milestone):**
   * **Step 1 — `narrative-director` (Shift Cohesion Packet):** Locks `shifts.json` v2 (`shiftMandate`, `requiredTargets` [2 in Shifts 2–6; 3 in Shift 1] + `optionalTargets` [1–2], `anomalyPhase`, `narrativeHooks`), `storylets.json` trigger rules, and the narrative fields of `anomalies.json` v2 (`scaleClass`, `anomalyRole`, `preScanBrief`, `postScanEcho`, `proofContribution`, `spoilerFloorShift`).
   * **Step 2 — `visual-shader-director` + `astro-asset-curator`:** Supplies commercial-safe real-sky coordinates (`realCatalogRef` + `star_catalog_10ly.bin`), 15-plate `plateId` wiring, 6-class Zeiss SVG scale markers, `skyRevealTier`, `fractalStage` shaders (`docs/ART_DIRECTION.md` §2.5), and **`>= 3` room-registered conversational `postureVariants`** derived from `base` for every Dream Persona appearing in the shift (`docs/ART_DIRECTION.md` §3)—with a **distinct setting/place per separate shift encounter** and **single-position stability within each conversation**, visually verified against the **Wiped Facial Abstraction** gate (soft impasto hollows matching `dream_upload_witness_impasto.webp`, zero sharp pupils/sclera/catchlights).
   * **Step 3 — `ink-dialogue-writer` (+ `prose-critic` + `consistency-auditor` via `shift_factory.py`):** Fans out disjoint target/dream `.ink` scenes referencing `storyFlag` / scan-quota Ink variables (`docs/VOICE_GUIDE.md` §1.5–§1.7) and choreographing `# tableau:<pose>` posture shifts strictly within that conversation's single setting (`base` + `postureVariants`, never mixing `beat2*`/`beat3_*`/`farewell` mid-conversation), runs parallel `prose-critic` + `consistency-auditor` `{pass, issues[]}` checks, and retries failing files before fast verification.
   * **Step 4 — `game-systems-engineer`:** Wires `MinigameRegistry.supportedScales`, `anomalyBleed` on `MinigameStateVector`, `StoryletScheduler` conditions, `2.6s` `optical_dive` handover + `#mg-finale-snippet` + `.sky-marker.decoded`, and flips the shift's `shifts.json` `status` from `"planned"` to `"implemented"`. Shift progression (beats, set pieces, parallel tracks, cues) is authored as data in `src/engine/flow/` per the `flow-author` skill, never as `introStage` branches in scenes.
   * **Step 5 — Review Pack, Confirm VO, Voice QA & Playtest (`voice-critic` + `playtest-verifier` + `consistency-auditor`):** Run `npm run verify:fast`, `npm run export:review` (`artifacts/shift_review.html`), present the Review Pack to the Director, **ask for confirmation before `npm run generate:voices -- --shift=N`**, run `npm run audit:voices:strict` + independent `voice-critic` listening audit on generated clips/prompts, run targeted Playwright (`--smoke` / `--flows=`), and playtest live before starting the next Shift.

2. **Split Write Ownership on `src/content/anomalies.json`:**
   * **`visual-shader-director` owns** spatial, optical, and catalog fields (`raDeg`, `decDeg`, `optimalWavelengthNm`, `wavelengthToleranceNm`, `recommendedFovMax`, `kind`, `plateId`, `preferredVariantIndex`, `accentHex`, `realCatalogRef`).
   * **`narrative-director` owns** narrative & taxonomy fields (`scaleClass`, `anomalyRole`, `preScanBrief`, `postScanEcho`, `proofContribution`, `spoilerFloorShift`, `label`, `subtitle`, `distanceLabel`, `actionVerb`, `description`).

3. **Mechanical Cohesion Gates (Enforced Automatically):**
   * `scripts/lint-narrative.mjs`: Validates `scaleClass`↔`MinigameRegistry.supportedScales` compatibility, `preScanBrief`/`postScanEcho` caps and collocations, unique `storyFlag`, `proofContribution.phase === shift`, `requiredTargets` + `optionalTargets` 1:1 coverage of all 20 anomalies, monotonic `skyRevealTier` and `anomalyPhase`, Shift 1–2 spoiler-floor guard, cross-knot burst chains (`knotChainTargets`), spoken `1419` ban, `[RELATION:*]` parity, **Check 20 (`dream_persona` `>= 3` room-registered `postureVariants` with on-disk `.webp` assets & valid `# tableau:<key>` tags) + Check 20b (single-setting stability per conversation knot chain: zero mixing of `base`/`postureVariants` with `beat2*`/`beat3_*`/`farewell`)**, two-tier jargon/hub/MP3 checks, and multi-file compiled Ink + `storylets.json` coverage for every `implemented` shift.
   * `scripts/sim-playthroughs.mjs`: Validates required/optional target economy, estimates per-run read-path words (`12k–16k`) & runtime (`105–135 min`), and dynamically sweeps all `implemented` shifts' Ink knots + dead-knot detection.
   * `tests/unit/targetCohesionContract.test.ts`, `minigame3AxisContract.test.ts`, & `harness4Contracts.test.ts`: Assert registry scale compatibility, catalog bounds, `[RELATION:*]` parity, `dream_persona` `postureVariants` + on-disk `.webp` coverage, `TelemetryLogger` v2, and `.agents/hooks.json` guards.

---

## 1.7 Single Dev Mode & Mandatory Pruning of Rejected Options

1. **One Unified Dev Mode (`?dev=1`):** Zero standalone studio apps (`?studio=1`, `?review=1`, `?visualstudio=1`, `?minigamestudio=1`, `?dreamstudio=1`, `?endgamestudio=1` are retired). All live dev tools live under **`?dev=1`**: the QA Harness drawer (`~`) plus the lazily loaded **Scene Tuner** (`Shift+T`, button inside QA Harness, or `?dev=1&area=...&scene=...`; legacy `?tune=1` aliases cleanly into the same mode). Bulk script/VO review uses the offline HTML sheet (`npm run export:review` → `artifacts/shift_review.html`).
2. **Prune-On-Decision Rule (Same Commit):** Whenever the Creative Director locks or rejects visual proposals, delete rejected proposal IDs, unused renderers/shaders/models, dead `LOOK_FIELDS` / `FINE_CONTROL_SPECS`, obsolete CSS, and stale unit tests in the **same commit** — never park rejected variants inside permanent studio catalogs.
3. **Mechanical Guard (`scripts/check-hygiene.mjs` Check 6):** Runs on every `npm run verify:fast` and CI run, failing on (a) any standalone studio route in `src/main.ts`, (b) any `src/studio/**` file unreachable from `src/studio/live/LiveGameTuner.ts` (even if still imported by a stale test), (c) any orphaned `LOOK_FIELDS` or `FINE_CONTROL_SPECS` entry in `liveGameLooks.ts`, or (d) any dead `OverlayEffectsCanvas` case or `CosmicSubjectKind` subject.

---

## 2. Harness Architecture & Daily Vibe-Coding Loop

```mermaid
flowchart TD
    H["Creative Director (1-by-1 Taste, Review Pack, Confirm VO, Live Playtest)"] -->|"1 Shift at a time"| SR["Showrunner (features.json + PROGRESS.md + shift_factory.py)"]
    SR -->|"Draft"| DIS["Specialists (Narrative Director / Ink Writer / Visual Shader / Game Systems)"]
    DIS -->|"Auto-Critique"| CRIT["Parallel Critics: prose-critic + consistency-auditor"]
    CRIT -->|"Fail: retry"| DIS
    CRIT -->|"Pass"| GATE["Fast Gates: npm run verify:fast + npm run export:review"]
    GATE -->|"Present artifacts/shift_review.html"| H
    H -->|"Confirm VO"| VO["npm run generate:voices -- --shift=N + audit:voices:strict + voice-critic + Playwright (--smoke)"]
    VO -->|"PR / Push"| CI["GitHub Actions CI (.github/workflows/ci.yml): Full 9-Gate Matrix + audit:voices:strict"]
```

---

## 3. Single Source of Truth (SSOT) & Repository Layout

Every rule has **exactly one canonical owner document**. Personas and `.agents/skills/*/SKILL.md` **link to** the SSOT owner instead of duplicating CSS selectors, TTS flags, or prose rules verbatim:

| Domain | Canonical SSOT Owner |
| :--- | :--- |
| **Lore, physics, hard boundaries, scan & persona-pool counts** | [`docs/CANON.md`](CANON.md) |
| **2-hour pacing spine, shift beat sheet, persona roster** | [`docs/BEAT_SHEET.md`](BEAT_SHEET.md) |
| **Line-writing taste: exposition, repetition, register, choices** | [`docs/STYLE_GUIDE.md`](STYLE_GUIDE.md) |
| **When each fact may reach the player; motif budget** | [`docs/EXPOSITION_LEDGER.md`](EXPOSITION_LEDGER.md) + `src/content/narrative_rules.json` |
| **Voice cards, plain-English/low-jargon rules, VoxCPM2-8bit TTS** | [`docs/VOICE_GUIDE.md`](VOICE_GUIDE.md) |
| **3D/2D lookdev, Zeiss-glass optics, Layout A & choice-plate UI** | [`docs/ART_DIRECTION.md`](ART_DIRECTION.md) |
| **Engine/Content isolation, 3-Axis contract, `StateStore` v8, `TelemetryLogger` v2** | [`docs/ARCHITECTURE.md`](ARCHITECTURE.md) |
| **Taste Compass, 1-by-1 calibration, Harness 4.0 factory, hooks, verify gates** | [`docs/HARNESS.md`](HARNESS.md) |

```text
instance-1419/
├── AGENTS.md                        # <80-line operating map, Director interaction defaults & CLI
├── PROGRESS.md                      # <120-line active handoff log (Sessions 0-32 in docs/archive/)
├── features.json                    # Verifiable milestone/feature ledger (pending/passing)
├── docs/                            # SSOT System of Record + docs/archive/
├── .agents/
│   ├── hooks.json                   # SessionStart, PreToolUse & Stop lifecycle guards
│   ├── personas/                    # 6 lean role mandates pointing to SSOT docs
│   └── skills/                      # 13 modular domain skills (incl. prose-critic, voice-critic, ai-playtest, flow-author, architecture-guardian)
├── scripts/                         # Verification, export, voice, hooks & run_workflow scripts
│   ├── hooks/                       # session-start.mjs, pre-tool-guard.mjs, stop-verify.mjs
│   ├── workflows/                   # shift_factory.py, playtest_personas.py
│   ├── verify.mjs                   # Tiered runner: `--fast` (Gates 1-8b), `--smoke`, or full 9-gate CI
│   ├── export-playscript.mjs        # Outputs artifacts/playscript.md + artifacts/shift_review.html
│   ├── audit-voices.mjs             # Deterministic Node+ffmpeg voice consistency, LUFS, STT-punct & swap gate
│   ├── voice-qa-rules.mjs           # Shared WER, onset/tail, punctuation-alignment & cutoff rules
│   ├── compile-ink.mjs              # inkjs multi-file INCLUDE compiler
│   ├── sim-playthroughs.mjs         # 500-run economy sim + multi-shift Ink reachability + word/runtime est.
│   ├── lint-narrative.mjs           # Canon, cohesion, cross-knot bursts, jargon, VO & MP3 parity lint
│   ├── lint-prose.mjs               # Style/exposition lint: ledger facts, spoilers, theme, motif budget, copied lines
│   ├── check-hygiene.mjs            # Orphaned TS/JSON & retired zombie-architecture guard
│   └── e2e-visual.mjs               # Playwright E2E + visual checks (`--smoke` / `--flows=` / `--mg=`)
└── src/
    ├── engine/                      # State, rules, Ink, Audio/VO, Three.js optics, 2D dream shader, 20 instruments
    │   └── flow/                    # Story flow as data: mainFlow.ts + FlowDirector, shift/comms rules (DOM-free)
    ├── ui/                          # AppShell + shell/ (composition, intents, stage sync), scenes/, controllers/, views/, hud/, input/
    ├── dev/                         # ?dev=1 Director Overlay, dev bridge, window.__i1419 console (lazy, stripped from release)
    ├── studio/                      # Dev-only visual labs (lazy, stripped from release)
    ├── content/                     # shifts.json, anomalies.json, balance.json, characters.json, pronunciation.json, dialogue/*.ink
    └── platform/                    # PlatformAdapter.ts (localStorage now -> Electron/Capacitor in Phase 6)
```

---

## 4. The 6 Agent Personas

| Persona | Owns (Write Scope) | Core Mandate | Hard Boundary |
| :--- | :--- | :--- | :--- |
| **1. Showrunner** | `features.json`, `PROGRESS.md`, `AGENTS.md` | Translates direction via 1-by-1 calibration into single-feature tickets, orchestrates 1-Shift-at-a-time factory (`shift_factory.py`), enforces atomic ledger updates. | Never writes engine code, prose, or shaders directly; marks `"passing"` only after independent verification. |
| **2. Narrative Director** | `CANON.md`, `BEAT_SHEET.md`, `VOICE_GUIDE.md`, `shifts.json`, `storylets.json`, `balance.json`, `anomalies.json` (narrative fields) | Architects the 6-shift arc & Shift Cohesion Packets, Overseer desync timeline, 9-Persona pool (`3 fixed + 1 rotating`), `3/2+optional` scans/shift, `spoilerFloorShift`, and `H%`/Chaos math. | Never explains volunteer motive or human evolution; never writes engine code or edits optical/catalog fields in `anomalies.json`. |
| **3. Ink Dialogue Writer** | `src/content/dialogue/*.ink` | Drafts grounded, plain-English `.ink` scenes honoring `VOICE_GUIDE.md` (§1.5–§1.7) and target-flag reactivity (`decoded_*`, `anomalyPhase`) with unvoiced micro-echoes. | Never names loved ones or addresses protagonist as `1419`; stays within VO length limits; passes `prose-critic` before export. |
| **4. Visual & Shader Director** | `ART_DIRECTION.md`, `src/engine/shaders/*`, `characters.json`, `anomalies.json` (spatial/optical fields), `assets/*` | Authors 3D/2D GLSL shaders, 6-stage filigree fractal shell, 6-class Zeiss scale markers, real-sky 10-ly catalog (`star_catalog_10ly.bin`), swappable Dream Persona paintings, and `MANIFEST.json` curation. | Must keep 2D portraits swappable via `characters.json`, log 100% of assets in `MANIFEST.json` (zero `CC BY-SA`), and preserve `narrative-director` fields in `anomalies.json`. |
| **5. Game Systems Engineer** | `src/engine/*` (incl. `flow/`), `src/platform/*`, `src/ui/*`, `src/dev/*` | Builds strict TS runtime systems, `MinigameRegistry.supportedScales` & `anomalyBleed`, `StoryletScheduler`, `2.6s` `optical_dive` handover + `#mg-finale-snippet`, `.sky-marker.decoded`, Web Audio + `VoiceEngine`, `TelemetryLogger` v2, `?dev=1`, and `PlatformAdapter`. | Zero hardcoded prose/balance in `src/engine/`; zero Electron/Capacitor until Phase 6. |
| **6. Consistency & QA Auditor** | `scripts/*`, `tests/*` (read-only on `src/`) | **Independent critic.** Runs `npm run verify:fast` (including mechanical cohesion/style gates) + targeted Playwright (`--smoke`/`--flows=`) and qualitative SSOT audits, deferring full 20-game sweeps to CI. | Never silently edits creative work; returns typed `{pass, issues[]}` fix tickets; blocks orphan targets, scale mismatches, spoiler leaks, or unwired `implemented` shifts. |

---

## 5. The 13 Modular Skills (`.agents/skills/*/SKILL.md`)

1. **`plot-architect`** — 2-hour pacing (`105–135 min`, `12k–16k` words), Shift 1 (`3+1`) & Shifts 2–6 (`2+1..2`) scans, `1+8` Dream Personas (`3 fixed + 1 rotating`), Overseer desync, `balance.json` & `sim-playthroughs.mjs`.
2. **`ink-dialogue-writer`** — Non-abrupt `.ink` authoring per `docs/VOICE_GUIDE.md`, `◇` Q&A hubs, choice tags, `# tableau:<pose>` dream posture choreography (`docs/ART_DIRECTION.md` §3), `150..8,000` module word bounds, HTML Review Pack export, mandatory `prose-critic`, ask-before-VO-gen.
3. **`prose-critic`** — Independent read-only critic: `lint:prose`, play-order read, fact table against the ledger, blind voice test, agreement/taste/cut checks, plus the Native-English rubric (plain down-to-earth speech, zero unprompted jargon, zero spoken `1419` address, physical sanity, `1–3`-line bursts across jumps, `<=5` choices, `◇ ASK` depth, speaker separation).
4. **`voice-critic`** — Independent read-only Audio & Voice Consistency Critic: listens directly to generated/regenerated MP3 clips and derived emotion prompts (`read_file` audio) against canonical biological anchors in `assets/voice-anchors/`, grading identity continuity, inflection, clause boundaries, tail cleanliness, and loudness (`audit:voices:strict` companion).
5. **`visual-shader-studio`** — 3D optics GLSL, 2D Candidate K organic `H%` decay (`Magnetic Contour Filaments & Simplex Ash`), Zeiss-glass instrument polish, swappable `characters.json` portraits with `>= 3` pixel-locked room-registered `postureVariants` passing the Wiped Facial Abstraction visual gate and verified at `H = 100/70/45/20%`.
6. **`astro-asset-curator`** — Commercial-safe NASA/STScI & ESA imagery/catalogs + `assets/MANIFEST.json` hygiene (zero `CC BY-SA` or `NC`).
7. **`audio-atmosphere-designer`** — Procedural Web Audio, Lyria 3.5 hybrid music stems, and Cast 2 VoxCPM2-8bit TTS pipeline (1 committed biological anchor per character + derived emotion prompts, multi-take QA, short-clip-safe `-17 LUFS`) per `docs/VOICE_GUIDE.md` & `docs/ARCHITECTURE.md`.
8. **`engine-builder`** — Pure-HTML TypeScript architecture, Lean 3-Axis `BaseCosmicMinigame`, `2.6s` dive handover, Layout A & choice-plate UI per `docs/ART_DIRECTION.md`, `PlatformAdapter`, and `?dev=1`.
9. **`consistency-auditor`** — Runs `npm run verify:fast` (Gates 1–8b incl. `audit:voices`) + targeted Playwright checks during dev + qualitative SSOT audit returning line-referenced fix tickets.
10. **`playtest-verifier`** — Headless Playwright verification (`npm run test:visual:smoke` / `--flows=` for dev; full `1280x720` & `844x390` suite in CI) + 1-click Ending JSON telemetry synthesis.
11. **`ai-playtest`** — First-time playthrough by a headless Claude Code agent hard-pinned to Claude Haiku for cost (`run.sh` refuses other models and audits the transcript; via Playwright MCP, video + tagged `notes.md`), with the dev-only `window.__i1419` console (`status`/`solveStage`/`solveMinigame`/`jump`) as a stuck-minigame safety net; every claim is verified against code and canon before reporting.
12. **`flow-author`** — Shift progression as data in `src/engine/flow/` (beats, conditions, parallel tracks, custom triggers, set pieces with result branches, reactions) and the UI cue handlers in `src/ui/flow/FlowCueRunner.ts`, with flow-walk tests and the `sim-playthroughs` flow walk.
13. **`architecture-guardian`** — Layer map and dependency direction, scene boundary, `src/dev` isolation, 500-line ratchet (`scripts/max-lines-baseline.json`), where new code goes, and the architecture review recipe.
