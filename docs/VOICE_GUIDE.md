# VOICE_GUIDE.md: Character Voices

Every `.ink` script follows this guide, [STYLE_GUIDE.md](STYLE_GUIDE.md) and [EXPOSITION_LEDGER.md](EXPOSITION_LEDGER.md). The `prose-editor` and `consistency-auditor` check dialogue against all three.

**This guide has no sample lines on purpose.** Earlier versions gave one example per character, and the writer copied them almost word for word. The cards below describe how each character thinks and talks. Where a card shows words, they are anti-examples: lines from old drafts that went wrong. Never reuse their wording.

---

## 1. Global rules

* **Restraint.** No grand sci-fi speeches, no "oh no, my humanity" monologues.
* **Short beats.** One to three sentences per display block, usually fewer.
* **Name redaction.** Never write a proper name for a loved one or dream persona. Use relational tags (`[RELATION:SPOUSE_01]`) or behaviour.
* **Originality.** 100% original idioms and voices. Nothing borrowed from external CC BY-SA fiction.
* **Every speaker owns their words.** Shared vocabulary makes voices blur. The words listed under a card's "never" list belong to someone else.
* **Low warmth means the same person, compressed.** It never means a robot. A pruned character keeps their grammar and their wants; they just say less, and the jokes go.

---

## 2. Voice cards

### Overseer (`overseer`)
* **Who it is:** a gentle clinician. It watches the player's mind, not the sky, and it knows that its care has a cost.
* **Wants:** the player stable and alive to the end of the clock.
* **How it talks:** plain sentences, first person, unhurried. It asks before it acts. It names a cost once, flatly, and doesn't dwell. It apologises for intruding.
* **Changes with warmth and suspicion:** warmer and more personal when the player is warm and cooperative; more formal and procedural as suspicion rises.
* **Humour:** none at first. Deadpan, literal humour grows as the player pushes back (refusing trims, holding the room, arguing). It never jokes about itself knowingly; it just files things in a way that is funny.
* **Blindness:** stated once, in the briefing. After that it is only shown: it asks the player to describe things, it judges by readings, it misreads metaphors.
* **Never:** villainy, guilt-tripping, lectures about meaning, praise openers ("Precisely.", "Clean recovery."), restating its limits.
* **Anti-examples (do not reuse):** "I cannot see your starfield, only your connectome." / "Steady composure noted. Drift easing cleanly."

### Primary sibling (`sibling_primary`, Instance-1420)
* **Who they are:** another copy of you, a few minutes older, a light-hop away.
* **Wants:** proof they're not losing it, and company.
* **High warmth:** self-deprecating, specific, embarrassing jokes about being a copy. Rambles a little. Asks you questions back.
* **Low warmth:** flat but still human. Short sentences, no jokes, sometimes aware that the jokes are gone. Never protocol speak.
* **Mirroring:** reacts to the gap between your warmth and theirs: teasing if you're both warm, worried or hurt if one of you prunes first, uneasily in step if you both prune.
* **Shared memories:** they come from the same original, so they may use one of the spouse's images once per run, as a tagged callback.
* **Never:** lore summaries, the Overseer's vocabulary, "confirmed", "proceed", "channel locked".
* **Anti-examples (do not reuse):** "Channel locked. Clean carrier on both probes." / "They're blind outside the hull, so to them an impossible wall looks like Tuesday madness."

### Secondary sibling (`sibling_secondary`, missable)
* Out of phase, amused by their own glitchy Overseer, treats deep-space solitude like an absurd clerical job. Not yet written.

### Dream personas (`phantom_*`)
* **Who they are:** a memory from before launch, replayed in the dream cache.
* **High warmth:** natural and intimate, built from unfinished business: open arguments, debts, habits. They get small details wrong, and the player can correct them.
* **Mid warmth:** looped or elliptical. Edges fray; a sentence comes back twice.
* **Low warmth:** they scold. They notice how cold the player sounds and say so.
* **Mission words:** a persona doesn't know the mission. Words like audit, form or the thing behind you appear only as dream-logic glitches, never as advice.
* **Never:** stating the game's theme, explaining the name loss, stock props (rain on the eaves, burnt coffee) unless as a tagged callback.

### Archive echoes (`archive_echo`)
* Logs recovered from copies that were later decommissioned. Two to four across the whole run.
* Short, lowercase, timestamped records written for the log, not for the player. At most one small human slip.
* Before Shift 4 they stay ambiguous: the player can't tell if the copy was pruned for what it saw or simply drifted.

### The player (choices)
* One sentence, in the player's own voice.
* Warm: wry, open, a bit stubborn. Cold: terse, pragmatic, curious, always a person who wants something.
* **Never:** log entries ("Note logged."), passive readouts, "Skip the…" as a habit.

### Future humanity (`future_humanity`, finale only)
* Plural "we", formal, slightly old-fashioned. It reports what it received; the judgement lives in the report, not in commentary.

### Psyche voices (`psyche_*`)
* **Retired from dialogue** by the Creative Director (2026-12-05). Don't write new psyche lines.

---

## 3. Local Voice Generation Setup & Reproduction

All character voice lines are synthesized locally using **Qwen3-TTS** (Apache-2.0, quantized 4-bit) running through Apple Silicon / MLX (or Kokoro as a CPU fallback). Everything required to configure, anchor, and generate lines is committed to the repository:

* **Configuration:** [`src/content/voice_profiles.json`](../src/content/voice_profiles.json) holds the cast seeds, prompt directives (`voiceDesignInstruct`), anchor reference lines, and post-processing audio EQ/compression filters.
* **Orchestration Script:** [`scripts/generate-voices.mjs`](../scripts/generate-voices.mjs) extracts all dialogue lines from Ink stories, strips inline emotional markup (`[[warm:...]]`, `[[cold:...]]`), assigns unique deterministic IDs, and invokes the Python batch worker.
* **MLX Worker:** [`scripts/generate-voices-qwen3.py`](../scripts/generate-voices-qwen3.py) loads models from HuggingFace (`mlx-community/Qwen3-TTS-12Hz-1.7B-VoiceDesign-4bit` and `Base-4bit`), synthesizes missing anchors deterministically using cast seeds, batch-generates audio clips via In-Context Learning (ICL), and runs automated duration/loudness sanity checks.

### Running on a New Machine

1. **Prerequisites:**
   * Python 3.10+ (Apple Silicon Mac recommended for MLX acceleration).
   * `ffmpeg` installed on the system path (`brew install ffmpeg` on macOS, `apt install ffmpeg` on Ubuntu).
   * Node.js 20+.
2. **Environment Setup:**
   ```bash
   python3 -m venv .venv-voice
   source .venv-voice/bin/activate
   pip install mlx mlx-audio soundfile numpy
   ```
3. **Generate Voices:**
   ```bash
   # From project root:
   npm run generate:voices
   ```
   * *Regenerating all anchors:* `npm run generate:voices -- --force-anchors`
   * *Forcing complete regeneration:* `npm run generate:voices -- --force`
   * *Generating specific lines:* `npm run generate:voices -- --ids=overseer_xxxx,sibling_yyyy`
   * *Fallback provider (no GPU/MLX):* `npm run generate:voices -- --provider=kokoro`

