# PROGRESS.md — Cross-Session Handoff Log

Each agent session reads the latest entries here before starting work and appends a concise summary + next action before committing.
> **Archive:** Sessions 0–32 (Phases 0–3 Prep) are archived in [`docs/archive/PROGRESS_PHASE0_3.md`](docs/archive/PROGRESS_PHASE0_3.md).

---

## Session 33 (Prep Sprint 3) — 2026-11-27 — Multi-Shift Engine, Observatory Polish & Shift 6 Capstone
* **Schema v8, Persistent Ink Session & Meta-Profile (`StateStore.ts`, `DialogueRunner.ts`, `StoryletScheduler.ts`):**
  * Upgraded `StateStore.ts` to schema v8 (`storyFlags`, `elapsedRealYears`, `overseerDesynced`, `crudeSmileyForced`, `dreamVisitedRoomsThisShift`, `personaBeatIndex`, `expiredOptionalTargets`, `composedSignal`, `endingId`, `endingVariant`, `inkStateJson`), added deterministic 2 Fixed + 2 of 6 Rotating `selectDreamPersonaCache`, Dynamic Counterweight `evolvePrimarySiblingH`, optional target expiration across `advanceShift()`, `startFromShift()`, and persistent `instance_1419_meta_v1` post-ending Shift Select unlock.
  * Upgraded `DialogueRunner.ts` with optional `persistSession`, immediate `syncVarsToInk()` inside every `EXTERNAL`, 9 new multi-shift `EXTERNAL`s (`set_flag`, `unlock_codex`, `set_active_persona`, `record_room_visit`, `mark_secondary_found`, `adjust_sibling_h`, `set_overseer_desync`, `force_crude_smiley`, `enter_ending`), and `hasKnot()`.
* **Modular Directors, Multi-Room Dreams, Signal Board & Endings (`src/ui/directors/*`, `SignalComposerView.ts`, `EndingView.ts`, `BootView.ts`, `CodexEngine.ts`, `CodexView.ts`, `UIController.ts`):**
  * Extracted `ShiftDirector`, `DreamDirector`, and `CommsDirector`, enforcing the 2-required mandate gate, collapsible `PRIOR SHIFTS` archive group, Multi-Room Dream Hub with `# tableau:` painting swaps and visible `Max_H` ceiling marker, dynamic Overseer SVG variants, `1420`/`1418`/`archive_echo` relay routing, Shift 6 Zeiss Signal Board (`SignalComposerView`), `EndingView` + Credits roll, post-ending `SHIFT SELECT` + visible Title `SETTINGS`, extended `CodexEngine` conditions (`flag`, `ending`, `personaPruned`), shift-grouped `EVD` Dossier, and `SIG-06` Signal Board CTA.
* **2-Stage Baselines, Retired Overclock & Observatory Shader Calibration (`BaseCosmicMinigame.ts`, `MinigameHostView.ts`, `OpticsScene.ts`, `opticsShaders.ts`, `DreamCanvas.ts`, `dreamShaders.ts`, `balance.json`):**
  * Retired Stage-3 `[O]` Overclock / `deep_overclock`, added `maxStages: 2 | 3` (`baseline` = 2 stages, anomaly = 3 stages), subtle ambient `anomalyBleed` border hairline, and pause-safe `setPaused()` across Settings/Codex modals.
  * Fixed `STAR_VERTEX` Shift 1→6 floor (`~913 -> 18,000`), added `uAnomalyRole` gating on target plates, plumbed `uShellCoverage`/`uConstellationGuideAlpha`/`uDreamCrackBleed`, and added Shift 5–6 Sol–Centauri Antipode meridian etch.
* **Verified:** `node scripts/verify.mjs --fast` PASS (13 test files / 183 tests) + `node scripts/e2e-visual.mjs --flows=prologue,sky,dream,mobile` PASS (0 errors).

---

## Session 34 (Prep Sprint 4) — 2026-11-27 — Production Tooling, Voice/Music Pipeline & Release Gates
* **Modular Ink `INCLUDE` Pipeline (`main.ink`, `shared/vars.ink`, `spike_shift1.ink`, `scripts/compile-ink.mjs`, `DialogueRunner.ts`):**
  * Centralized all shared `VAR`s, `EXTERNAL`s, and fallback Ink functions inside `src/content/dialogue/shared/vars.ink` and added `src/content/dialogue/main.ink` entrypoint compiling via custom `fileHandler` into `src/content/dialogue/compiled/story.ink.json` (removing obsolete single-file `spike_shift1.ink.json`).
  * Moved dev Cast Studio audition MP3s/manifests out of `public/auditions/` into `.dev-auditions/` (gitignored) served solely via `vite.config.ts` dev middleware (`apply: 'serve'`), keeping `dist/` free of dev audition audio.
* **Pronunciation, Lean `voice_runtime.json`, `64k`/24kHz Delivery & Ending Music (`pronunciation.json`, `voice_profiles.json`, `scripts/voice-extract.mjs`, `scripts/generate-voices.mjs`, `scripts/generate-voices-voxcpm2.py`, `VoiceEngine.ts`, `music_catalog.json`, `MusicDirector.ts`):**
  * Moved all 9 `[RELATION:*]` tags and astronomical/Instance number pronunciations into `src/content/pronunciation.json` shared by `voice-extract.mjs` and `VoiceEngine.ts`; configured VoxCPM2 delivery defaults (`deliveryBitrate: "64k"`, `deliverySampleRate: 24000`) while keeping existing Shift 1 `synthHash` parity.
  * Upgraded `scripts/generate-voices.mjs` with recursive `.ink` walk (`walkInkFiles`), `--extract-only`, `--shift`, `--file`, `--speaker`, and `--knot` filters, incremental checkpoints, slim `voice_runtime.json`, SHA `?v=` cache-busting, and 1-line lookahead prefetch in `VoiceEngine.ts`.
  * Synthesized the 8 updated/new Shift 1 voice lines via local VoxCPM2-8bit + Parakeet STT QA (`avg_wer=0.006`, 0 above threshold), cleaned `music_catalog.json` to the 9 canonical `phantom_*` keys, and routed `mode === 'ending'` cleanly (`ending_cold_complete` -> pure silence `null`, warm/incomplete -> `dream_epilogue_dawn`).
* **Hardened Tooling, Playscript Export, Credits & DevHarness (`lint-narrative.mjs`, `sim-playthroughs.mjs`, `export-playscript.mjs`, `SettingsView.ts`, `DevHarness.ts`, `UIController.ts`, `verify.mjs`):**
  * Upgraded `lint-narrative.mjs` with recursive `.ink` discovery, per-module `150..8000` word bounds (`45,000` project budget ceiling), `# codex:` tag + spoiler checks, `--release` strict voice-sync + `voice_runtime.json` verification, and `--release` hook in `scripts/verify.mjs`.
  * Bound all 9 multi-shift `EXTERNAL`s & v8 variables in `scripts/sim-playthroughs.mjs`, added `scripts/export-playscript.mjs` (`npm run export:playscript` -> `artifacts/playscript.md`), filtered `internal_prototype_only` entries from `SettingsView` Credits, and upgraded `DevHarness` with Shift 1–6 quick-jump, Signal Composer & Ending previews, 9-persona selector, independent `Max_H` slider, arbitrary Ink knot launcher, `"VOXCPM2-8BIT"` voice badge, and flex-safe drawer CSS.
* **Verified:** `node scripts/export-playscript.mjs` PASS (170 lines, 2,956 words); `node scripts/verify.mjs --release --fast` PASS (all 8 gates, 13 test files / 183 tests, `--release` strict voice-sync); `node scripts/e2e-visual.mjs --flows=prologue,sky,dream,mobile` PASS (0 errors).

---

## Session 35 — 2026-11-27 — Prologue & Shift-1 Calibration Overhaul, Anchor-Locked Voice Uniformity & Target Hyperlinks
* **Anchor-Locked VoxCPM2 Voice Uniformity (`src/content/voice_profiles.json`, `scripts/generate-voices-voxcpm2.py`, `scripts/voice-extract.mjs`):**
  * Eliminated mid-scene timbre and accent drift across the Prologue by enabling `"anchorLockMode": true`, disabling cross-line continuation (`"enableContinuation": false`), and switching synthesis & retries to Mode 4 Combined Reference + Anchor Prompt (`ref_audio` + `prompt_audio=anchorPath` + `prompt_text=anchorText`, `instruct=None`) under uniform `24000` Hz / `64k` MP3 encoding.
  * Regenerated all `178` voice lines via VoxCPM2-8bit + Parakeet STT QA (`0` acoustic retries, `12` WER retries, `avg_wer=0.012`), passing `lint-narrative --strict-voice-sync`.
* **Stuck `#reticle-brief` Fix (`src/ui/UIController.ts`, `src/ui/styles.css`):**
  * Added `isDivingToMinigame` re-entrancy guards across `enterTargetMinigame()`, telemetry, keyboard `[Space]`, and exit/reset transitions (while preserving DevHarness `overrideMinigameId` switching), switched `onComplete` to hold the minigame briefly during unconditional `500ms` `handover` -> `450ms` `fading` cleanup, and added pointerdown failsafe dismissal.
* **Game 1 `CON-02` Stillness & Visual Upgrade (`src/engine/minigames/games/ConstellationRecallGame.ts`, `BaseCosmicMinigame.ts`, `MinigameRegistry.ts`, `Minigame3DBridge.ts`):**
  * Removed autonomous background star drift and Stage 1 pointer parallax in `ConstellationRecallGame`, set `constellation_recall` 3D prop rig to `'off'`, switched `sol_centauri_bearing` / `constellation_recall_v1`/`v4` to unblurred JWST `tarantula` plate (`blurPx: 0`), and added an etched circular Zeiss eyepiece graticule, 5-bead comet wake, and `SOL / α CEN · 10.0 LY` badge.
* **Two Calibration Minigames Before Sibling 1420 + Clickable Target Hyperlinks (`anomalies.json`, `shifts.json`, `StateStore.ts`, `ShiftDirector.ts`, `OpticsScene.ts`, `DialogueFeedView.ts`, `UIController.ts`, `spike_shift1.ink`, `ui_copy.json`, `docs/BEAT_SHEET.md`):**
  * Inserted `scan_target_calib2` (`fraunhofer_prism_knot` M57 Spectral Shell, `PRM-09`) between `sol_centauri_bearing` (`CON-02`) and Sibling 1420's first call (`mg_1_done`), guided by a persistent clickable sky whisper, while moving `asterism_drift_01` (`BND-19`) to Shift 3 optional.
  * Implemented clickable `[[target:<id>::<Label>]]` links across Ink dialogue & sky whispers wired to `OpticsScene.slewToAnomaly()` (shortest-yaw, mismatched detent clear, `950ms` transition boost), expanded Intake Assistant & Overseer prologue dialogue (~50% longer with richer `◇ ASK` Q&A hubs), simplified Sibling 1420 prose with less jargon, and added `Cluster J1419-A` hyperlinks.
* **Verified:** `compile-ink` PASS, `tsc --noEmit` PASS, `vitest run` PASS (`13` files / `183` tests), `sim-playthroughs` PASS (`500` economy + `120` Ink runs, `0` soft-locks), `lint-narrative --strict-voice-sync` PASS (`4,547` Ink words, `178` synced clips), `check-hygiene` PASS, `vite build` PASS, and `e2e-visual.mjs` PASS (`0` errors across `prologue` and `sky` + `constellation_recall` + `spectral_prism`, PNGs inspected).

---

## Session 36 — 2026-11-28 — Prologue +50% Pacing Expansion, Low-Jargon Rewrite & Selective Voice Sync
* **Unhurried Prologue Pacing & Direct Low-Jargon Prose (`src/content/dialogue/spike_shift1.ink`, `src/content/ui_copy.json`):**
  * Expanded Intake Assistant (`intro_prologue_assistant`: `34 → 51` voiced lines) by holding the copy reveal until after `intro_prologue_assistant_bearings` → `intro_assistant_qa_open` (`3` `◇ ASK` + `2` `reply` choices), expanding `intro_assistant_qa_mid` to `3` `◇ ASK`, and trimming poetic aphorisms/jargon while leaving Shift 1 Sibling/Dream/Audit lines (`intro_sibling_first_call` onward) untouched.
  * Expanded Overseer (`intro_overseer_wakeup`: `20 → 42` voiced lines) into 5 separate `# anim:` beats (`anim_transfer` → `intro_wakeup_qa_open`, `anim_epochs` → `intro_wakeup_qa_1`, `anim_shell` → `intro_wakeup_qa_shell`, `anim_blind_clock` → `intro_wakeup_qa`, `anim_aperture`), replacing sci-fi jargon (`subjective years`, `air-gap`, `safety hardware`, `optical focus`, `connectome`) with plain speech and cleaning `ui_copy.json` (`prologue`, `wakeupAnim`, `warmth.tooltipCold`).
  * Independent Prose Critic review (`#9`) confirmed `VERDICT: PASS` (`93` voiced prologue lines, `1–3` lines per burst across jumps, `<= 5` choices per menu, `<= 125` chars max, `0` spoken em-dashes, canon/tags intact).
* **Test Updates & Selective VoxCPM2-8bit Voice Sync (`tests/unit/dialogueIntroAndAudit.test.ts`, `public/voices/`, `voice_script.json`, `voice_runtime.json`):**
  * Updated `dialogueIntroAndAudit.test.ts` turn caps and explicit `◇ ASK` traversal for both `intro_prologue_assistant` and `intro_overseer_wakeup` (all 5 `# anim:` phases + `overseer_chime`).
  * Ran selective `npm run generate:voices`: `90` prologue clips generated, `127` Shift-1 clips kept cached, `6` stale clips pruned (`avg_wer=0.009`, `217` total exported lines).
* **Verified:** `node scripts/verify.mjs --release --fast` PASS (all 8 gates: `compile-ink`, `tsc --noEmit`, `vitest run` `13` files / `183` tests, `sim-playthroughs` `500` economy + `120` Ink runs / `0` soft-locks, `lint-narrative --release` `5,200` Ink words / `217` unique line IDs / `voice_runtime.json`, `check-hygiene`, `MANIFEST.json`, `vite build`) and `node scripts/e2e-visual.mjs --flows=prologue` PASS (`0` errors, screenshots inspected).

---

## Session 37 — 2026-11-30 — Harness 4.0 Factory, Hooks, Prose Critic, HTML Review Pack & `[RELATION:*]` Parity (`H0-04`)
* **Root, Archive & SSOT Sync (`AGENTS.md`, `PROGRESS.md`, `docs/archive/PROGRESS_PHASE0_3.md`, `docs/*.md`, `.agents/{personas,skills}/*`, `package.json`):**
  * Compacted `PROGRESS.md` (`<120` lines) by archiving Sessions 0–32 to `docs/archive/PROGRESS_PHASE0_3.md`; added 1-by-1 Director steering, STT homophone confirmation, mandatory `prose-critic`, 1-Shift-at-a-time cadence, and HTML Review Pack (`npm run export:review`) before asking to run `npm run generate:voices` to `AGENTS.md` (`42` lines) and `docs/HARNESS.md`.
  * Scrubbed retired `deep_overclock`, `Kokoro`/`Qwen3`/`1.03x`, `14`-persona names, `2.2s`, `16,000-star`, and `docs/audits/*` refs across SSOT docs, personas, skills, and `features.json`; aligned `docs/ARCHITECTURE.md` to `StateStore` v8 + `TelemetryLogger` v2; removed `kokoro-js`, bumped `package.json` to `0.4.0`, and removed obsolete `scripts/visual-eval.py` & `scripts/README.md`.
* **Hooks, `prose-critic` Skill & Workflows (`.agents/hooks.json`, `scripts/hooks/*.mjs`, `.agents/skills/prose-critic/SKILL.md`, `scripts/workflows/*.py`):**
  * Added `SessionStart` (`session-start.mjs`), `PreToolUse` (`pre-tool-guard.mjs`: blocks pre-Phase-6 `electron`/`capacitor`, asks before `generate:voices` or bare local `verify`), and `Stop` (`stop-verify.mjs`: runs `compile-ink` + `lint-narrative` when `src/content/` is dirty); added `.agents/skills/prose-critic/SKILL.md` (`18` lines) and `run_workflow` pipelines `shift_factory.py` + `playtest_personas.py`.
* **Cohesion, `[RELATION:*]` Parity, HTML Review Pack & Telemetry (`pronunciation.json`, `DevHarness.ts`, `lint-narrative.mjs`, `sim-playthroughs.mjs`, `generate-voices.mjs`, `export-playscript.mjs`, `TelemetryLogger.ts`, `EndingView.ts`, `e2e-visual.mjs`, `harness4Contracts.test.ts`):**
  * Aligned all 9 `[RELATION:*]` keys across `characters.json`, `pronunciation.json`, and `DevHarness.ts`; enabled `knotChainTargets`, spoken `1419` ban, two-tier jargon/em-dash/`◇ ASK` hub gates, and `--release` MP3 `24kHz`/`<=72kbps` parity in `lint-narrative.mjs`; added per-run word/runtime estimates + multi-shift Ink sweep/dead-knot checks in `sim-playthroughs.mjs`; upgraded `export-playscript.mjs` to emit `artifacts/shift_review.html`; upgraded `TelemetryLogger` v2 + `#btn-ending-telemetry` export and real-timing `#reticle-brief` / `[[target:...]]` smoke assertions.
* **Verified:** `npm run verify:fast` (`14` test files / `187` tests PASS), `npm run verify:release`, `npm run export:review`, `npm run test:visual:smoke` (`0` errors), and `.agents/` hook smoke tests.

---

## Session 38 — 2026-12-01 — Screen Transition Audit, Bug Fixes & Dual-Reality Optical/Painterly Upgrades
* **Transition Timing SSOT & Bug Fixes (`TransitionDirector.ts`, `UIController.ts`, `StateStore.ts`, `WakeupBriefingCanvas.ts`, `BootView.ts`, `OpticsScene.ts`, `styles.css`, `pacing.json`):**
  * Exported `TRANSITION_TIMINGS` with tightened meditative cadence (`~2.2–3.1s`) and injected `--ts-dur`, `--ts-switch`, `--ts-leave`, `--ts-arrive` CSS custom properties across `#transition-stage` and leaving/arriving layers so JS/CSS tails never hard-cut.
  * Fixed all 8 audited transition bugs: eliminated stuck `#reticle-brief` over 2D Dream/Overseer (`isEnteringDream` telemetry guard + `.stage:not([data-mode='waking_3d']) .reticle-brief` CSS scope), reordered `dream_wake` chronologically (`HibernationInterlude` -> `dream_wake` cryo shutter -> Shift advance with `advanceShift({ silent: true })` to remove `StatusShiftOverlay` collision), removed `aperture_boot` live-sky blackout and duplicate Title `SETTINGS` button, fixed `WakeupBriefingCanvas` 3.2s dead air via `triggerApertureDismiss()` (`1.45s` radial iris-out), replaced `display: none` hard-snaps on modal overlays with smooth `opacity + visibility` + card lift, and eliminated low-FPS shader/camera slow-motion desync (`DreamCanvas` wall-clock timing + `OpticsScene` unconditionally-stable `0.25s` damping ceiling).
* **Dual-Reality Visual & Audio Polish (`dreamShaders.ts`, `DreamCanvas.ts`, `UIController.ts`, `styles.css`, `AudioEngine.ts`, `HibernationInterludeView.ts`):**
  * Added Zeiss-glass counter-rotating SVG caliper arcs inside `.ts-iris-ring`, radial starlight-to-impasto / crystalline Voronoi `uReveal` melt, wet oil-glaze `uPrevTexture`/`uBlend` (`1.15s`) tableau/room cross-fades, `DreamCanvas.prewarm()` ahead of `dream_submerge` midpoint, synchronized dual cryo-shutter scanlines (`fxCryoShutterTop/Bottom`), and matched procedural Web Audio cue envelopes (`iris_dive`, `iris_pullback`, `dream_enter`, `dream_wake`, `handoff_static`, `aperture_unseal`, `hibernation_drift`).
* **Verified:** `npm run verify:fast` (`15` test files / `189` tests PASS, including new `tests/unit/transitionDirector.test.ts` and `uiControllerWiring.test.ts` regressions), `npm run test:visual:smoke` (`0` errors), and before/after Playwright WebM + 8-frame filmstrip visual audits across all transitions.

---

## Session 39 — 2026-12-01 — Intake Warmth Check Shader, Minigame Brief Dismiss & Completed Sky Systems
* **Intake Assistant Warmth Check (`src/content/dialogue/spike_shift1.ink`, `src/engine/shaders/dreamShaders.ts`, `src/ui/UIController.ts`):**
  * Kept the intake assistant seated continuously across the desk (`tableau:beat2`) during `intro_prologue_assistant_calib` instead of plunging abruptly behind dark glass bars (`beat3_strained`) while H% is still 100%, and tuned `h_wave:sweep` (`center: 62, amplitude: 36, periodSec: 12.0`).
  * Eliminated the cheap bottom-left→top-right Voronoi pattern zoom/slide in `dreamShaders.ts` by locking primary (`8.6`) and micro (`18.5`) Voronoi grids to stationary, face-anchored, aspect-corrected coordinates (`vorUv`) with organic peripheral-to-center frost nucleation and softened peripheral `wireAmt`.
* **Minigame Briefing Quick-Dismiss & Post-Exit Suppression (`src/ui/UIController.ts`, `src/ui/styles.css`):**
  * Shortened `#reticle-brief` dive confirmation to `520ms` (`diving`) -> `320ms` (`fading`) -> `hidden` so the briefing card clears completely before `optical_dive` reaches midpoint (`850ms`) with zero post-arrival handover stall (`briefingHoldMs: 900`).
  * Added `suppressedBriefTargetId` on `exitTargetMinigame()` so leaving a minigame back to the sky never immediately flashes `#reticle-brief` back on screen.
* **Completed Sky Systems (`src/ui/UIController.ts`, `src/ui/directors/ShiftDirector.ts`, `src/ui/styles.css`):**
  * Marked completed (`decoded`) systems as `✓ LOGGED` in the bearing list and mint-cyan `COMPLETED` on `#reticle-target`, hiding `#reticle-brief` and `#btn-enter-inspect` completely while keeping slewing enabled to admire logged systems (blocking `[Space]` and bearing clicks from re-launching completed minigames).
* **Verified:** `npm run verify:fast` (`15` test files / `189` tests PASS), `npm run test:visual:smoke` (`0` errors), and Playwright WebM + filmstrip recordings across all 3 updated flows.

---

## Session 40 — 2026-12-01 — Organic Magnetic-Filament Warmth Shader, Intake Sitting Poses & Unified RPG Dialogue Overhaul
* **Candidate K Organic Warmth Shader (`src/engine/shaders/dreamShaders.ts`, `src/engine/DreamCanvas.ts`, `src/ui/UIController.ts`):**
  * Replaced all artificial Voronoi polygon grids, concentric rings, and wireframe overlays in `dreamShaders.ts` with Director-cast **Candidate K — Magnetic Contour Filaments & Simplex Ash**: a single-pass shared 9-tap art-space kernel (`540×304` reference scale) with isotropic organic grain (zero diagonal striping) and a steeper perceptual curve (`pow(clamp((1.0 - h)/0.88, 0, 1), 0.66)`) that is already unmistakable at `70%` Warmth and sculpts breathing pale contour filaments over living ash static at low warmth while veiling facial detail.
  * Upgraded `DreamCanvas` warmth oscillation (`setHumanityOscillation`) and uniform lerps (`uHumanity`, `uPruned`, `uOverseer`, anomaly bleed) to wall-clock timing so the Intake warmth check sweep (`18%–100%`, `9.0s`) runs smoothly at every framerate without resetting on line 2.
* **3 Additional Intake Assistant Sitting Poses (`assets/characters/dream_upload_witness_{lean,cup,listen}.webp`, `assets/MANIFEST.json`, `src/content/characters.json`, `src/content/dialogue/spike_shift1.ink`):**
  * Generated 3 room-registered oil-impasto sitting variants (`lean`, `cup`, `listen`), logged them in `assets/MANIFEST.json`, registered them under `phantom_upload_witness.tableaus`, and choreographed natural posture shifts across the Prologue desk conversation (`base` -> `lean` -> `cup` / `listen` -> `beat2` -> `beat3_warm`) using the existing `1.15s` wet oil-glaze shader cross-fade (zero spoken-line churn / zero VO regen needed).
* **Unified Click-to-Advance *Disco Elysium* RPG Dialogues (`src/ui/views/DialogueFeedView.ts`, `src/ui/UIController.ts`, `src/ui/styles.css`, `tests/unit/dialogueIntroAndAudit.test.ts`):**
  * Unified Prologue, Waking World (Sibling Comms), Dream, and Overseer to identical click-to-advance pacing (`▾ Continue · CLICK OR SPACE` per line when multiple lines exist, unlocking choices immediately on the final line with zero audio/reading timer lockout).
  * Upgraded choice plates to bold *Disco Elysium*–inspired color coding: cool cerulean-cyan `?` + `ASK` pill for non-advancing inquiries (`kind:ask`), bold warm terracotta-amber `01.`/`▸` for forward-moving choices (`kind:reply` / `kind:action`), and crimson-rose `✕` Hold-to-Commit for permanent memory cuts (`kind:prune`).
  * Filtered internal Psyche observations (`role === 'psyche'`) out of dialogue feeds and voice queues across Prologue, Waking World, and Dream so exchanges remain purely character-to-character.
* **Verified:** `npm run verify:smoke` PASS (`15` test files / `190` tests + Playwright smoke `0` errors) and live Chromium visual verification across Prologue sitting poses, Candidate K warmth sweep (`100%`/`70%`/`18%`), Waking World Comms, and low-warmth Dream (`0` Psyche entries, `0` console/WebGL errors).
* **Next Recommended Action:** Complete `P3-01` human blind playtesting for Shift 1, then begin Shifts 2–6 via `scripts/workflows/shift_factory.py`.



