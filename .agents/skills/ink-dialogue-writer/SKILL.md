---
name: ink-dialogue-writer
description: Write and refactor Humanity-adaptive Ink (.ink) dialogues for Instance-1419 across Internal Psyche voices, Primary/Secondary Siblings, Overseer AI dream audits, rotating Dream Personas, and archived predecessor logs.
---

# Skill: Ink Dialogue Writer (`ink-dialogue-writer`)

## When to Use
Use when authoring, revising, or polishing `.ink` scripts in `src/content/dialogue/`.

## Required Reading Before Writing (SSOT)
1. `docs/VOICE_GUIDE.md` (canonical 5-role tone bible, burst/choice pacing, §1.5 native-English checklist, §1.7 pre/post-scan VO budget discipline, choice tags, VoxCPM2-8bit cadence limits)
2. `docs/CANON.md` (§2.5 Spoiler-Horizon rules) & `docs/BEAT_SHEET.md` (§1.5 Shift Cohesion Matrix)
3. `docs/HARNESS.md` (Taste Compass, 1-by-1 calibration & §1.6 Shift Vertical Slice Order)
4. `src/content/characters.json`, `src/content/storylets.json`, `src/content/shifts.json`, `src/content/voice_profiles.json`

## Core Workflow
1. **Follow Scene Spec, Burst Pacing & Word Budgets:**
   * Honor the target budgets (`~2,000` words for Intro/Shift 1; `~600–900` words per Dream Persona vignette; `~1,500–2,200` words per shift read-path; `150..8,000` words per `.ink` module and `<= 45,000` total project Ink words enforced by `lint-narrative.mjs`).
   * Keep uninterrupted spoken bursts to **1–3 lines max** (counting across `->` knot jumps via `knotChainTargets`) and menus to **≤ 5 total visible options** (`0–3` `◇ ASK` questions + `1–2` consequential replies/actions) per `docs/VOICE_GUIDE.md` §1.
   * Write in plain, down-to-earth speech with zero unprompted sci-fi jargon (`connectome`, `subjective years`, `air-gap`, `telemetry` in warm/human speakers) and never address the protagonist as `"Instance-1419"` or `"1419"`.
2. **Wire Target-Flag Reactivity & Spoiler-Floor Discipline:**
   * Reference synced `decoded_*`, `shift_required_done`, `shift_optional_done`, and `overseer_suspicion` Ink vars via static conditional branches (zero `{var}` inside voiced lines) so Sibling comms and Overseer audits react to actual sky scans.
   * Respect `spoilerFloorShift` (`docs/CANON.md` §2.5): never leak Sol–Centauri centering or the 93B-ly sphere during Shifts 1–2.
   * Keep per-target `preScanBrief` and `postScanEcho` micro-lines unvoiced (`docs/VOICE_GUIDE.md` §1.7); reserve VoxCPM2-8bit for wakes, comms, dreams, and the 3 Archive tapes.
3. **Tag Lines, Choices & Dream Posture Choreography Cleanly:**
   * Every voiced external line MUST carry a unique `# id:<stable_id>`, `# speaker:<id>`, and `# emotion:<id>` within the `<=160`-char target (`<=190` hard lint ceiling).
   * **Dream Posture Choreography & Single-Setting Stability (Mandatory):** In every 2D dream/prologue scene, tag speaker beats with `# tableau:<key>` drawing strictly from that conversation's single setting (`base` and same-room `postureVariants` in `src/content/characters.json`, `docs/ART_DIRECTION.md` §3)—cycling at least 2–3 distinct postures across the conversation so the character shifts naturally without ever jumping to a different room/position mid-conversation (NEVER mix `base`/`postureVariants` with cross-encounter setting keys `beat2*`, `beat3_*`, or `farewell` inside one conversation knot chain; reserve distinct settings for separate encounters across different shifts, enforced by `lint-narrative.mjs` Checks 20 & 20b).
   * Tag choices cleanly per `docs/VOICE_GUIDE.md` (`# kind:ask|reply|action|prune`, `# weight:explore|consequential|permanent`, `# hint:<cost>`).
   * Trigger mechanical side effects strictly via bound `EXTERNAL` functions (`prune_humanity`, `petition_overseer`, `shift_chaos`, `record_suspicion`, `set_audit_outcome`).
4. **Mandatory `prose-critic`, HTML Review Pack & Ask-Before-VO-Gen:**
   * Run the independent read-only **`prose-critic`** skill (`.agents/skills/prose-critic/SKILL.md`) after every `.ink` or `ui_copy.json` edit.
   * Run `npm run compile:ink`, `npm run verify:fast`, and `npm run export:review` (`artifacts/shift_review.html`), present the HTML Review Pack to the Director, and **ALWAYS ask the Director to confirm before running `npm run generate:voices`**.

## Hard Constraints
* Honor `docs/CANON.md` hard boundaries (no proper names for loved ones; never explain volunteer motive or 41,802-yr evolution; zero CC BY-SA overlap).
