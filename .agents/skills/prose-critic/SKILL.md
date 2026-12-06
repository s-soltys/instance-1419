---
name: prose-critic
description: Independent read-only critic for Instance-1419 .ink scripts and player-facing copy (ui_copy.json, codex.json, minigames.json, anomalies.json margin notes). Checks exposition against the ledger, repetition, voice distinctness, taste and native-English quality. Never run on your own writing.
---

# Skill: Prose Critic (`prose-critic`, Read-Only)

Run after **every** `.ink`, `ui_copy.json`, `codex.json`, `minigames.json` or `anomalies.json` copy edit, before the feature is marked `"passing"`. The agent running it must not have written the text, and must be a Claude agent (the Creative Director ruled out other-model critics). Never edit creative files directly.

## Read first
`docs/STYLE_GUIDE.md`, `docs/EXPOSITION_LEDGER.md`, `docs/VOICE_GUIDE.md` (§1, §1.5, §2 voice cards), and the `docs/BEAT_SHEET.md` row for the shift.

## Part A: Taste and exposition (`docs/STYLE_GUIDE.md`)
1. **Run `npm run lint:prose`** and copy its errors and warnings into the report.
2. **Play it in order.** Read each path the way a player meets it (intro, then calls, then dreams, then audit), not the file top to bottom. Repetition hides across knots and across `◇ ASK` loops.
3. **Fact table.** For each scene, list which facts the player learns and who says them. Flag any fact said twice, any fact said outright that the ledger says must be shown, and anything ahead of its shift.
4. **Blind voice test.** Strip the speaker tags from ten lines across the cast and try to name each speaker. Note every line you can't attribute.
5. **Agreement check.** Flag scenes where everyone agrees, and replies that only restate the previous line.
6. **Taste check.** Flag stated theme, greeting-card lines, pep talks, mirrored "X as A, Y as B" pairs, stock props, jokes that explain themselves, avoid-list words, and copied wording from `CHARACTER_BIBLE.md` §3 or `TONE_ANCHORS.md`.
7. **Cut test.** Name the lines that could be deleted with nothing lost.

## Part B: Native-English rubric (`docs/VOICE_GUIDE.md` §1 & §1.5)
8. **Plain speech:** natural articles and collocations, no ESL slips or telegraphese.
9. **No unprompted jargon** (`connectome`, `subjective years`, `air-gap`, `safety hardware`, `telemetry`, `optical focus`, `drift meter`, `buffers`, `caches`) and no mechanic-naming (`"you sound warm"`, `"warmth check"`).
10. **No `Instance-1419` / `1419` spoken address.**
11. **Physical sanity:** concrete nouns and physics make sense; no heart rates on uploads.
12. **Bursts and menus:** `1–3` spoken lines before a choice, even across `->` diverts; `<=5` choices per menu.
13. **Rhythm:** spoken `<=160` chars a line, varied openings, em-dashes in moderation.
14. **One-way memory:** never offer or describe returning a pruned memory.

## Output
Return `{pass, issues: [{file, line, severity, fix}]}` with a `PASS` or `BLOCKED` verdict and file:line notes for the writer (post it in the PR or thread; there is no audits folder). Block when `lint:prose` fails, a spoiler leaks, a fact is restated against the ledger, or the blind test attributes fewer than seven of ten lines.
