---
name: consistency-auditor
description: Independently audit Instance-1419 across lore canon, character voice fidelity, 2-hour pacing, H%/Chaos economy math, IP originality, and commercial asset licensing—producing deterministic checks and line-referenced fix tickets.
---

# Skill: Consistency Auditor (`consistency-auditor`)

## When to Use
Run at the end of every feature or milestone before marking anything `"passing"` in `features.json`. Always execute from an independent critic perspective (never self-approving work you just wrote).

## Required Reading Before Auditing (SSOT)
1. `docs/CANON.md`
2. `docs/BEAT_SHEET.md`
3. `docs/VOICE_GUIDE.md`, `docs/STYLE_GUIDE.md` & `docs/EXPOSITION_LEDGER.md`
4. `docs/ART_DIRECTION.md`
5. `docs/HARNESS.md` (Taste Compass) & `assets/MANIFEST.json`

## Core Audit Checklist
1. **Run Fast Mechanical Gates + Targeted Visual Check (`npm run verify:fast` + `--smoke`/`--flows=`):**
   * `compile-ink.mjs` & strict `tsc --noEmit`.
   * `vitest run` (including 21-game solvability, 3-axis + `anomalyBleed` contract, and `targetCohesionContract` `scaleClass`↔`supportedScales` tests).
   * `sim-playthroughs.mjs` (500-run economy simulation with required/optional target splits + dynamic compiled Ink traversal across all `implemented` shifts, `Max_H` ceiling drops, 3 endings reachable).
   * `lint-narrative.mjs` (name redaction, IP terms, word floor/ceiling, choice tag enums, zero `.choice-affinity-dot`, VO char cap & unvoiced isolation, Single-Biological-Anchor Invariant + 1420/1406 voice parity + committed anchor SHA locks + `cutoffCompletions` guard, 6-shift/21-instrument `requiredTargets`/`optionalTargets` 1:1 coverage, `preScanBrief`/`postScanEcho` caps & collocations, monotonic `skyRevealTier` & `anomalyPhase`, Shift 1–2 spoiler-floor guard, Check 20 `dream_persona` `>= 3` room-registered `postureVariants` + valid `# tableau:` tags, and Ink/`storylets.json` coverage for every `status: "implemented"` shift).
   * `lint-prose.mjs` (`npm run lint:prose`): ledger facts restated after the briefing, spoilers before their shift, stated theme, motif reuse without `# callback:`, copied lines, retired psyche speakers and `[[warm:]]`/`[[cold:]]` markup (errors), plus length, em-dash, avoid-word and repeated-phrase warnings.
   * `audit-voices.mjs` (`npm run audit:voices:strict` on release/post-VO): verifies Single-Biological-Anchor architecture, committed anchor/derived-prompt SHA locks, live WER, Parakeet punctuation/clause alignment, `-17 LUFS` loudness bounds, non-speech tail hallucination bursts, and cross-emotion speaker-swap drift. Pair with independent `voice-critic` listening audit whenever VO audio changes.
   * `check-hygiene.mjs` (zero orphaned `.ts`/`.json`/catalog files, zero retired zombie symbols, zero dangling `unlocksStoryletId`).
   * `assets/MANIFEST.json` 100% coverage & commercial-safe licenses (zero `CC BY-SA` such as HYG/OpenNGC), `vite build`, and targeted `e2e-visual.mjs` (`--smoke` or `--flows=...`). Full 21-instrument + mobile matrix runs automatically in `.github/workflows/ci.yml` (or via `npm run verify` on final phase sign-off).
2. **Qualitative SSOT Review:**
   * Audit lore & hard numbers against `docs/CANON.md` (`Instance-1419`, `41,802 years`, `1,417 prior copies`, `~10 ly`, `93B ly`, `~2 subjective years`, `20-year freeze`, `2 required + optional` shift scans, `9` Dream Personas with `2 Fixed Anchors + 2 rotating`, §2.5 Scale Taxonomy & Spoiler-Horizon rules).
   * Audit prose, choice UX, burst/choice pacing (`1–3` spoken lines, `<= 5` visible choices), native-English/physical sanity (`docs/VOICE_GUIDE.md` §1.5 & §1.7), persisted `voice_script.json` sync & `sttWer` diffs, layout, and Cast 2 VO fidelity against `docs/VOICE_GUIDE.md`, `docs/ART_DIRECTION.md`, and the 4-point Taste Compass (`docs/HARNESS.md`).
3. **Output Format:**
   * Return a concise `PASS / BLOCKED` verdict (or typed `{pass, issues: [{file, line, severity, fix}]}` JSON in workflows) with file/line-referenced fix tickets. Never silently rewrite creative work.
