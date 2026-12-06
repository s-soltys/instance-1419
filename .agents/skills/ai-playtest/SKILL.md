---
name: ai-playtest
description: Hand a full first-time playthrough of Instance-1419 to a headless Claude Code agent pinned to Claude Haiku (via Playwright MCP) that records video and writes tagged notes, then verify its claims against code and canon and report usefulness. Use for cold-read story comprehension and surface UX/copy bugs, not for minigame balance or audio.
---

# Skill: AI Playtest (`ai-playtest`)

A separate headless Claude Code agent, pinned to **Claude Haiku** (`claude-haiku-5-5`) for cost, plays the game in headless Chromium the way a first-time player would. It records a video and writes `notes.md`. Then you, the orchestrating Claude, **verify every claim** before anyone acts on it.

## When to Use
- After a shift's text is rewritten, to check whether exposition lands for a cold reader (comprehension checkpoints).
- Before a human playtest wave, to catch cheap surface issues (stale copy, console errors, unclear prompts) first.
- Not for minigame balance, audio/VO quality, or canon checks. The agent can't hear, and it doesn't know the canon.

## Prerequisites
- `claude` (Claude Code CLI), signed in. Smoke-test it with `claude -p --model claude-haiku-5-5 "Reply PONG"`.
- `npx` (Playwright MCP is fetched as `@playwright/mcp@latest`), plus Playwright's Chromium in `~/Library/Caches/ms-playwright`.
- Optional: `ffmpeg`, which converts the large `.webm` into `playtest_4x.mp4` and `playtest_full.mp4`.
- A build with Director tooling, so that `?dev=1` exposes `window.__i1419`. The Pages deploy (`npm run build`) has it, and so does `npm run dev`. Release builds strip it (`scripts/check-release-bundle.mjs`).

## Haiku Only (Hard Rule, Cost)
The playtester must run on Haiku, never on a pricier model. `run.sh` enforces this, so don't work around it:
- `--model` is passed explicitly, and the script refuses anything that isn't `claude-haiku-*`.
- The playtester is defined as an agent (`agents.json`, written per run) whose `model` is also Haiku, and `CLAUDE_CODE_SUBAGENT_MODEL` is set to Haiku.
- No `--fallback-model` is passed, and the `Agent`/`Task` tools are disallowed, so it can't spawn a subagent on another model.
- `--max-budget-usd` caps spend (default `$5`, `--budget` to change).
- After the run, `stats.py` audits every model in `transcript.jsonl`. Any non-Haiku turn writes `MODEL_CHECK=FAIL` to `stats.txt` and the script exits 3. Report that to the Director.
- Never run the playthrough yourself in your own session or through a subagent on your own model. Always go through `run.sh`.

## Run
```bash
.agents/skills/ai-playtest/run.sh                       # live site, Prologue + Shift 1, 40 min cap
.agents/skills/ai-playtest/run.sh --url "http://localhost:5173/?dev=1" --cap 30 --mg-stage 3
.agents/skills/ai-playtest/run.sh --budget 3 --scope "Shift 1 from the Overseer briefing only"
```
- Outputs go to `~/ai-playtest/runs/<timestamp>/`: `notes.md`, `transcript.jsonl`, `stats.txt`, `mem.log`, `video/*.webm`, mp4 copies, and `out/` (the agent's screenshots and snapshots).
- Run it in the background. People can follow `notes.md` and `mem.log` live, while the video only appears once the browser closes.
- **Memory (8 GB M1):** headless WebGL plus the agent uses about 1 GB. The runner sends SIGSTOP to the browser and agent when free memory drops below 10%, and resumes above 20%. When another heavy job (such as voice generation) is running, tell the Director about the risk before starting. Never run from the main working copy while another thread is using it, so use a separate clone or the live URL.
- Permissions: only Playwright MCP tools and `Read`/`Write`/`Edit` in the run dir are allowed (`--permission-mode acceptEdits`); `Bash`, web tools and subagents are denied. If a needed tool is denied, check `permission_denials` in the transcript's `result` line and ask the Director. Don't edit the user's Claude Code settings yourself.

## The dev playtest console (`window.__i1419`, dev builds only)
Defined in `src/dev/playtestConsole.ts` and installed by the Director Overlay chunk.
- `status()`: mode, shift, H%, decoded targets and grades, and the live instrument (`stage`, `stageCount`, `stageProgress` 0..1, `briefingHold`).
- `solveStage()` / `solveMinigame()`: finish the live instrument through its `SolvabilityHarness` (the real win predicate and the normal completion path, so the story continues). They are refused while the instrument brief holds input.
- `jump(stage)`: Shift 1 checkpoints (`prologue`, `title`, `scan_target_1`, `scan_target_calib2`, `mg_1_done`, `scan_target_2`, `mg_2_done`, `complete`).

The prompt (`PROMPT.md`) has the agent play each minigame stage honestly for `--mg-stage` minutes and record its best `stageProgress`. Only then may it call `solveStage()`, logging an `[ASSIST]` entry. So assists measure difficulty instead of hiding it.

## After the Run: Verify, Then Report
1. **Read `notes.md` end to end**, then skim the 4x video around each `[BUG]` and `[ASSIST]` timestamp.
2. **Check every `[BUG]` against the code** (`grep` the quoted on-screen text in `src/` and `src/content/`), and label it confirmed, plausible, or agent misplay. In the first run, the agent called PRM-09 Pass III "a progression wall". In fact it had brute-forced element combos with the Doppler rail at zero, which can never lock. Its complaint about weak feedback was still worth a human look.
3. **Check every `[NUMBERS]` entry against `docs/CANON.md` / `docs/EXPOSITION_LEDGER.md`.** The agent repeats lore without noticing contradictions. For example, it quoted "WARMTH BASELINE 70%" from `WakeupBriefingCanvas.ts`, while the Prologue settles at 90%.
4. **Compare the comprehension checkpoints with the `.ink` script**, separating natural misreadings from real exposition gaps. This is where the technique is strongest.
5. **Treat `[GOOD]`/`[PACING]` as a sounding board, not player data.** The agent reads text through snapshots, with no audio and no real time pressure.
6. **Write the report as a Claude Doc** with: verdict, run stats (time, coverage, tool calls, tokens, cost, assists), a table of findings vs. verification, what it missed, comprehension vs. script, and file locations. Send the 4x video and `notes.md` to the Director.
7. **Don't act on findings** (fixes, PRs, issues) until the Director chooses which to take. Bugs found here still follow the normal factory cadence (`AGENTS.md` §4).

## Known Limits (from the 2026-12-05 run, then on OpenCode + DeepSeek: 34 min, about 40% of Shift 1)
- Headless with no audio, so VO, music and mix can't be tested.
- One stuck screen can end coverage. The console safety net exists for this reason, so keep `--mg-stage` at 3 to 5 minutes.
- It does not know the canon, so lore errors pass unless they are quoted in `[NUMBERS]`.
- One run is one sample. For decisions, do two runs with different choices, and trust the issues that repeat.
