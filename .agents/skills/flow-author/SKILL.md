---
name: flow-author
description: Author a shift's story progression as data in src/engine/flow (beats, conditions, parallel tracks, custom triggers, set pieces, reactions) and wire its cues to the UI. Use when adding or changing what happens next in a shift, a guided intro, or a bespoke set piece.
---

# Skill: Flow Author (`flow-author`)

Story progression lives in data, not in UI branches (`docs/ARCHITECTURE.md` §1 "Story flow"). Scenes only report events; the flow decides what happens next and emits cues.

## When to Use
- Step 4 of `docs/HARNESS.md` §1.6 for a new shift: turning the Shift Cohesion Packet into beats.
- A bespoke set piece (timed chase, eclipse, two signals at once) or a new guided sequence.
- Never for line text (that is `.ink` / `ui_copy.json`) or for instrument mechanics (`src/engine/minigames`).

## Required Reading
1. `src/engine/flow/flowTypes.ts` (the whole vocabulary) and `src/engine/flow/mainFlow.ts` (Shift 1 as the worked example).
2. `src/ui/flow/FlowCueRunner.ts` (the cues the UI can carry out today).
3. `docs/HARNESS.md` §1.6 and the shift's Cohesion Packet in `shifts.json`.

## Vocabulary
- **Beat** `{ id, kind, stage?, until, enterOn?, when?, onEnter?, onComplete? }`. `until` is the event that finishes it; `enterOn` jumps to it from anywhere earlier; `when` skips it while false.
- **Events** scenes dispatch: `instrument.returned {targetId}`, `comms.closed {knot}`, `dream.slept`, `prologue.finished`, `title.begun`, `trigger {name}`, `setPiece.result {id, result}`.
- **Conditions** `decoded`, `flag`/`notFlag`, `stage`/`stageIn`, `mode`, `shiftAtLeast`/`shiftAtMost`, `instrumentIdle`, `all`/`any`/`not`.
- **Parallel** `parallel: [{ id, beats: [...] }]` finishes when every track is done, in any order.
- **Set piece** `kind: 'setPiece', setPiece: { id, params }, until: { on: 'setPiece.result', setPiece: id }, branches: { failed: 'beat_id' }`. Announcing it emits `setPiece.start`.
- **Reactions** fire only when an event did not move the flow (optional decodes, idle chatter).
- **Cues** `{ cue, args, delayPacing | delayMs, when }`. Copy goes in `ui_copy.json` `flow.*`, delays as a `pacing.json` path. The handler re-checks `when` at fire time.

## Workflow
1. Draft the beats for one shift in `src/engine/flow/` (erasable TypeScript only: no enums, no parameter properties, `.ts` import specifiers, so `scripts/sim-playthroughs.mjs` can import it). Shifts 2-6 use stage-less beats; progress is stored as `flow.<flowId>.<beatId>` story flags.
2. Name events, not UI steps. A scene that needs a new moment dispatches `{ type: 'trigger', name }` via `parts.flow.dispatch`; do not add `introStage` checks to scenes.
3. New cue: add a handler and its name to `FlowCueRunner.cueNames`. The handler owns its timer slot (whisper, comms proactive, `shell:*` Sequencer key) and must re-check `when`.
4. New set piece: a scene under `src/ui/scenes/<setPiece>/` handles `setPiece.start` and dispatches `setPiece.result`. It follows the scene boundary rule.
5. Player-facing copy: `ui_copy.json` only, then `npm run lint:prose` and an independent `prose-critic` pass (Creator vs. Critic rule).
6. Tests: extend `tests/unit/flowDirector.test.ts` with a walk of the new beats against a real `StateStore`; the "cues the UI runner handles and pacing paths that exist" test must stay green. Make sure `sim-playthroughs.mjs`'s flow walk can drive every `until` you used (extend its switch for new event types).
7. `npm run verify:fast`; CI runs the visual flows.

## Hard Boundaries
- No DOM, timers or `window` in `src/engine/flow` (headless sim imports it).
- No prose literals in `src/engine/flow` (`check:hygiene`).
- Saves: never rename a shipped beat id or stage; add a new beat and leave the old id as a no-op gate.

## Known gaps (fix before authoring Shift 2 set pieces)
Found in architecture review 2 (2026-12-06); remove each line when its fix lands.
- `enterOn` jumps are checked before the current beat's `until`, so an event that matches both skips the current beat's `onComplete` cues.
- Nothing handles the `setPiece.start` cue in `FlowCueRunner` yet; a `setPiece` beat only logs a warning.
- Beats have no `next`/join: after a branch finishes, play falls through to the following beat (another branch). Put a gate between branches until joins exist.
- `title.begun` is dispatched only by the sim; the prologue still calls the store directly.
- `MAIN_FLOW` claims shifts 1–6, so a per-shift flow added later never activates until `activeFlow()` prefers the most specific flow.
