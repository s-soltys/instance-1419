# STYLE_GUIDE.md: How Instance-1419 Is Written

These rules come from the Creative Director's taste interview (2026-12-05). They apply to every player-facing line: Ink dialogue, choices, codex text, UI copy. Read this before writing, together with [VOICE_GUIDE.md](VOICE_GUIDE.md) (who says what) and [EXPOSITION_LEDGER.md](EXPOSITION_LEDGER.md) (what may be said when).

`scripts/lint-prose.mjs` enforces the rules marked **[blocks]** and warns on the ones marked **[warns]**.

## 1. Canon is background, not script

CANON.md and BEAT_SHEET.md tell you what is true. They are not dialogue. Never paraphrase a canon bullet into a line. A character says a fact only when they have a reason to say it to this listener, right now.

## 2. Exposition

- **Show, don't state.** After the opening briefing, a lore fact is never said outright again. Characters reveal it through behaviour. For example, the Overseer asks the player to describe what they saw. It never says it is blind.
- **Facts are leverage.** A character states a fact only to get something: to warn, persuade, refuse, accuse or joke. If you can delete the fact and the speaker's goal doesn't change, delete it.
- **Numbers.** The opening briefing may state the big numbers once. After that, a number is spoken only when someone asks for it, and then at most once per shift. Screens, schematics and the codex carry numbers. **[blocks]** via the ledger's limits.
- **Reveals follow the beat sheet.** No line, choice or codex entry may say a conclusion before its shift in the ledger. In particular, the enclosure being centred on home is Shift 5. **[blocks]** via banned phrases.
- **Theme.** A character may say what the game is about only rarely, and only when the scene has earned it. The default is never. One such line per shift at most, and never in the aftermath of a choice. **[blocks]** on the known theme phrases.

## 3. Register

- **Uneven and awkward.** People misread each other, argue, deflect, change the subject and get small things wrong. Agreement is earned, never the default. A scene where everyone agrees needs rewriting.
- **Behaviour over feelings.** Write what someone does or notices, not what they feel. "You signed it the same morning you fixed the toaster" beats "I'm scared for you".
- **Unfinished business over stock comfort.** Domestic memory is made of open arguments, debts and habits (the gutter nobody fixed, the ladder still owed), not rain on the eaves and burnt coffee.
- **Humour is specific and a little embarrassing.** No nicknames for their own sake, no jokes that explain themselves, no "Tuesday madness".
- **No greeting-card lines.** No "we'll get through this together", no mirrored "warm as X, empty as Y" pairs, no symmetry for its own sake.

## 4. Repetition

- **Each image once per run.** A recurring image (coffee, rain, the porch light, scissors, the kettle, the gutter, the ladder, the weather report) appears once. Using it again is a callback, and must be tagged `# callback:<motif>` on the line. Callbacks are rare: at most one per motif per shift. **[blocks]**
- **No copied lines.** No line of eight words or more may appear twice anywhere in the Ink. **[blocks]**
- **No repeated shapes.** Don't give a speaker one sentence template ("I cannot see X, only Y", "Precisely.", "before drift climbs"). Vary how people open and close. **[warns]** on repeated 4-word phrases.
- **Interruptions vary.** When the Overseer cuts into a dream, use a different method each time: a dropped word, a sound the spouse notices, a loop, a dream-logic glitch, an instruction cut off. Never the same "—wait, …—" formula twice.

## 5. Line craft

- **Short by default.** Keep beats short. 30 words is a soft ceiling. **[warns]**
- **Em-dashes in moderation.** Use one when it's the right mark, not as a rhythm habit. More than about 1.5 per 100 words for a speaker is too many. **[warns]**
- **No inline highlights.** Don't use `[[warm:…]]` or `[[cold:…]]` markup. The writing carries the tone. **[blocks]**
- **Choices.** One sentence each, in the player's own voice. Warm and cold choices may be the same act in a different tone. A cold choice is still a person: curious, terse, pragmatic, never a log entry ("Note logged", "Shell radius verified").
- **No psyche voices.** `psyche_warmth`, `psyche_clinical` and `psyche_horizon` are retired from dialogue. **[blocks]**

## 6. Words to avoid

These leak in from the design docs. Don't use them in player-facing text: *razor, surgical, haunting, visceral, dead-on, crisp, pristine, connectome* (outside the Overseer's briefing and the codex), *telemetry* (outside system logs). **[warns]**

## 7. The critic loop

Every dialogue change gets a `prose-editor` pass ([.agents/skills/prose-editor/SKILL.md](../.agents/skills/prose-editor/SKILL.md)) by an agent that didn't write it, plus `npm run verify`. The Creative Director reads a sample per shift. Tone anchor scenes, once picked, live in [TONE_ANCHORS.md](TONE_ANCHORS.md).
