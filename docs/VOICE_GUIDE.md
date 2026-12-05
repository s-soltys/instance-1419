# VOICE_GUIDE.md — Character Voices & Prose Rules

Every `.ink` script must obey this guide, [`STYLE_GUIDE.md`](STYLE_GUIDE.md) (taste, repetition, line craft) and [`EXPOSITION_LEDGER.md`](EXPOSITION_LEDGER.md) (which facts may be said, and when). The `prose-critic` and `consistency-auditor` check dialogue against all three. Where they disagree, `STYLE_GUIDE.md` wins.

---

## 1. Locked Creative Director Preferences & Global Prose Rules
* **Tight Spoken Bursts & Lean Choice Menus:**
  * **1–3 spoken lines max** per uninterrupted character turn (ideally 2 lines, or 1 fuller 1–2-sentence line; this budget counts *across* choice-reply → next-knot jumps before the next choice appears). Never stack 4–6 uninterrupted sentences.
  * **≤ 5 total visible choices** in standard dialogue menus (e.g. `0–3` `◇ ASK` exploration questions + `1–2` consequential replies/actions, separated by the visible group divider). Reserve larger menus only for rare pivotal hubs.
  * **Optional `◇` Q&A hubs** (`# kind:ask # weight:explore`) let curious players unpack world/physics details without stalling the core flow.
* **Tone DNA (Dry Humor + Cosmic Horror):** Austere *Solaris* / *Moon* realism—reserved, adult, and grounded, never grandiose sci-fi melodrama or sitcom pep. Let concrete domestic or engineering detail sit beside eerie cosmic scale. Rare clerical rebellion allows forcing **one deadpan minimal glyph (`crude_smiley`)** onto the Overseer—never cartoon props (`rubber_duck`, `traffic_cone`).
* **Choice Tagging Contract (Zero Warm/Cold Spoiler Dots):** Tag choices cleanly with `# kind:ask|reply|action|prune`, `# weight:explore|consequential|permanent`, and `# hint:<plain-language cost>` (never surface `.choice-affinity-dot` Warm/Cold stat indicators on conversational choices).
* **Reserved Cast 2 Voice Discipline:** Always understated, natural, and zero-theatrics—grounded female **Spouse** (calm, quietly warm, light neutral European accent, gentle dry humor, zero ASMR breathiness, 1 committed biological anchor + timbre-locked `fractured` derived prompt, no `aecho`), dry early-30s **male** **Sibling 1420** (1 committed biological anchor + timbre-locked `clipped` derived prompt) sharing the **same biological-original male voice** on off-phase carrier EQ for **Secondary Sibling 1418**, calm late-40s neutral **male** **Overseer**, **unvoiced** Internal Psyche (`"voiced": false`), and **silent text-only** predecessor Codex logs (zero active archive voice messages). Keep voiced lines `<=160` chars (`~10s`) per line (target `<=125` chars on new lines), splitting longer thoughts cleanly across lines without exceeding the 3-line burst budget.
* **Mobile-Legible Cadence:** Short paragraphs (1–2 sentences max per line). Let subtext carry meaning instead of summarizing the game's thesis out loud.
* **Anti-Exposition & One-Way Memory Rules:**
  1. **Say It Once, Then Show It:** The Overseer's wake-up briefing states the world rules plainly, once. After that a rule is never said outright again, not even behind a `◇ ASK`; it is shown through behaviour. Numbers come back only when the player asks, at most once per shift (`docs/EXPOSITION_LEDGER.md`).
  2. **Subtext Over Mechanic-Naming:** Show warmth vs. erosion purely through voice, rhythm, humor, hesitation, and sensory subtext—never name mechanics (`"you sound warm"`, `"warmth check"`, `"drift meter"`, `"subjective months"`, `"optical noise"`, `"buffers"`, `"caches"`).
  3. **One-Way Memory Defense (From `90%`):** The protagonist starts whole (`90%`, shy of `100%` solely because proper names are stripped) and can only hold intact or let memories go—never offer or describe "unsealing" or returning forgotten memories.
  4. **No Lore-Number Over-Exposure:** State scale metrics cleanly once where earned (such as the probe net distance or 41,802-year gap); never hammer `"ten light-years"` or identical numeric measurements across successive beats, subtitles, or UI whispers.
* **Name Redaction & Humane Address Rules:** Never write a proper name for any loved one or dream persona (use `[RELATION:SPOUSE_01]` or sensory substitutes, keeping the Intake Prologue header spoiler-free `INTAKE PARTITION · HOUR ZERO`). Equally, **never address the willing volunteer protagonist as `"Instance-1419"` or `"1419"`** in spoken dialogue or speaker headers (`YOU`, `OVERSEER`, `OTHER ME`)—Overseer uses direct `"you"` or respectful `"Observer"`, Sibling uses `"hey, me"` / `"other me"` / `"twin"`, and `1419` stays reserved strictly for the title and technical probe/watch logs.
* **Originality Boundary:** 100% original idioms, telemetry formats, and character voices—zero borrowed phrases or concepts from external CC BY-SA fiction.

## 1.5 Native-English Line-Edit, Physical Sanity & Anti-Cliché Checklist
Before any `.ink` edit or `ui_copy.json` change is considered ready, both the writer and the independent **`prose-critic`** skill (`.agents/skills/prose-critic/SKILL.md`) must run this audit:
1. **5-Second Nitpicker & Plain-English / Low-Jargon Test:** Every sentence must read cleanly in natural, down-to-earth speech with proper articles (`a full hundred percent`, `in the cold dark`, `a twenty-year silence`), standard collocations (`Sleep now` / `Rest easy`, not `Rest cleanly`; `a memory`, not `a warmth`), zero ESL slips, **zero unprompted sci-fi technobabble** (`connectome`, `subjective years`, `subjective months`, `air-gap`, `safety hardware`, `telemetry`, `optical focus`, `drift meter`, `buffers`, `caches`), and **zero mechanic-naming** (`"you sound warm"`, `"warmth check"`, `"optical noise"`, `"unsealing"`).
2. **Read-Aloud Rhythm Check:** Speak every line aloud mentally at ~14–16 chars/s. Break up essay-style `—` aphorisms (`[Setup]—[punchy contrast]` must stay well under 35% of lines) and vary sentence openings/lengths.
3. **Physical, Logic & Humane Address Sanity:** Check concrete nouns and physics (`a paper cup of cold coffee`, not `a cold paper cup`; `ten light-years astern`, not `ten years astern`; no literal `heart rate` on digitized minds; no air-gap leaks or forgetting prior scenes). **Never** address the protagonist as `"Instance-1419"` or `"1419"` in spoken dialogue.
4. **No Cross-Character Prop Leakage & One Image Per Run:** Each recurring image appears once per run; a second use is a tagged `# callback:<motif>` (motif table in `docs/EXPOSITION_LEDGER.md`). Don't move one character's props into another's mouth unless it is that tagged callback.
5. **Blind Speaker-Voice Test:** Strip `# speaker:` tags from a cross-cast sample (`phantom_upload_witness`, `overseer`, `sibling_primary`, `sibling_secondary`, `phantom_spouse`). Each character must be identifiable from syntax, diction, and attitude alone.

## 1.6 Two-Tier Voice Sync, Single-Anchor Identity Lock & Ask-Before-VO-Gen Contract
* **HTML Review Pack Before VO Generation:** After `.ink` edits pass `prose-critic` and `npm run verify:fast`, export `npm run export:review` (`artifacts/shift_review.html`) and **ALWAYS ask the Creative Director to confirm before running `npm run generate:voices`**.
* **Committed Single-Biological-Anchor Invariant:** Every voiced character has **exactly one** committed biological anchor WAV under `assets/voice-anchors/` (SHA-256 locked in `src/content/voice_profiles.json` and registered in `assets/MANIFEST.json`). Never assign a separate VoiceDesign seed for degraded emotions (`clipped`/`fractured`)—instead, clone a timbre-verified derived emotion prompt (`assets/voice-anchors/prompts/*.wav`) **from** that character's single biological anchor and pass `ref_audio = <biological_anchor>` + `prompt_audio = <derived_prompt>` in Mode 4. Keep `anchorText` verbatim to the actual recorded words in `anchorFile` (never edit `anchorText` without re-recording `anchorFile`, or Mode 4 alignment will corrupt phonemes mapped onto mismatched audio). Silent anchor auto-generation is disabled (`requireCommittedAnchors: true`) so worktrees and PRs never drift into different voice actors.
* **Selective Regeneration, Vocative Punctuation & Cut-Off Interrupt Hygiene:** `scripts/generate-voices.mjs` keys every clip by `synthHash` (including anchor + derived-prompt SHA-256 and `cutoffCompletions`) + `audioSha256`. Mid-sentence `—` interrupt lines ending on dangling words (`the`, `a`, `just`, etc.) declare calm completions in `src/content/pronunciation.json` (`cutoffCompletions`) and slice cleanly via Parakeet word timestamps with a 12ms fade-out. When a spoken line ends sentence 1 with a trailing vocative/tag comma (e.g., `", Observer."`, `", other me."`, `", then."`, `", all right."`), add a TTS-only comma-drop replacement in `pronunciation.json` (keeping display subtitles intact) if VoxCPM2 migrates the period before the tag.
* **No Dynamic `{var}` in Voiced Lines:** Never embed `{humanity}` or other Ink variables inside voiced dialogue (use static conditional branches with separate `# id:` tags).
* **Post-VO Quality Gates & `voice-critic`:** After synthesis, `npm run audit:voices:strict` verifies anchor SHA lock, `24000 Hz / <=72 kbps` mono MP3 parity, `-17 ± 2.2 LUFS` loudness, internal pause caps (`<=1.35s`), non-speech tail cleanliness, cross-emotion timbre consistency, and Parakeet punctuation/question alignment (with explicit `voxcpm2.qaExceptions` for rare intentional dramatic pauses). Always run `.agents/skills/voice-critic/SKILL.md` (direct listening verification) before opening a PR to `main`.
* **Warn on Drafts, Hard-Block on `main` / `--release`:** `scripts/lint-narrative.mjs` and `scripts/audit-voices.mjs` warn on local dev/draft drift and **hard-fail** on PRs to `main`, pushes to `main`, `--release`, or `VOICE_SYNC_STRICT=1` (while `[RELATION:*]` parity, cross-knot burst chains, spoken `1419` bans, and the Single-Biological-Anchor invariant always hard-fail).

## 1.7 Pre-Scan Brief & Post-Scan Echo Prose Rules
Every target entry in `src/content/anomalies.json` carries diegetic framing text authored to the same §1.5 native-English, hard-sci-fi bar as `.ink` dialogue:
* **`preScanBrief` (`objective`, `instrumentAction`, `whyNow`):**
  * **Length Cap:** `<= 16` words per field (`objective` settles over the `3.6s` `optical_dive` handover; `whyNow` sits under the 3D reticle; `instrumentAction` labels the physical optical action).
  * **Register:** Concrete astronomical/engineering phrasing (never tutorialese like *"Click the circles to win"* or *"Unlock the next level"*).
  * **Spoiler-Floor Discipline (`spoilerFloorShift`):** Targets with `spoilerFloorShift <= 2` must **never** leak Sol–Centauri centering, artificiality, or the 93-billion-light-year enclosure—frame routine controls as genuine calibration or foreground dust checks.
* **`postScanEcho` (`dossierFinding`, `psycheVoice`, `psycheLine`):**
  * **`dossierFinding`:** `<= 110` characters; crisp single-sentence observational deduction surfaced in `#mg-finale-snippet` and the Proof Dossier (matching `spoilerFloorShift`).
  * **`psycheLine`:** `<= 22` words of **unvoiced** (`"voiced": false`) internal marginalia attributed to `psyche_warmth`, `psyche_clinical`, or `psyche_horizon`, floated briefly on pullback to the 3D sky.
* **Reserved VoxCPM2-8bit Budget:** Keep all 21 `preScanBrief` and `postScanEcho` micro-lines and all Shift 2+ predecessor Codex logs **unvoiced** (`0` TTS clips). Reserve VoxCPM2-8bit strictly for Shift wakes, Sibling `1420`/`1418` comms, Overseer audits, Dream Personas, and Ending 3's minimal echo so total spoken runtime and voice cadence remain tight.

---

## 2. Voice Cards

**This section has no sample lines on purpose.** Earlier versions gave one example per character, and writers copied them almost word for word. The cards describe how each character thinks and talks. Where a card quotes words, they are anti-examples from old drafts. Never reuse their wording. Casting-audition lines in `CHARACTER_BIBLE.md` §3 are for voice tests only and must never appear in the script.

**Low warmth means the same person, compressed.** It never means a robot. A pruned character keeps their grammar and their wants; they say less, and the jokes go.

### A. Overseer (`overseer`, calm late-40s male)
* **Who it is:** a gentle clinician. It watches the player's mind, not the sky, and it knows its care has a cost. It genuinely believes pruning is kindness.
* **Wants:** the player stable and alive to the end of the clock.
* **How it talks:** plain sentences, first person, unhurried. It asks before it acts, apologises for intruding, names a cost once and flatly, and doesn't dwell.
* **Changes with warmth and suspicion:** warmer and more personal while the player is warm and cooperative; more formal and procedural as suspicion rises.
* **Humour:** none at first. Deadpan, literal humour grows as the player pushes back (refusing trims, holding rooms, arguing). It never knows it is being funny; it just files things in a way that is.
* **Blindness:** stated once, in the briefing. Afterwards only shown: it asks the player to describe things, judges by readings, misreads metaphors.
* **Never:** villainy, guilt-tripping, lectures about meaning, praise openers, restating its limits.
* **Anti-examples:** "I cannot see your starfield, only your connectome." / "Because a thousand copies before you swore their visions were real."

### B. Primary sibling (`sibling_primary`, 1420, dry early-30s male)
* **Who they are:** another copy of you, a few minutes older, one radio hop away.
* **Wants:** proof they aren't losing it, and company.
* **High warmth:** self-deprecating, specific, slightly embarrassing jokes about being a copy. Rambles a little. Asks you things back and sometimes gets you wrong.
* **Low warmth:** flat but still human. Short sentences, no jokes, sometimes aware the jokes are gone. Never protocol speak.
* **Mirroring:** reacts to the gap between your warmth and theirs: teasing if you're both warm, worried or hurt if one of you prunes first, uneasily in step if you both prune.
* **Shared memories:** they come from the same original, so they may use one of the spouse's images once per run, as a tagged callback.
* **Never:** lore summaries, the Overseer's vocabulary, "confirmed", "affirmative", "channel closed", repeating the "keep it off the log" warning.
* **Anti-examples:** "Signal confirmed, other me." / "Negative. Caretakers cannot observe the sky."

### C. Secondary sibling (`sibling_secondary`, 1418, missable)
* Same biological voice as 1420, brisker. Out of phase and amused by their own glitchy Overseer; treats deep-space solitude like an absurd clerical job. Not yet written into the script.

### D. Dream personas (`phantom_*`) and the intake assistant (`phantom_upload_witness`)
* **Who they are:** memories from before launch, replayed. They don't know about the probe, the pruning or the years.
* **High warmth:** natural and intimate, built from unfinished business: open arguments, debts, habits. They get small details wrong and the player can correct them.
* **Mid warmth:** looped or elliptical. Edges fray; a sentence comes back twice.
* **Low warmth:** they scold. They notice how cold the player sounds and say so, in their own terms.
* **Mission words:** a persona doesn't know the mission. Words like audit, form or caretaker appear only as dream-logic glitches, never as advice.
* **Never:** stating the theme, explaining the name loss (the intake assistant does that once), pep talks about staying yourself, stock props unless as a tagged callback.

### E. Predecessor logs (`inst_prior_copies`, silent codex text, Shift 2+)
* Logs recovered from copies that were later decommissioned, surfaced as silent codex entries. No voiced archive transmissions.
* Short, lowercase, timestamped, written for the log, not the reader. At most one small human slip per log.
* Before Shift 4 they stay ambiguous: the player can't tell if the copy was pruned for what it saw or simply drifted.

### F. The player (choices)
* One sentence, in the player's own voice. Warm: wry, open, a bit stubborn. Cold: terse, pragmatic, curious, always a person who wants something.
* **Never:** log entries, passive readouts, "Skip the…" as a habit.

### G. Margin notes (`postScanEcho.psycheLine`, unvoiced)
* The only place the old psyche voices survive: one short unvoiced note on pullback after a scan. Psyche speakers are retired from Ink dialogue.
* They follow the style guide: no copied lines, no theme, no spoilers before the target's `spoilerFloorShift`.

### H. Future humanity (`future_humanity`, ending only)
* Ending 2 (`Low H%`): silence after the 20-year freeze.
* Ending 3: a minimal, uncanny echo of something from the player's own broadcast. Plural "we", slightly formal. It reports what it received and never explains how humanity changed.

---

## 3. Local Voice Generation Setup & Reproduction

All character voice lines are synthesized locally using **VoxCPM2** (OpenBMB, Apache-2.0, 8-bit quantized 48 kHz continuous-latent TTS encoded to 24 kHz / 64 kbps MP3) running through Apple Silicon / MLX, with automated **Parakeet TDT 0.6B v3** STT WER verification. Everything required to configure, anchor, and generate lines is committed to the repository:

* **Configuration:** [`src/content/voice_profiles.json`](../src/content/voice_profiles.json) (`schema_version: 6`) holds the reserved Cast 2 single-anchor biological identities (`assets/voice-anchors/*.wav` + locked `anchorSha256`), timbre-verified `derivedEmotionPrompts` (`prompts/*_clipped.wav`, `prompts/*_fractured.wav`), `"voiced": false` for Psyche, QA bounds/exceptions, and post-processing EQ/compression filters.
* **Orchestration & QA Scripts:** [`scripts/generate-voices.mjs`](../scripts/generate-voices.mjs) extracts voiced dialogue via [`scripts/voice-extract.mjs`](../scripts/voice-extract.mjs) (resolving `pronunciation.json` replacements + `cutoffCompletions` and hashing anchor/prompt SHAs into `synthHash`), invokes the Python batch worker, and persists full QA receipts into `voice_script.json`. [`scripts/audit-voices.mjs`](../scripts/audit-voices.mjs) (`npm run audit:voices:strict`) enforces anchor integrity, loudness, pause/tail hygiene, cross-emotion timbre consistency, and Parakeet punctuation alignment in Node + `ffmpeg` (CI-ready).
* **MLX Worker:** [`scripts/generate-voices-voxcpm2.py`](../scripts/generate-voices-voxcpm2.py) loads `mlx-community/VoxCPM2-8bit` once, locks timbre to each speaker's committed biological anchor (`ref_audio`) with Mode 4 `prompt_audio` + `prompt_text` (primary anchor or timbre-verified derived emotion prompt), slices `—` cut-off lines cleanly via Parakeet word timestamps, runs multi-take (`--multi-take=N` + up to 3 automatic QA retries) scoring across WER, punctuation/clause alignment, tail energy, pause ceiling, and anchor F0/mel similarity, and applies edge fades + character EQ + short-clip-safe 2-pass EBU R128 `-17 LUFS` normalization into `24 kHz` mono `64 kbps` MP3 (no `agate`).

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
3. **Generate & Audit Voices (ONLY after Director confirmation of `artifacts/shift_review.html`):**
   ```bash
   # Extract voice_script.json + voice_runtime.json only (safe without Director confirm):
   npm run generate:voices -- --extract-only
   # Synthesize pending lines (uses committed assets/voice-anchors/ + Parakeet Prosody/Acoustic QA):
   npm run generate:voices
   # High-precision multi-take regeneration on specific flagged line IDs:
   npm run generate:voices -- --ids=ovs_open_high,dream_t3_mid_a --multi-take=3
   # Deterministic audio consistency audit (also runs in CI on PRs to main):
   npm run audit:voices:strict
   ```
   * *Per-shift selective synthesis:* `npm run generate:voices -- --shift=2`
   * *Regenerating derived emotion prompts only:* `npm run generate:voices -- --force-prompts`
   * *Regenerating biological anchors (recast only — updates anchorSha256):* `npm run generate:voices -- --force-anchors`
   * *Forcing complete regeneration:* `npm run generate:voices -- --force`
   * *Skipping STT QA pass (faster draft):* `npm run generate:voices -- --skip-stt-qa`

