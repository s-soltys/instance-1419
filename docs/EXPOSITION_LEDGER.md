# EXPOSITION_LEDGER.md: What the Player May Be Told, and When

`CANON.md` lists what is true. This ledger says when a fact may first reach the player, how, and how often. Writers check every line against it, and so does the codex. The machine-readable limits live in `src/content/narrative_rules.json` and are enforced by `scripts/lint-prose.mjs`.

"Briefing" means the Overseer's wake-up (`intro_overseer_wakeup` and the knots it chains through, plus its schematic). It is the one place the big facts are stated plainly. The Creative Director chose to keep it as written.

## Facts

| ID | Fact | Earliest | How it reaches the player | Spoken after the briefing |
| --- | --- | --- | --- | --- |
| F_BLIND | The Overseer cannot see the sky | Briefing | Stated once in the briefing. Afterwards only shown: it asks for descriptions, misreads them, judges by readings, not by sight | Never outright |
| F_YEARS | 41,802 years since upload | Briefing | Briefing line and schematic | Only when asked, at most once per shift |
| F_COPIES | 1,417 prior copies | Briefing | Briefing line and schematic | Only when asked, at most once per shift. Sideways references ("the ones before you") are fine |
| F_DISTANCE | About 10 light-years from Sol–Centauri | Briefing | Briefing, codex, margin notes | Only when asked |
| F_SIBLING_GAP | 1420 is 14 light-minutes away | Briefing | Briefing and codex | Only when asked |
| F_CLOCK | About two years of waking time before drift | Briefing | Briefing, HUD | Only when asked, or when the clock is the argument |
| F_NAMES | Names were stripped before the copy | Prologue | The intake assistant, once; felt in the dream when a name won't come | Never re-explained |
| F_LINE | Something behind the lensing cluster is too straight | Shift 1 | The sibling's hint, then the player's own optics | Fine |
| F_ARTIFICIAL | The seams repeat across the sky and can't be natural | Shift 2 (hint), Shift 3 (confirmed) | Optics and sibling comparison | From those shifts |
| F_PRUNED_WITNESSES | Earlier copies who saw it were pruned for it | Shift 4 | A recovered log from a recent copy | Before Shift 4 it stays ambiguous: pruned for seeing, or just drifted |
| F_OFFCENTER | The enclosure is centred on Sol–Centauri | Shift 5 | The player proves it | Never before Shift 5, in dialogue, choices or codex |
| F_SHELL_SIZE | The enclosure is 93 billion light-years across | Shift 5 | The proof | Never before Shift 5 |
| F_THEME | The message needs a human voice to be recognised | Finale | The ending itself | Rarely, if earned. Never in an aftermath line |
| F_VOLUNTEER | Why the original volunteered | Never | Never | Never (canon hard boundary) |

## Motifs

Each image appears once per run. A second use must be a deliberate callback, tagged `# callback:<motif>` on that line, limited to one per motif per shift. The sibling, who shares the original's memories, may use one of the spouse's images once per run as a tagged callback.

| Motif | First use (Shift 1) |
| --- | --- |
| rain | Intake clinic, first lines |
| coffee / paper cup | Intake clinic, the assistant's cup |
| gutter / ladder | Spouse dream, the unfinished argument |
| weather report | Spouse dream, the warning about sounding flat |
| radiator | Younger-self dream |
| porch light | Not used in Shift 1 |
| scissors | Not used in dialogue in Shift 1 |
| kettle, chipped mug, Tuesday, "sand down your corners", "polite and hollow" | Retired: overused in earlier drafts |
