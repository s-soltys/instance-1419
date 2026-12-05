---
name: consistency-auditor
description: Independently audit Instance-1419 across lore canon, character voice fidelity, 2-hour pacing, H%/Chaos economy math, IP originality, and commercial asset licensing—producing deterministic checks and line-referenced fix tickets.
---

# Skill: Consistency Auditor (`consistency-auditor`)

## When to Use
Run at the end of every feature or milestone before marking anything `"passing"` in `features.json`. Always execute from an independent critic perspective (never self-approving work you just wrote).

## Required Reading Before Auditing
1. `docs/CANON.md`
2. `docs/VOICE_GUIDE.md`, `docs/STYLE_GUIDE.md` and `docs/EXPOSITION_LEDGER.md`
3. `docs/BEAT_SHEET.md`
4. `assets/MANIFEST.json`

## Core Audit Checklist
1. **Run Mechanical Gates (`npm run verify`):**
   * Strict `tsc --noEmit` passes.
   * All `.ink` files compile cleanly with `inkjs`.
   * `sim-playthroughs.ts` (500 runs across 5 archetypes) confirms zero soft-locks, permanent `Max_H` ceiling drops on pruning, and all 3 endings reachable.
   * `lint-narrative.mjs` flags unregistered `# speaker`/`# portrait` tags, duplicate line ids, broken JSON references and disallowed IP terms.
   * `lint-prose.mjs` blocks copied lines, unbudgeted motifs, ledger and spoiler violations, highlight markup and psyche speakers, and warns on style. Loved-one names are still checked by hand.
   * `assets/MANIFEST.json` covers 100% of files under `assets/` with commercial-safe licenses (no `CC BY-SA` or `CC BY-NC`).
2. **Qualitative Lore & Canon Audit:**
   * Where a fixed number is mentioned, it must match canon (`Instance-1419`, `41,802 years`, `1,417 prior copies`, `~10 light-years`, `93 billion light-years`, `~2 subjective years`, `20-year final freeze`, Sol–Centauri only).
   * Confirm the biological volunteer mystery AND how humanity evolved over 41,802 years remain permanently vague (never explained or speculated on).
   * Confirm zero FTL physics (off-center parallax + interstellar silence justification) and Coordinated Overseer wake-ups/desync + subtle 1,417-copy echoes stay consistent across shifts.
3. **Qualitative Voice & Emotional Pacing Audit:**
   * Check Overseer lines against its voice card: a gentle clinician, never villainous.
   * Check Primary Sibling lines: humor genuinely thins as `sibling_h` falls, and reactions mirror `sibling_delta`.
   * Check Dream Persona pruning choices: emotionally specific, never generic stat menus.
   * Confirm a `prose-editor` report exists for any dialogue change.
4. **Output Format:**
   * Write a concise audit report under `docs/audits/<milestone>.md` with `PASS / BLOCKED` verdict and file/line-referenced fix tickets assigned to the responsible persona. Never silently rewrite creative work.
