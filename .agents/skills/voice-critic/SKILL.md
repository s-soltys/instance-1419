---
name: voice-critic
description: Independent read-only Audio & Voice Consistency Critic for Instance-1419 generated MP3 lines and cast anchors.
---

# Skill: Voice Critic (`voice-critic`, Read-Only)

Run after **every** `npm run generate:voices` synthesis pass before presenting a shift or opening a PR to `main`. Never edit audio or `.ink` files directly—output `{pass: boolean, issues: [{lineId, speaker, severity, tags, detail}]}` (or a line-referenced regeneration ticket list).

## 6-Point Voice QA Rubric (`docs/VOICE_GUIDE.md` §1.6 & §3)
1. **Deterministic Gate First:** Run `npm run audit:voices:strict` to verify 1-biological-anchor architecture, committed `assets/voice-anchors/` SHA locks, `24 kHz / <=72 kbps` mono MP3 parity, `-17 ± 2.2 LUFS` bounds, internal pauses `<= 1.35 s`, zero non-speech tail hallucinations, zero cross-emotion centroid swaps, and Parakeet punctuation/question alignment.
2. **Direct Listening Verification (`read_file` on `.mp3`):** Actually listen to each speaker's locked anchor in `assets/voice-anchors/`, every newly generated clip that carried any QA warning or retry, and a cross-scene sample (at least 15% of newly synthesized lines, plus 100% of `clipped`/`fractured`/interrupt `—` lines).
3. **Single-Identity & Accent Lock:** Every emotion (`warm`, `dry`, `joking`, `clipped`, `tender`, `fractured`, `measured`, `blunt`, `audit`) for a character must unmistakably be the **same biological person** and accent as their committed primary anchor—zero voice actor swaps.
4. **Natural Inflection & Clause Boundaries:** Verify question contours (`?` rises naturally), sentence breaks (zero swallowed periods, word migration across stops, or unprompted mid-clause periods), and understated Cast 2 tone (zero shouting, melodrama, or breathy ASMR).
5. **Pronunciation & Cut-Off Cleanliness:** Verify numbers, catalog designations (`Cluster J1419-A`, `M57`, `Probe 1420`), and clean mid-sentence `—` cutoffs with zero hallucinated trailing syllables or non-speech tail drones.
6. **HTML Review Pack Parity:** Confirm `npm run export:review` (`artifacts/shift_review.html`) displays 0 unresolved flagged-audio errors before handing off to the Creative Director.
