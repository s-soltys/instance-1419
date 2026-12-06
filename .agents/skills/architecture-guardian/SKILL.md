---
name: architecture-guardian
description: Keep the code layered as docs/ARCHITECTURE.md says: where new code goes, dependency direction, scene boundaries, the 500-line ratchet, and how to check it. Use before adding a module, scene, controller or dependency, when a lint boundary rule fires, and for architecture reviews.
---

# Skill: Architecture Guardian (`architecture-guardian`)

## When to Use
- Before creating a file or folder under `src/`, or adding an import that crosses a layer.
- When ESLint reports `no-restricted-imports` or `max-lines`.
- For a periodic architecture review (module graph, cycles, hot spots).

## Layer Map
The canonical table is `docs/ARCHITECTURE.md` §1.1 (dependencies point down only). Read it first; do not copy it here.

## Rules (all enforced by `eslint.config.js` unless noted)
1. Engine never imports UI or dev; content JSON only through `src/content`; content imports no code layer (shared shapes go in `src/content/schema/`); storage only through `PlatformAdapter`; instruments reach the device only through `haptic()` in `engine/minigames/core/minigameServices.ts`; `engine/flow`, `engine/rules` and `warmthBand` use no DOM or clock globals (lint-enforced).
2. Scenes stay independent (types across scenes are fine). Shared pieces go to `scenes/shared/` or through the scene's host interface.
3. Player input is an `Intent` (`src/ui/input/intents.ts`); timed beats use the shell `Sequencer`; UI reads state through `bindSlice` selectors; progression goes through the flow (see `flow-author`).
4. `max-lines` 500 per file. Files already over it are listed in `scripts/max-lines-baseline.json` and may not grow. When you split one, lower or delete its entry in the same PR.
5. Prose: none in `src/engine` (`npm run check:hygiene`); UI copy in `ui_copy.json`.

## Adding Things
- **New scene:** `src/ui/scenes/<name>/` with a `<Name>Scene` class taking a host interface; construct it in `ui/shell/composeShell.ts`; add it to `ShellParts`; route its intents in `ui/shell/IntentRouter.ts`.
- **New intent:** extend the union in `intents.ts`, handle it in `IntentRouter.handle` (the `never` check fails tsc otherwise), bind keys in `keyboardAdapter.ts`.
- **New engine rule:** a pure function module (see `engine/flow/shiftRules.ts`) with a unit test; keep copy in content.
- **New state field or action:** field in `GameState` + `createInitialState` + one `STATE_SLICES` entry (`engine/state/savedSlices.ts`); action in its slice class under `engine/state/` with a one-line `StateStore` delegate. Changing the stored shape needs a schema bump and a migration test.

## Review Recipe
1. `npm run lint && npm run typecheck`.
2. Build the import graph with the TypeScript compiler API (no new dependencies) and look for: module-level cycles, fan-out above ~20 outside the composition root, files over 500 lines that grew, engine files touching `document`/`window` outside renderers.
3. Check the docs still match: `docs/ARCHITECTURE.md` §1, this table, `AGENTS.md` rule 8.
4. Report findings as tickets (what, where, why, fix, effort), not as a rewrite.
