---
name: prose-critic
description: Independent read-only Native-English Prose & Voice Critic for Instance-1419 .ink scripts and player-facing copy (ui_copy.json, codex.json, minigames.json).
---

# Skill: Prose Critic (`prose-critic`, Read-Only)

Run after **every** `.ink` or `ui_copy.json` / `codex.json` / `minigames.json` edit. Never edit creative files directly—output `{pass: boolean, issues: [{file, line, severity, fix}]}` (or a line-referenced ticket list).

## 11-Point Audit Rubric (`docs/VOICE_GUIDE.md` §1 & §1.5)
1. **Plain Down-to-Earth Speech:** Natural English articles, standard collocations (`Sleep now`, `a memory`), zero ESL slips or telegraphese.
2. **Zero Unprompted Sci-Fi Jargon:** Flag technobabble (`connectome`, `subjective years`, `subjective months`, `air-gap`, `safety hardware`, `telemetry`, `optical focus`, `drift meter`, `buffers`, `caches`) in spoken lines.
3. **Zero `Instance-1419` Spoken Address:** Flag addressing the protagonist as `"Instance-1419"` or `"1419"` in dialogue (`1419` is valid only for title/probe/cluster IDs).
4. **Physical & Material Logic:** Concrete nouns and physics must make sense (`a paper cup of cold coffee`, `ten light-years astern`, no heart-rate claims on uploads, no air-gap leaks).
5. **1–3-Line Burst Budget:** Uninterrupted spoken turns must stay `1–3` lines max **even across `->` knot jumps** before a choice appears.
6. **Lean Menus & Rich `◇ ASK` Hubs:** Standard menus `<=5` choices with meaningful `◇ ASK` exploration depth where world/situation unpacks naturally.
7. **Speaker Separation & Zero Prop Leakage:** Strip `# speaker:` tags—each voice must read distinctly by rhythm/diction without borrowing another role's domestic props.
8. **Rhythm & Em-Dash Check:** Spoken `<=160` chars/line, varied openings, em-dash lines well under `35%`.
9. **State World Rules Once:** Flag repeated mandatory exposition of already-established world rules (like Overseer sky-blindness); reminders belong only inside optional `◇ ASK` questions.
10. **Subtext Over Mechanic-Naming:** Warmth vs. coldness must show through voice, rhythm, humor, hesitation, and sensory subtext—flag `"you sound warm"`, `"warmth check"`, `"optical noise"`, `"drift meter"`, `"buffers"`, `"caches"`, or `"subjective months"`.
11. **One-Way Memory Defense:** Starting from `90%`, never offer or describe `"unsealing"` or returning forgotten memories.
