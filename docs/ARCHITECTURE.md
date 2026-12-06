# ARCHITECTURE.md — Pure HTML Engine, Data & Harness Contract

## 1. Architectural Invariants
1. **Pure Static HTML Through Phase 5:** `npm run build` outputs a self-contained static `dist/` bundle runnable in any modern desktop or mobile browser. No Electron or Capacitor dependencies until Phase 6.
2. **Engine vs. Content Isolation:**
   * `src/engine/` — TypeScript runtime systems (state store and rules, story flow, Ink runtime, Storylet scheduler, Web Audio and VO, and the renderers: Three.js optics, 2D dream canvas, canvas minigames). The UI shell lives in `src/ui/`, the `?dev=1` Director Overlay in `src/dev/`. Contains **zero** hardcoded narrative prose or balance magic numbers. `npm run check:hygiene` fails on new sentence-like string literals in `src/engine/`; legacy per-minigame guide copy is capped in `scripts/hygiene-prose-baseline.json` until it moves to content. Warmth bands come from `balance.json` via `src/engine/warmthBand.ts` (never hardcode `65`/`45`).
   * `src/ui/` — the app shell (`ui/shell/`, incl. `AppShell.ts`), the UI kit (`ui/kit/`: `bind`, `SpeakerAvatar`, `TransitionDirector`, `InstrumentSchematics`), scenes (`ui/scenes/`), feature controllers (`ui/controllers/`: comms relay, dream layer, prologue/title), views, HUD and input. DOM-heavy dream presentation (`ui/dream/DreamWorldScene.ts`, `ui/dream/DreamRitualOverlay.ts`) lives here, not in `src/engine/`.
   * **State → UI rule:** UI reacts to game state only through selector bindings (`src/ui/kit/bind.ts` `bindSlice`): select a slice, render when it changes. Shared HUD chrome that is a pure function of state lives in `src/ui/hud/` (warmth filament, horizon arc, survey pips, drift flag, codex badge, vernier readout) and is mounted once by `mountHud`.
   * **Input rule:** player actions are typed intents (`src/ui/input/intents.ts`) sent to one `IntentDispatcher`. DOM buttons, the keyboard adapter, the dev console (`window.__i1419.dispatch`) and Playwright all dispatch the same intents; handlers never read raw key codes or button ids. New devices (gamepad / Steam Deck, Phase 6) are new `InputAdapter`s in the `InputAdapterSlot`.
   * **Scenes:** each screen of the game is a scene under `src/ui/scenes/<scene>/` with a host interface listing what it needs from the shell. `SkyScene` (telemetry view, reticle prompt, auto-dive, vernier, Shift 1 sky hints, psyche whisper) is the first; pure decisions such as `resolveSkyPrompt` sit beside it and are unit-tested.
   * **Instruments:** every instrument run goes through `InstrumentSession` (`src/ui/scenes/instrument/`): reticle brief, iris dive, host launch, hint coaching, pull-back. Instruments may expose `getHints(stage)` (an `InstrumentHint` ladder with live `applies` checks); without one, `defaultHintLadder` builds goal and controls hints from the field guide. `HintCoach` (`src/engine/minigames/core/hintCoach.ts`) shows the highest rung the player has earned by stalling, and each shown hint is logged as `instrument_hint` telemetry. What happens after the pull-back is a flow event (`instrument.returned`) handled by the beats in `src/engine/flow/mainFlow.ts`.
   * **Timing rule:** timed beats go through the shell's `Sequencer` (`src/engine/time/Sequencer.ts`), never raw `setTimeout`. Each owner gets a `TimerScope` (`sky`, `instrument`, `comms`, `dream`, `prologue`); a beat has a name, so restarting it replaces the pending one, `cancelAll()` clears the owner's beats, and `skip()` runs a beat to its end. Settings, codex and the feedback overlay pause the whole sequencer; use `timers.now()` (game time) for countdowns. Layout-only micro-delays inside views may still use rAF/timeouts.
   * **Read lines:** `ReadLineLog` keeps Ink line ids already seen (across runs). While a dialogue turn reveals, `S` (intent `dialogue.skipRead`) skips every waiting line that was read before; the Continue cue shows `S · SKIP READ` only then.
   * **Story flow (D1):** where the run is lives in data, not UI branches. `src/engine/flow/mainFlow.ts` lists beats (`until` an event, `enterOn` jumps, `when` conditions, `parallel` tracks, `setPiece` beats with result `branches`) and `reactions`; `FlowDirector` (DOM- and clock-free, erasable TS so `sim-playthroughs.mjs` walks it) finds the current beat from `introStage` plus `flow.<flow>.<beat>` story flags, writes the next stage and emits cues. Scenes only report events (`instrument.returned`, `comms.closed`, `dream.slept`, `prologue.finished`, `trigger`, `setPiece.result`) via `parts.flow.dispatch`; `src/ui/flow/FlowCueRunner.ts` carries cues out (copy in `ui_copy.json` `flow.*`, delays as `pacing.json` paths) and re-checks `when` at fire time. A new cue needs a handler there; the flow unit test fails otherwise. `beginFirstScan()` stays the title gate (it sets mode and stage in one write).
   * **Shell (D2):** `src/ui/shell/AppShell.ts` stays a thin coordinator (target ≤300 lines). `ui/shell/composeShell.ts` builds every scene, controller and view into one `ShellParts` record with the `ShellHooks` they call back; `IntentRouter` answers intents, `StageSync` pushes state into layers, renderers, dream HUD and music, `bindShellEvents` turns DOM input into intents, `feedbackContext` builds playtest reports. Shift, mandate and comms rules are DOM-free in `src/engine/flow/` (`shiftRules.ts`, `commsRules.ts`, copy in `ui_copy.json` `flow.*`); their DOM halves live with their scene (`scenes/sky/bearingIndex.ts`, `scenes/dream/dreamHud.ts`). The dev bridge reads `ShellParts` through `DevBridgeHost`.
   * **Scene boundary:** a scene under `src/ui/scenes/<scene>/` may import `scenes/shared/` but not another scene's values (types are fine) and never the shell (`ui/shell/`, `AppShell`). ESLint enforces it.
   * **Dev tools (D8):** the Director Overlay, dev bridge and `window.__i1419` playtest console live in `src/dev/`. Only `AppShell` loads them, lazily, behind `?dev=1` / `npm run dev`, so release builds drop the `DevHarness` chunk (`check-release-bundle.mjs`). Nothing else may import `src/dev`.
   * **Lazy dream scene:** `DreamWorldScene` and `DreamRitualOverlay` ship as their own chunk (`src/ui/dream/dreamScenes.ts`). `composeShell` holds a `LazyDreamScenes` whose `world` / `ritual` handles keep a synchronous API, remember calls made before the chunk lands, and replay them on load. It preloads on idle once the player leaves the boot/prologue screens, so the first dream never waits. Import the dream classes only as types outside `src/ui/dream/`.
   * **File size (D9):** ESLint `max-lines` is 500 for every file under `src/` except the dev-only `src/studio/`. Files that were already longer are listed with their size in `scripts/max-lines-baseline.json` and may not grow; when you split one, lower or remove its entry.
   * `src/content/` — Pure data (`balance.json`, `shifts.json`, `characters.json`, `storylets.json`, `anomalies.json`, `minigames.json`, `ui_copy.json`, `dialogue/*.ink`).
   * `src/content/index.ts` — Typed content layer and the only way code reads content JSON (`import { shifts, characters } from '../content'`). All JSON-to-type casts live there, and the shapes they cast to live in `src/content/schema/` (anomaly, codex, music, storylet, voice, state vocabulary); engine modules re-export them, and content never imports the engine (lint-enforced); `tests/unit/contentContracts.test.ts` checks the JSON against them. The one exception is `src/engine/rules/economy.ts`, which uses type-only JSON imports so Node can run it directly.
   * `src/engine/rules/economy.ts` — Pure economy rules (pruning, scan payouts, shift advance, endings, stat clamps). `StateStore` and `scripts/sim-playthroughs.mjs` both call it, so the 500-run simulation always tests the live rules. It takes content as parameters and uses only erasable TypeScript, so Node can import it directly.
   * **Enforced by ESLint** (`npm run lint`, part of `verify`): `src/engine` never imports `src/ui` or `src/studio`; only `src/main.ts` loads the studios; content JSON is read only through `src/content`; `localStorage` / `sessionStorage` / `indexedDB` are used only in `src/platform` (and the dev-only studios); instruments (`src/engine/minigames`) never import the platform and fire haptics through `core/minigameServices.ts`, which the shell installs at boot; `engine/flow`, `engine/rules` and `warmthBand.ts` use no DOM or clock globals.
   * `src/platform/PlatformAdapter.ts` — Thin boundary (one interface + web implementation) for persistence (`localStorage` → Steam Cloud/File), achievements (no-op → `steamworks.js`), haptics (no-op → Capacitor), and fullscreen/quit.

## 1.1 Module Layers (dependencies point down only)
| Layer | Folder | May import |
| :--- | :--- | :--- |
| Composition root | `src/main.ts`, `src/ui/shell/` (incl. `AppShell.ts`) | everything below |
| Dev tools (lazy) | `src/dev/` (loaded only by AppShell) | ui, engine, content |
| Scenes | `src/ui/scenes/<scene>/`, `scenes/shared/` | controllers' types, views, hud, input, engine, content. Never another scene's values or the shell |
| Feature controllers | `src/ui/controllers/` | views, scenes' leaf helpers, engine, content |
| UI kit | `src/ui/kit`, `src/ui/views`, `src/ui/hud`, `src/ui/input` (no shell, scenes or controllers; lint-enforced) | engine, content |
| Story flow | `src/engine/flow/` (DOM-free, erasable TS) | engine core types, content |
| Engine | `src/engine/` (state, rules, dialogue, audio, renderers, minigames) | content, platform, shared. Never `src/ui`, `src/dev` |
| Content | `src/content/index.ts` facade over JSON + `.ink`, schema types in `src/content/schema/` | nothing |
| Platform | `src/platform/PlatformAdapter.ts` (all storage, haptics, fullscreen) | nothing |

Dev-only studios (`src/studio/`) are loaded lazily by `main.ts` and stripped from release builds.

Rule enforcement lives in `eslint.config.js`; the `architecture-guardian` skill has the review recipe.

## 2. Core Runtime Modules

```mermaid
flowchart TD
    UI["Responsive Landscape UI (HTML/CSS + ?dev=1 Director Overlay)"] --> STORE["StateStore (H%, Max_H, Chaos, Shift, Sibling_H, PersonaCache, Flags)"]
    STORE --> SCHED["Storylet Scheduler (storylets.json)"]
    SCHED --> INK["Ink Dialogue Runner (inkjs)"]
    INK -->|"Emits lines + #tags"| UI
    INK -->|"EXTERNAL hooks"| STORE
    STORE -->|"uHumanity, uChaos, uFidelity"| OPTICS["3D Optics Scene (Three.js + GLSL)"]
    STORE -->|"uHumanity, activePortrait"| DREAM["2D Dream Canvas (WebGL Shader)"]
    STORE -->|"H% mix & triggers"| AUDIO["Procedural Web Audio Engine"]
    UI -->|"Prebaked Cast 2 + audio sync"| VOICE["VoiceEngine (voiced:false Psyche, 40ms fade, waitForQueueNearEnd)"]
    STORE <--> PLAT["PlatformAdapter (localStorage -> Steam/Mobile)"]
```

* **Dialogue & Choice Contract (`DialogueRunner.ts`, `DialogueFeedView.ts`, `VoiceEngine.ts`):**
  * Choices carry structured metadata from Ink tags: `weight` (`explore` | `consequential` | `permanent`), `kind` (`ask` | `reply` | `action` | `prune`), and `costHint` (`# hint:...`), driving color-coded choice plates without exposing Warm/Cold spoiler dots.
  * `VoiceEngine` reads `voice_profiles.json` (`voiced: false` skips unvoiced Psyche marginalia), prefetches audio before engaging `-6 dB` music ducking, applies `40ms` clip fade-outs on `stop()`, inserts `220ms`/`420ms` inter-line pauses, and exposes `waitForQueueNearEnd()` for audio-synced Overseer interrupts.

## 2.5 Content Cohesion, Catalog & Minigame Extension Contracts
1. **`src/content/anomalies.json` (`schema_version: 2`):** Each of the 21 targets extends its optical coordinates with:
   * `scaleClass` (`'planet' | 'star_system' | 'nebula' | 'galaxy' | 'galaxy_cluster' | 'horizon_anomaly'`), `plateId` (`CosmicPlateId`), `preferredVariantIndex` (`0..3`), `distanceLabel`, `actionVerb`.
   * `anomalyRole` (`'baseline' | 'boundary_bleed' | 'direct_anomaly'`), `spoilerFloorShift` (`1..6`).
   * `realCatalogRef`: `{ catalog, designation, raJ2000Deg, decJ2000Deg, distanceLy, sourceLicense }` (commercial-safe only; zero `CC BY-SA`).
   * `preScanBrief`: `{ objective, instrumentAction, whyNow }`.
   * `postScanEcho`: `{ dossierFinding, psycheVoice, psycheLine, storyFlag, unlocksStoryletId }`.
   * `proofContribution`: `{ phase, proofThread, weight }`.
2. **`src/content/shifts.json` (`schema_version: 2`):** Each shift `1..6` defines:
   * `status`: `'implemented' | 'planned'` (gates strict Ink/storylet/VO checks per completed shift while validating all 6 schemas monotonically).
   * `shiftMandate`, `requiredTargets` (length `2`), `optionalTargets` (length `1..2`), and `targetAnomalies` (`[...requiredTargets, ...optionalTargets]`).
   * `skyRevealTier`: `{ catalogLayer, maxMagnitude, starBudget, unlockedSectors, deepFieldPlateIds, constellationGuideAlpha }` (strictly monotonic Shift 1→6).
   * `anomalyPhase`: `{ fractalStage, perceptionLabel, skyShellOpacity, skyShellCoverage, minigameBleedIntensity, dreamCrackBleed }` (strictly monotonic Shift 1→6).
   * `narrativeHooks`: `{ openingKnot, postRequiredKnot, dreamKnot, optionalArchiveEchoId }`.
3. **`src/content/storylets.json` & `StoryletScheduler`:** Storylet preconditions support `minShift`, `maxShift`, `exactShift`, `minAnomalyProgress`, `requiredDecodedTargets`, `minRequiredScansInShift`, `minOptionalScansThisShift`, `minOverseerSuspicion`, `minHumanity`, `maxHumanity`, `requiresFlag`, and `priority`. `StoryletScheduler` and `DialogueRunner` derive `decoded_*` target flags dynamically from `decodedMinigameTargets` + `anomalies.json` (alongside `codexUnlocks`, `completedStorylets`, `prunedPersonas`, and `secondarySiblingFound`) without duplicating a separate `storyFlags` array.
4. **`MinigameRegistry` & `MinigameStateVector` (`src/engine/minigames/`):**
   * `src/content/minigames.json` holds each instrument's copy (`title`, `subtitle`, `physicalPrinciple`, `warmthNote`, `variantLabels`), `supportedScales`, `supportsAnomalyBleed` and `platePool`; `MinigameRegistry` binds it to lazy loaders as `MinigameCatalogEntry`, and `lint-narrative` validates it against `anomalies.json` `scaleClass`.
   * `MinigameStateVector` adds optional `targetScale`, `anomalyRole`, `fractalStage`, and `anomalyBleed` (`0..1`) alongside the 3 Lean Axes (`humanity`, `opticalFidelity`, `chaosDrift` + `shift`).
   * Payout tiers (`balance.json` `minigames.payouts`): `'clean'` and `'partial'`.
5. **Real-Sky Binary Catalog (`assets/astro/star_catalog_10ly.bin`):** Generated by `scripts/build-star-catalog.mjs` from commercial-safe BSC5/Hipparcos-2/Gaia astrometry transformed to the probe's 10.0-ly station offset (`'I14S'` v1 24-byte header with `starCount` + `solDir`, followed by 8-byte quantized records carrying `raQuant`, `decQuant`, `magNorm`, `bvNorm`, `band`, `unlockTier: 1..6`), and registered in `assets/MANIFEST.json`.

## 3. State Schema (`StateStore`)
The shape, initial state and save migration live in `src/engine/gameState.ts`. `StateStore` is a thin core (state, listeners, debounced persistence, `update`/`commit`, `devPatch`, `reset`) plus a facade over five feature slices in `src/engine/state/`: `run` (mode, intro stage, shift advance, endings, meta profile), `economy` (prunes, chaos, suspicion, audits), `survey` (scans, minigame grades, instruments, quotas), `dream` (active persona, room visits) and `story` (siblings, flags, storylets, codex). Each slice is a class that reaches state only through `StoreCore`; add a new action to its slice and a one-line delegate on `StateStore`. Callers keep using `store.engageTarget(...)` etc.; in memory the state stays one flat `GameState`.

Saves are stored by slice (`saveSchemaVersion: 9`, key `instance_1419_state_v9`, `{ saveSchemaVersion, run, economy, survey, dream, story }`). `src/engine/state/savedSlices.ts` owns the `STATE_SLICES` field map (a test checks every field sits in exactly one slice) and `toSlicedSave` / `fromSlicedSave`. On load, a flat v8-or-older save under a legacy key is passed through `migrateSavedState`, rewritten as v9 and its old key cleared; `reset()` clears every key. A new field goes in `GameState`, `createInitialState` and one `STATE_SLICES` entry.

Core state fields:
* `shift: number` (`1..6` + finale) & `introStage: 'prologue' | 'title' | 'scan_target_1' | 'scan_target_calib2' | 'mg_1_done' | 'scan_target_2' | 'mg_2_done' | 'complete'`
* `mode: 'boot' | 'waking_3d' | 'dream_2d' | 'ending'`, `runSeed: number`, `activeTargetId: string | null`, `introTarget1Minigame: string`, `introTarget2Minigame: string`
* `humanity: number` (starts `90` under One-Way Defense, clamped `[0, maxHumanity]`), `maxHumanity: number` (starts `90`, permanently reduced on every prune: `90 → 72 → 54 → 36 → 18%`; zero upward restoration)
* `chaosDrift: number` (`0..100`), `subjectiveMonthsLeft: number` (starts `~24`), `opticalFidelity: number`, `anomalyProgress: number` (`0..100`)
* `primarySiblingH: number`, `secondarySiblingFound: boolean`, `overseerSuspicion: number`
* `activeDreamPersonaId: string`, `dreamPersonaCache: string[]`, `prunedPersonas: string[]`
* `scannedAnomalyIds: string[]`, `decodedMinigameTargets: string[]`, `decodedGrades: Record<string, 'partial' | 'clean'>`, `calibratedInstruments: string[]`, `minigameRunCounts: Record<string, number>`
* `proofFragments: string[]`, `proofDossier: ProofDossierEntry[]`, `completedStorylets: string[]`
* `overseerAuditActive: boolean`, `lastAuditOutcome: AuditOutcome`, `wavelengthNm: number`, `codexUnlocks: string[]`, `codexSeenStages: Record<string, number>`
* Multi-shift & Ending v8 fields: `storyFlags: Record<string, boolean>`, `elapsedRealYears: number`, `overseerDesynced: boolean`, `crudeSmileyForced: boolean`, `dreamVisitedRoomsThisShift: string[]`, `personaBeatIndex: Record<string, number>`, `expiredOptionalTargets: string[]`, `composedSignal: ComposedSignalState | null`, `endingId: EndingId | null`, `endingVariant: string | null`
* **Writes go through named actions.** Game code changes state only through `StateStore` methods (`engageTarget`, `enterDream`, `wakeToSky`, `setWavelength`, `pruneHumanity`, `recordMinigameCompletion`, ...). `devPatch()` writes raw fields and is for the Director tools and test setup only.
* **Ink runtime state is not saved.** Each conversation entry point resets the story, so reloading mid-scene restarts that scene; durable progress lives in the fields above. Legacy `inkStateJson` blobs are dropped on load.
* `TelemetryLogger` (`schemaVersion: 2`) exports `endingId`, `shiftDurationsSec`, `requiredScansCount`, `optionalScansCount`, `prunedCount`, `dialogueChoiceCount`, and `humanityTrajectory` (`{ min, max, final }`) via the Ending screen's 1-click JSON export.

## 4. Director Overlay (`?dev=1`) & Playtest Feedback Mode
Always on under `npm run dev`; opt-in via `?dev=1` on playtest builds (`npm run build`, GitHub Pages). **Release builds** (`npm run build:release` → `dist-release/`, `VITE_DEV_TOOLS=0`) statically strip the overlay and the `?studio=1` / `?dreamstudio=1` studios; `scripts/check-release-bundle.mjs` (also run by `verify:release`) fails if any of that code ships:
* Jump to any `shift` or `mode` (`boot`, `waking_3d`, `dream_2d`, `ending_1/2/3`).
* Live sliders for `humanity` (0–90%), `chaosDrift` (0–100%), and `opticalFidelity`.
* Buttons to swap active Dream Persona portrait, fire an Overseer Audit Interrupt, or dump JSON telemetry summary.
* **Playtest Feedback Mode (`Settings -> Preferences` / `?feedback=1` / `F8`):** Floating corner pill + native `<dialog>` note composer (`src/ui/views/FeedbackOverlay.ts`) capturing composite WebGL + DOM `.stage` screenshots (`src/engine/feedback/screenshotCapture.ts`), live dialogue/optics/minigame/console context, and IndexedDB-backed sessions (`FeedbackStore`) exportable as `.zip` (`FEEDBACK.md` + `feedback.json` + `screenshots/*.png`) or saved directly to `.feedback-sessions/` during `npm run dev`.

## 5. Asset & Verification Contracts
* **`assets/MANIFEST.json`:** Every image, texture, star catalog, or audio file under `assets/` must have a matching manifest entry with `path`, `source`, `license` (no `CC BY-SA` or `NC`), `attribution`, and `ai_generated: boolean` (used to auto-render in-game Credits and prepare Steam's AI content survey accurately).
* **`npm run verify`:** Single master gate running strict `tsc`, `.ink` compilation, 500-run economy/storylet simulation, narrative/canon linter, and `MANIFEST.json` coverage check.
