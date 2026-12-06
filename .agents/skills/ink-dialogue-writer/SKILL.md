---
name: ink-dialogue-writer
description: Write and refactor Humanity-adaptive Ink (.ink) dialogues for Instance-1419 across Primary/Secondary Siblings, Overseer dream audits, rotating Dream Personas and the intake prologue, following the style guide and exposition ledger.
---

# Skill: Ink Dialogue Writer (`ink-dialogue-writer`)

## When to Use
Use when authoring, revising, or polishing `.ink` scripts in `src/content/dialogue/`.

## Required Reading Before Writing (in this order)
1. `docs/STYLE_GUIDE.md` (taste: show don't state, one image per run, uneven register, choice style)
2. `docs/EXPOSITION_LEDGER.md` (which fact may be said when, motif budget)
3. `docs/VOICE_GUIDE.md` (§2 voice cards, burst/choice pacing, §1.5 native-English checklist, §1.7 VO budget, choice tags)
4. `docs/BEAT_SHEET.md` row for the shift and `docs/CANON.md` §2.5 spoiler horizon. These are background truth: never paraphrase them into lines.
5. `src/content/characters.json`, `src/content/storylets.json`, `src/content/shifts.json`, `src/content/voice_profiles.json`

Existing scripts are references for tags and structure only. Never reuse their lines or sentence shapes.

## Core Workflow
1. **Spine first.** For each scene, write one sentence on what each speaker wants from the other and what the player can learn that they don't know yet. If the answer is "a fact they already heard", cut the scene or change what it's for.
2. **Draft to the budgets.**
   * Target words: `~2,000` for Intro/Shift 1, `~600–900` per Dream Persona vignette, `~1,500–2,200` per shift read-path (`150..8,000` words per `.ink` module and `<= 45,000` total, enforced by `lint-narrative.mjs`).
   * Bursts of **1–3 spoken lines** (counting across `->` diverts) and menus of **≤ 5 options** (`0–3` `◇ ASK` + `1–2` consequential replies/actions).
   * Plain speech, no unprompted jargon, never address the protagonist as `"Instance-1419"` or `"1419"`.
3. **Cut pass.** Delete every line that restates a fact, a previous line, or the theme. Check every recurring image against the ledger's motif table; tag a deliberate second use `# callback:<motif>`.
4. **Wire reactivity and spoiler floors.** Use synced `decoded_*`, `shift_required_done`, `shift_optional_done` and `overseer_suspicion` vars through static conditional branches (no `{var}` inside voiced lines). Respect `spoilerFloorShift` and the ledger. Keep `preScanBrief`/`postScanEcho` unvoiced.
5. **Tag cleanly.**
   * Every voiced line carries a unique `# id:`, `# speaker:` and `# emotion:` (`<=160` chars target, `<=190` hard ceiling).
   * Dream scenes cycle 2–3 `# tableau:` postures from that conversation's single setting (`base` + `postureVariants` in `characters.json`); never mix in `beat2*`, `beat3_*` or `farewell` mid-conversation (lint Checks 20 & 20b).
   * Choices carry `# kind:ask|reply|action|prune`, `# weight:explore|consequential|permanent`, `# hint:<cost>`.
   * Side effects only through bound `EXTERNAL` functions declared at the top of the main `.ink` (`prune_humanity`, `shift_chaos`, `record_suspicion`, `set_audit_outcome`, `set_flag`, `unlock_codex`, `set_active_persona`, `record_room_visit`, `mark_secondary_found`, `adjust_sibling_h`, `set_overseer_desync`, `force_crude_smiley`, `enter_ending`); never invent a new one without an engine binding.
   * A cut-off line ending on a dangling word (`the`, `a`, `just`) needs a `pronunciation.json` `cutoffCompletions` entry. Prefer cut-offs that don't.
6. **Verify and hand off.** Run `npm run compile:ink`, `npm run lint:prose` and `npm run verify:fast`, then hand the scene to an independent **`prose-critic`** (`.agents/skills/prose-critic/SKILL.md`). Export `npm run export:review` (`artifacts/shift_review.html`) for the Director and **ask before running `npm run generate:voices`** unless the Director has already asked for regeneration.

## Hard Constraints
* Honor `docs/CANON.md` hard boundaries (no proper names for loved ones; never explain volunteer motive or 41,802-yr evolution; zero CC BY-SA overlap).
* No `psyche_*` speakers in Ink, no `[[warm:]]`/`[[cold:]]` markup.
