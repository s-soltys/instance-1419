---
name: engine-builder
description: Implement pure-HTML TypeScript runtime systems for Instance-1419 (StateStore, Storylet Scheduler, inkjs, scenes and controllers, minigame host, PlatformAdapter, the src/dev Director Overlay) inside the layer map. Use for runtime code changes under src/engine, src/ui, src/platform or src/dev.
---

# Skill: Engine Builder (`engine-builder`)

## When to Use
Use when scaffolding or updating TypeScript modules under `src/engine/`, `src/platform/`, `src/ui/` or `src/dev/`. For story progression use `flow-author`; for where code goes and boundary errors use `architecture-guardian`.

## Required Reading Before Work (SSOT)
1. `docs/ARCHITECTURE.md` (§1 layer rules: state→UI bindings, intents, scenes, instruments, Sequencer timing, story flow, shell, scene boundary, `src/dev`, 500-line ratchet; §2.5 `supportedScales` & `anomalyBleed`; §3 `StateStore`)
2. `.agents/skills/architecture-guardian/SKILL.md` (layer map and where new code goes)
3. `docs/ART_DIRECTION.md` (Zeiss-glass optics, §2.5 scale markers, `2.6s` optical-dive handover, `#mg-finale-snippet`, `.sky-marker.decoded`, Layout A & choice-plate UI)
4. `docs/VOICE_GUIDE.md` & `docs/HARNESS.md` (Taste Compass & §1.6 Shift Vertical Slice Order)
5. `features.json`

## Core Workflow
1. **Preserve Strict Separation, Scale Coupling & 3-Axis + Bleed Contract:**
   * Keep `src/engine/` completely data-driven—read narrative content, `shifts.json` v2, `anomalies.json` v2, `storylets.json`, and `balance.json` from `src/content/`, and load `assets/astro/star_catalog_10ly.bin` via `OpticsScene`.
   * Route saves, fullscreen, haptics, and achievements through `src/platform/PlatformAdapter.ts`.
   * Declare `supportedScales` & `supportsAnomalyBleed` on `MinigameRegistry`, plumb `anomalyBleed` (`0..1`) + `fractalStage` into `MinigameStateVector`, support `clean`/`partial` payout tiers, and respond cleanly to live `updateState()` calls without resetting stage progress.
   * Wire extended `StoryletScheduler` preconditions (`requiredDecodedTargets`, `minRequiredScansInShift`, `minOptionalScansThisShift`, `requiresFlag`, etc.) and sync target flags into `DialogueRunner`; flip finished shifts to `status: "implemented"` in Step 4 of `docs/HARNESS.md` §1.6.
2. **Enforce Optical-Dive Briefing, Closure & Layout A UI (`docs/ART_DIRECTION.md`):**
   * Render the 6 diegetic 14px SVG scale markers, on-glass reticle pre-scan intent, seamless skippable `2.6s` `optical_dive` handover (`briefingHoldMs` gate), `.mg-top-left` target breadcrumb, un-hidden `#mg-finale-snippet` + Mandate/Optional pips, and pullback `.sky-marker.decoded` pulse + unvoiced Psyche marginalia.
   * Implement Layout A bottom-anchored feeds, Style 1 + 4 color-coded choice plates, and anti-chat-widget rules (zero `.choice-affinity-dot`, zero `<input type="range">`), with mouse/wheel/keyboard (`1–6`, `↑↓`, `Enter`) and touch parity (`>= 44x44px` at `844x390`).
   * Keep `?dev=1` Director Overlay jumps, sliders, JSON telemetry export and the `window.__i1419` console (`src/dev/`) working; the dev bridge reads `ShellParts` through `DevBridgeHost`, so new parts it needs are added there.
   * Player actions are `Intent`s handled in `src/ui/shell/IntentRouter.ts`; timed beats use the shell `Sequencer` (`TimerScope` per owner), never raw `setTimeout`; UI reads state through `bindSlice` selectors; a scene reports flow events instead of checking `introStage`.
3. **Verify Without Zombies:**
   * Never add Electron or Capacitor dependencies until Phase 6; run `npm run verify:fast` + targeted Playwright (`npm run test:visual:smoke` / `--flows=`) before handoff.
