---
name: prose-editor
description: Independent critic pass on Instance-1419 dialogue and codex text. Checks repetition, exposition, spoilers, voice distinctness and taste against STYLE_GUIDE, VOICE_GUIDE and EXPOSITION_LEDGER, and files line-referenced notes. Never run on your own writing.
---

# Skill: Prose Editor (`prose-editor`)

## When to use
After any change to `src/content/dialogue/*.ink` or player-facing codex text, before the feature is marked `"passing"`. The agent running it must not have written the text.

## Read first
`docs/STYLE_GUIDE.md`, `docs/VOICE_GUIDE.md`, `docs/EXPOSITION_LEDGER.md`, and the `docs/BEAT_SHEET.md` row for the shift.

## Checklist
1. **Run `npm run lint:prose`** and copy its warnings into the report.
2. **Play it in order.** Read each path the way a player meets it, not the file top to bottom. Repetition hides across knots.
3. **Fact table.** For each scene: which facts the player learns that they didn't know, and who says them. Flag any fact said twice, any fact said outright that the ledger says must be shown, and anything ahead of its shift.
4. **Blind voice test.** Strip the speaker tags from ten lines and try to name the speaker. Note every line you couldn't attribute.
5. **Agreement check.** Flag scenes where everyone agrees, and replies that only restate the previous line.
6. **Taste check.** Flag stated theme, greeting-card lines, mirrored "X as A, Y as B" pairs, stock props, jokes that explain themselves, and words from the style guide's avoid list.
7. **Cut test.** Name the lines that could be deleted with nothing lost.

## Output
Write `docs/audits/<feature>.md` with a `PASS` or `BLOCKED` verdict and file:line notes for the writer. Don't rewrite the creative work yourself. Block when lint fails, a spoiler leaks, or the blind test attributes fewer than seven of ten lines.
