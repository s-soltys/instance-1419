# EXPOSITION_LEDGER.md: What the Player May Be Told, and When

CANON.md lists what is true. This ledger says when a fact may first reach the player, how, and how often. Writers check every line against it. The codex follows the same gates. The machine-readable limits live in `src/content/narrative_rules.json` and are enforced by `scripts/lint-prose.mjs`.

"Briefing" means the opening Overseer wake-up (`intro_overseer_wakeup` and its UI schematic). It is the one place the big facts are stated plainly.

## Facts

| ID | Fact | Earliest | How it reaches the player | Spoken after the briefing |
| --- | --- | --- | --- | --- |
| F_BLIND | The Overseer cannot see the sky | Briefing | Stated once in the briefing. Afterwards only shown: it asks for descriptions, misreads them, judges the player by readings, not by what they saw | Never outright |
| F_YEARS | 41,802 years since upload | Briefing | Briefing line and schematic | Only when asked, at most once per shift |
| F_COPIES | 1,417 prior copies | Briefing | Briefing line and schematic | Only when asked, at most once per shift. Sideways references ("the ones before you") are fine |
| F_DISTANCE | About 10 light-years from Sol–Centauri | Briefing | Briefing and codex | Only when asked |
| F_SIBLING_GAP | 1420 is 14 light-minutes away | Briefing | Briefing and codex | Only when asked |
| F_CLOCK | About two subjective years before drift | Briefing | Briefing, HUD | Only when asked or when the clock is the argument |
| F_NAMES | Names were compressed before launch | Briefing | Briefing; felt in the dream when the name won't come | Never re-explained |
| F_LINE | Something behind the lensing cluster is too straight | Shift 1 | Sibling's hint, the player's own optics | Fine |
| F_ARTIFICIAL | The seams repeat across the sky and can't be natural | Shift 2 (hint), Shift 3 (confirmed) | Optics and sibling comparison | From those shifts |
| F_PRUNED_WITNESSES | Earlier copies who saw it were pruned for it | Shift 4 | Archive fragment from a recent copy | Before Shift 4 it stays ambiguous: maybe pruned for seeing, maybe just drifted |
| F_OFFCENTER | The enclosure is centred on Sol–Centauri | Shift 5 | The player proves it | Never before Shift 5, in dialogue, choices or codex |
| F_SHELL_SIZE | The enclosure is 93 billion light-years across | Shift 5 | The proof | Never before Shift 5 |
| F_THEME | The signal needs a human register to be recognised | Finale | The ending itself | Rarely, if earned. Never in an aftermath line |
| F_VOLUNTEER | Why the original volunteered | Never | Never | Never (canon hard boundary) |

## Motifs

Each image appears once per run. A second use must be a deliberate callback, tagged `# callback:<motif>` on that line, and is limited to one per motif per shift.

| Motif | First use (Shift 1) |
| --- | --- |
| coffee | Kitchen prologue opening |
| rain | Kitchen prologue choice |
| gutter / ladder | Kitchen prologue (the unfinished argument) |
| weather report | Spouse's promise in the prologue |
| porch light | Sibling's first sign-off |
| scissors / trimming threats | Not used in Shift 1 |
| kettle, chipped mug, far-off look, sleepyhead | Retired: overused in earlier drafts |
