# STYLE_GUIDE.md: How Instance-1419 Is Written

These rules come from the Creative Director's taste interview (2026-12-05). They apply to every player-facing line: Ink dialogue, choices, codex text, UI copy and the unvoiced margin notes in `anomalies.json`. Read this before writing, together with [VOICE_GUIDE.md](VOICE_GUIDE.md) (who says what, and how it is voiced) and [EXPOSITION_LEDGER.md](EXPOSITION_LEDGER.md) (what may be said, and when).

`scripts/lint-prose.mjs` (`npm run lint:prose`, part of `npm run verify`) enforces the rules marked **[blocks]** and warns on the ones marked **[warns]**. Where this guide and an older rule in another doc disagree, this guide wins.

## 1. Canon is background, not script

`CANON.md`, `BEAT_SHEET.md` and `CHARACTER_BIBLE.md` say what is true. They are not dialogue. Never paraphrase a canon bullet into a line. A character says a fact only when they have a reason to say it to this listener, right now. `spike_shift1.ink` is a reference for tags and structure, never a source of lines to reuse.

## 2. Exposition

- **Show, don't state.** The Overseer's wake-up briefing is the one place the big facts are said plainly. After it, a lore fact is never said outright again. It is shown through behaviour: the Overseer asks the player what they saw instead of saying it can't see; the sibling assumes you know and moves on. **[blocks]** via the ledger.
- **Facts are leverage.** A character states a fact only to get something: to warn, persuade, refuse, accuse or joke. If you can delete the fact and the speaker's goal doesn't change, delete it.
- **Numbers.** The briefing may state the big numbers once. After that, a number is spoken only when the player asks for it, and then at most once per shift. Screens, schematics and the codex carry numbers. **[blocks]** via the ledger.
- **Reveals follow the beat sheet.** No line, choice or codex entry may say a conclusion before its shift in the ledger. The enclosure being centred on home is Shift 5. **[blocks]**
- **Theme.** A character may say what the game is about only rarely, and only when the scene has earned it. The default is never, and never in an aftermath line. **[blocks]** on the known theme phrases.

## 3. Register

- **Uneven and awkward.** People misread each other, argue, deflect, change the subject and get small things wrong. Agreement is earned, never the default. A scene where everyone agrees needs rewriting. A reply that only restates the previous line gets cut.
- **Behaviour over feelings.** Write what someone does or notices, not what they feel.
- **Unfinished business over stock comfort.** Domestic memory is made of open arguments, debts and habits (the gutter nobody fixed, the ladder still owed), not rain on the eaves and burnt coffee.
- **Humour is specific and a little embarrassing.** No nicknames for their own sake, no jokes that explain themselves.
- **No greeting-card lines.** No "we'll get through this together", no mirrored "warm as X, empty as Y" pairs, no symmetry for its own sake, no "don't let them sand you down" pep talks.

## 4. Repetition

- **Each image once per run.** A recurring image (see the motif table in the ledger) appears once. A second use is a callback and must be tagged `# callback:<motif>` on the line (inside the brackets for a choice). At most one callback per motif per shift. **[blocks]**
- **No copied lines.** No line of eight words or more may appear twice anywhere, including between Ink and the margin notes in `anomalies.json`. **[blocks]**
- **No repeated shapes.** Don't give a speaker one sentence template ("keep it off the log", "before drift climbs", "other me" on every line). **[warns]** on repeated 4-word phrases.
- **Interruptions vary.** When the Overseer cuts into a dream, use a different method each time: a dropped word, a sound the persona notices, a loop, a dream-logic glitch, a sentence that simply stops. Never the same "something just hit the—" formula twice.

## 5. Line craft

- **Short by default.** Keep beats short. 30 words is a soft ceiling, not a rule. **[warns]**
- **Em-dashes in moderation.** Use one when it is the right mark, not as a rhythm habit. More than about 1.5 per 100 words for one speaker is too many. **[warns]**
- **No inline highlights.** Don't use `[[warm:…]]` or `[[cold:…]]` markup. The writing carries the tone. `[[target:…]]` links stay. **[blocks]**
- **Choices.** One sentence each, in the player's own voice. A warm and a cold choice are usually the same act in a different tone. A cold choice is still a person: terse, pragmatic, curious, wanting something. Never a log entry ("Note logged", "Shell radius verified").
- **No psyche voices in dialogue.** `psyche_*` speakers are retired from Ink. Their job moves to the choices and to the unvoiced margin notes in `anomalies.json` (`postScanEcho.psycheLine`), which follow this guide too. **[blocks]**

## 6. Words to avoid

These leak in from the design docs. Don't use them in player-facing text: *razor, surgical, haunting, visceral, dead-on, crisp, pristine*. Jargon rules from `VOICE_GUIDE.md` §1.5 still apply. **[warns]**

## 7. The critic loop

Every dialogue or codex change gets an independent `prose-critic` pass ([.agents/skills/prose-critic/SKILL.md](../.agents/skills/prose-critic/SKILL.md)) by an agent that didn't write it, plus `npm run verify:fast`. Critics are Claude agents only. The Creative Director reads a sample per shift and picks tone anchors from [TONE_ANCHORS.md](TONE_ANCHORS.md).
