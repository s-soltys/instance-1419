---
name: ink-dialogue-writer
description: Write and revise warmth-adaptive Ink (.ink) dialogue for Instance-1419 (Overseer, siblings, dream personas, archive echoes, player choices) following the voice cards, style guide and exposition ledger.
---

# Skill: Ink Dialogue Writer (`ink-dialogue-writer`)

## When to use
Use when writing or revising `.ink` scripts in `src/content/dialogue/`, or player-facing codex text.

## Read before writing
1. `docs/STYLE_GUIDE.md`: the taste rules. Read it in full, every time.
2. `docs/VOICE_GUIDE.md`: the voice cards. It has no sample lines on purpose. Don't invent a "signature line" for a character and repeat it.
3. `docs/EXPOSITION_LEDGER.md`: which facts may reach the player in this shift, and how often.
4. The `docs/BEAT_SHEET.md` row for this shift only. It's background, not dialogue.
5. `src/content/characters.json` for valid `# speaker:` and `# portrait:` ids.
6. `docs/TONE_ANCHORS.md` once the Creative Director has picked anchors.

Read `docs/CANON.md` to check facts, never to source lines.

## Workflow
1. **Write the scene's spine first.** For each scene, one line each: what the speaker wants, what's in the way, what turns. If nobody wants anything, the scene doesn't need to exist.
2. **List the facts.** Note which ledger facts the scene uses and confirm each is allowed this shift and still under its limit.
3. **Draft.**
   * Warmth bands (`humanity >= 70`, `>= 45`, else) change what a character says and leaves unsaid. They don't restate the same fact in a colder register.
   * Sibling scenes read the gap between `humanity` and `primary_sibling_h`. The best moments come from that mismatch: teasing, worry, misreading.
   * Overseer lines read `humanity` and `overseer_suspicion`. Humour appears only as suspicion rises.
   * Overseer dream interrupts use tunnels/diverts and a different interrupt method each time.
4. **Tag.** `# speaker:<id> # emotion:<id> # id:<unique>`, plus `# bg`, `# portrait`, `# audio`, `# codex`, `# visual`, `# anim` where needed. Tag deliberate repeats of a motif with `# callback:<motif>`. Side effects go only through bound `EXTERNAL` functions.
5. **Cut pass.** Delete about 20% and check what was lost. Delete any line whose only job is to restate.
6. **Check.** Run `npm run compile:ink` and `npm run verify`. `lint-prose` blocks copied lines, unbudgeted motifs, ledger violations, spoilers, highlight markup and psyche speakers. Fix the warnings too unless you can say why one is deliberate.
7. **Hand off.** Ask a different agent to run the `prose-editor` skill. Don't mark the work done on your own review.

## Hard constraints
* No proper names for loved ones or dream personas.
* No explaining why the original volunteered, or how humanity changed.
* No psyche voice lines.
* The Overseer is never sinister; it's a gentle clinician.
* After changing lines, regenerate voices (`npm run generate:voices -- --force` or `--ids=…`). The generator only creates missing files, so edited lines otherwise keep stale audio.
