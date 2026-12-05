"""Harness 4.0 Shift Factory workflow (1 shift at a time).

Executes under Antigravity `run_workflow`:
  - `args.get("shift", 2)`: target shift number (2..6)
  - Drafts disjoint `.ink` files in `workspace="inherit"` with `model="pro"`
  - Runs parallel read-only `prose-critic` + `consistency-auditor`
  - Retries failing files once, then returns structured Director handoff summary
"""

import json
from pathlib import Path

ROOT = Path(WORKSPACES[0]) if "WORKSPACES" in globals() and WORKSPACES else Path.cwd()
SHIFTS_PATH = ROOT / "src" / "content" / "shifts.json"
ANOMALIES_PATH = ROOT / "src" / "content" / "anomalies.json"
CHARACTERS_PATH = ROOT / "src" / "content" / "characters.json"

shift_num = int(args.get("shift", 2))

shifts_data = json.loads(SHIFTS_PATH.read_text(encoding="utf-8"))
anomalies_data = json.loads(ANOMALIES_PATH.read_text(encoding="utf-8"))
characters_data = json.loads(CHARACTERS_PATH.read_text(encoding="utf-8"))
anomalies_by_id = {a["id"]: a for a in anomalies_data.get("anomalies", [])}
dream_postures_summary = json.dumps(
    {
        cid: ["base", *cdef.get("postureVariants", [])]
        for cid, cdef in characters_data.get("characters", {}).items()
        if cdef.get("role") == "dream_persona"
    },
    indent=2,
)

shift_def = next((s for s in shifts_data.get("shifts", []) if s.get("shift") == shift_num), None)
if not shift_def:
    raise ValueError(f"Shift {shift_num} not found in src/content/shifts.json")

hooks = shift_def.get("narrativeHooks", {})
opening_knot = hooks.get("openingKnot") or f"shift{shift_num}_wake"
post_required_knot = hooks.get("postRequiredKnot") or f"shift{shift_num}_post_required"
dream_knot = hooks.get("dreamKnot") or f"dream_shift{shift_num}"
codex_archive_note = (
    "Predecessor traces (`1406`/`1411`/`0812`) are silent Codex-only logs (`# codex:archive_*` in Shift 2+); "
    "NEVER write active `archive_echo` relay transmissions or Archive Bleed messages."
)

req_targets = [anomalies_by_id[tid] for tid in shift_def.get("requiredTargets", []) if tid in anomalies_by_id]
opt_targets = [anomalies_by_id[tid] for tid in shift_def.get("optionalTargets", []) if tid in anomalies_by_id]

target_brief_summary = json.dumps(
    {
        "shift": shift_num,
        "title": shift_def.get("title"),
        "shiftMandate": shift_def.get("shiftMandate"),
        "anomalyPhase": shift_def.get("anomalyPhase"),
        "narrativeHooks": hooks,
        "requiredTargets": [
            {
                "id": t["id"],
                "label": t["label"],
                "scaleClass": t["scaleClass"],
                "minigameId": t["minigameId"],
                "spoilerFloorShift": t["spoilerFloorShift"],
                "storyFlag": t.get("postScanEcho", {}).get("storyFlag"),
            }
            for t in req_targets
        ],
        "optionalTargets": [
            {
                "id": t["id"],
                "label": t["label"],
                "scaleClass": t["scaleClass"],
                "minigameId": t["minigameId"],
                "spoilerFloorShift": t["spoilerFloorShift"],
                "storyFlag": t.get("postScanEcho", {}).get("storyFlag"),
            }
            for t in opt_targets
        ],
    },
    indent=2,
)

DRAFT_SCHEMA = {
    "type": "object",
    "properties": {
        "file": {"type": "string"},
        "knotsWritten": {"type": "array", "items": {"type": "string"}},
        "notes": {"type": "string"},
    },
    "required": ["file", "knotsWritten", "notes"],
}

CRITIC_SCHEMA = {
    "type": "object",
    "properties": {
        "pass": {"type": "boolean"},
        "issues": {
            "type": "array",
            "items": {
                "type": "object",
                "properties": {
                    "file": {"type": "string"},
                    "line": {"type": "integer"},
                    "severity": {"type": "string", "enum": ["error", "warning"]},
                    "fix": {"type": "string"},
                },
                "required": ["file", "line", "severity", "fix"],
            },
        },
    },
    "required": ["pass", "issues"],
}

shift_ink_rel = f"src/content/dialogue/shifts/shift{shift_num}.ink"
dream_ink_rel = f"src/content/dialogue/dreams/shift{shift_num}_dream.ink"

draft_tasks = [
    {
        "file": shift_ink_rel,
        "role": f"Shift {shift_num} Waking Writer",
        "ownedKnots": [opening_knot, post_required_knot, f"shift{shift_num}_optional_scan_echo"],
        "scope": (
            f"Author the waking/comms/overseer Ink scenes for Shift {shift_num} in `{shift_ink_rel}`: "
            f"`=== {opening_knot} ===`, `=== {post_required_knot} ===`, and optional-scan reaction. "
            f"{codex_archive_note}"
        ),
    },
    {
        "file": dream_ink_rel,
        "role": f"Shift {shift_num} Dream Writer",
        "ownedKnots": [dream_knot],
        "scope": (
            f"Author the 2D dreamscape Ink scene for Shift {shift_num} in `{dream_ink_rel}`: "
            f"`=== {dream_knot} ===` (plus any helper knots prefixed `dream_shift{shift_num}_`). "
            "Keep dream personas as pure intact pre-upload memories unaware of the probe, pruning, or 41,802-year gap. "
            "Choreograph `# tableau:<pose>` tags strictly within a single setting/position using that persona's room-registered `base` + `postureVariants` from `characters.json` "
            "(cycling at least 2–3 distinct poses across turns to match physical beats; NEVER jump settings mid-conversation with `beat2*`, `beat3_*`, or `farewell`, which belong only to separate shift encounters)."
        ),
    },
]


def build_draft_prompt(task: dict) -> str:
    return f"""Draft Shift {shift_num} `.ink` scene: {task['file']}

Read these SSOT docs and files first before writing:
- `docs/STYLE_GUIDE.md` and `docs/EXPOSITION_LEDGER.md` (show don't state, one image per run, which facts may be said this shift)
- `docs/VOICE_GUIDE.md` (5-role tone, §1.5 grammar/rhythm/physical sanity, §1.6 static branches without `{{var}}` in voiced lines)
- `docs/ART_DIRECTION.md` (§3 Room-Registered Conversational Posture Variants & `# tableau:<pose>` choreography)
- `docs/CANON.md` and `docs/BEAT_SHEET.md` (background truth only: never paraphrase them into lines)
- `src/content/dialogue/shared/vars.ink` and `src/content/characters.json`
- `src/content/dialogue/spike_shift1.ink` (reference for tag format, `# tableau:` posture shifts, and H-branching only; never reuse its lines or sentence shapes)

Shift Cohesion Packet:
{target_brief_summary}

Available Dream Persona Room-Registered Postures (`characters.json` `postureVariants`):
{dream_postures_summary}

Strict Write Ownership:
- ONLY create or edit `{task['file']}`.
- Do NOT edit `main.ink`, `shared/vars.ink`, other `.ink` files, or any `.json` / `.ts` files.
- {task['scope']}

Hard Narrative & Lint Rules:
1. 1–3 spoken lines max per uninterrupted burst (including across `-> target` diverts before the next choice).
2. Include at least 2 `◇ ASK` exploration choices (`# kind:ask # weight:explore`) in your scene hubs, <= 5 unconditional choices per menu.
3. Explicit `# id:` tag on every voiced line (unique across the entire project) and valid `# speaker:` / `# emotion:` tags.
4. Zero dynamic `{{var}}` interpolation inside voiced lines — use Ink conditional blocks (`{{ - humanity >= 65: ... - else: ... }}`).
5. Zero proper names for loved ones (`[RELATION:*]` keys from `characters.json` only). Never address the player as `Instance-1419`, `Instance 1419`, or `1419`.
6. Zero sci-fi jargon (`connectome`, `subjective years`, `air-gap`, `safety hardware`, `telemetry`) in warm/human speakers (`phantom_*`, `psyche_warmth`). Em-dashes <= 35% of lines.
7. Every knot must be reachable from the root hook knots (`{', '.join(task['ownedKnots'])}`) or cleanly end with `-> DONE`.
8. For every 2D dream scene, tag speaking lines with `# tableau:<pose>` using ONLY same-room keys from that character's `base` + `postureVariants` above (shift posture naturally across turns, using >= 3 distinct poses per dream scene; stay strictly in ONE setting/position per conversation—never mix `beat2*`, `beat3_*`, or `farewell` mid-conversation, and give separate shift encounters distinct settings).
9. Run `node scripts/lint-prose.mjs` and fix every error: no fact restated after the briefing, no spoiler before its shift, no stated theme, no motif reused without `# callback:<motif>`, no copied lines, no `psyche_*` speakers, no `[[warm:]]`/`[[cold:]]` markup.
10. If any mid-sentence interrupt line ends with a trailing `—` on a dangling article/preposition (`the`, `a`, `just`, `on`, `in`), add a matching entry to `src/content/pronunciation.json` (`cutoffCompletions`) during wiring so TTS slices cleanly without hallucinating trailing syllables.
"""


phase("Draft")
log(f"Drafting Shift {shift_num} across {len(draft_tasks)} disjoint .ink file(s)...")
draft_results = await parallel(
    draft_tasks,
    lambda t: agent(
        build_draft_prompt(t),
        schema=DRAFT_SCHEMA,
        role=t["role"],
        workspace="inherit",
        model="pro",
    ),
)
for res in draft_results:
    log(f"Drafted {res['file']}: knots={res['knotsWritten']}")

drafted_files = [t["file"] for t in draft_tasks]
files_csv = ", ".join(drafted_files)


def build_critic_prompts(target_files: list[str]) -> list[dict]:
    files_list = "\n".join(f"- `{f}`" for f in target_files)
    return [
        {
            "name": "prose-critic",
            "role": "Prose Critic (Read-Only)",
            "prompt": f"""Run an independent read-only Prose & English Critic audit on Shift {shift_num} `.ink` files:
{files_list}

First read `.agents/skills/prose-critic/SKILL.md`, `docs/STYLE_GUIDE.md`, `docs/EXPOSITION_LEDGER.md` and `docs/VOICE_GUIDE.md` (§1–§2).
Do NOT edit any files. Inspect every line with `read_file` and check:
1. Native-English grammar, natural articles, physical plausibility, zero ESL slips or bad collocations.
2. Read-aloud rhythm, em-dash ratio <= 35%, 1–3 line uninterrupted bursts (including across `->` diverts).
3. Zero cross-character prop leakage and distinct blind speaker voices.
4. Zero `connectome`/`subjective years`/`air-gap`/`safety hardware`/`telemetry` in warm/human speakers, zero `Instance-1419`/`1419` personal address.
5. `<= 160` char voiced lines (<= 190 hard cap), zero dynamic `{{var}}` in voiced lines, `◇ ASK` hub presence.
6. Exposition and taste: run `node scripts/lint-prose.mjs`; flag facts restated against the ledger, repeated images or lines, stated theme, scenes where everyone agrees, and a blind voice test of ten lines (block if fewer than seven are attributable).

Return typed JSON {{pass, issues}} with exact `file`, `line` (1-based), `severity` (`"error"` or `"warning"`), and concrete `fix` instructions.""",
        },
        {
            "name": "consistency-auditor",
            "role": "Consistency Auditor (Read-Only)",
            "prompt": f"""Run an independent read-only Consistency & Canon audit on Shift {shift_num} `.ink` files:
{files_list}

First read `.agents/skills/consistency-auditor/SKILL.md`, `docs/CANON.md`, `docs/BEAT_SHEET.md`, `docs/ART_DIRECTION.md` (§3), `docs/HARNESS.md` (§1.6), `src/content/shifts.json`, `src/content/anomalies.json`, `src/content/characters.json`, and `src/content/dialogue/shared/vars.ink`.
Do NOT edit any files. Check:
1. Exact hook knot parity (`{opening_knot}`, `{post_required_knot}`, `{dream_knot}`) and valid `[[target:...]]` / `storyFlag` / external function signatures matching `vars.ink`, with ZERO active `archive_echo` relay transmissions (predecessor logs are silent Codex-only entries in Shift 2+).
2. Canon boundaries: zero loved-one names (valid `[RELATION:*]` only), volunteer motive & 41,802-year evolution left ambiguous, `spoilerFloorShift` respected, pure intact dream personas unaware of probe/pruning.
3. Unique `# id:` tags (no collision with `spike_shift1.ink`), valid `# speaker:` / `# kind:` / `# weight:` tags, zero unreachable/dead knots.
4. Dream posture choreography: every `# tableau:<pose>` tag in dream scenes MUST resolve to a valid tableau key for its speaking persona in `src/content/characters.json`, stay strictly in ONE setting/position throughout the conversation (never mixing `base`/`postureVariants` with `beat2*`/`beat3_*`/`farewell`), and cycle through >= 2–3 distinct room-registered `postureVariants` across the scene (while assigning distinct settings across separate shift encounters).

Return typed JSON {{pass, issues}} with exact `file`, `line` (1-based), `severity` (`"error"` or `"warning"`), and concrete `fix` instructions.""",
        },
    ]


phase("Critic Loop")
critic_specs = build_critic_prompts(drafted_files)
critic_results = await parallel(
    critic_specs,
    lambda c: agent(
        c["prompt"],
        schema=CRITIC_SCHEMA,
        role=c["role"],
        workspace="inherit",
        model="pro",
    ),
)

issues_by_file: dict[str, list[dict]] = {}
for critic_spec, cres in zip(critic_specs, critic_results):
    log(f"{critic_spec['name']}: pass={cres['pass']}, issues={len(cres['issues'])}")
    for iss in cres["issues"]:
        if not cres["pass"] or iss["severity"] == "error":
            issues_by_file.setdefault(iss["file"], []).append(
                {"critic": critic_spec["name"], **iss}
            )

retried_files = []
if issues_by_file:
    failing_tasks = [t for t in draft_tasks if t["file"] in issues_by_file]
    retried_files = [t["file"] for t in failing_tasks]
    log(f"Retrying {len(failing_tasks)} failing file(s) once: {retried_files}")
    await parallel(
        failing_tasks,
        lambda t: agent(
            f"""Revise `{t['file']}` to fix all critic issues listed below.
ONLY edit `{t['file']}`. Preserve all valid `# id:` tags unless fixing a collision, and keep `docs/VOICE_GUIDE.md` & `docs/CANON.md` compliance.

Issues to fix:
{json.dumps(issues_by_file[t['file']], indent=2)}
""",
            schema=DRAFT_SCHEMA,
            role=f"Revise {t['file']}",
            workspace="inherit",
            model="pro",
        ),
    )

    recheck_specs = build_critic_prompts(retried_files)
    critic_results = await parallel(
        recheck_specs,
        lambda c: agent(
            c["prompt"],
            schema=CRITIC_SCHEMA,
            role=f"Re-audit ({c['name']})",
            workspace="inherit",
            model="pro",
        ),
    )
    for critic_spec, cres in zip(recheck_specs, critic_results):
        log(f"Re-audit {critic_spec['name']}: pass={cres['pass']}, issues={len(cres['issues'])}")

phase("Director Handoff")
handoff = {
    "shift": shift_num,
    "draftedFiles": drafted_files,
    "retriedFiles": retried_files,
    "criticResults": critic_results,
    "nextStepsForCoordinator": [
        f"1. Wire INCLUDE entries for {', '.join(drafted_files)} in src/content/dialogue/main.ink, update storylets.json, and mark Shift {shift_num} status='implemented' in src/content/shifts.json (when engine wiring is ready).",
        "2. Run `npm run verify:fast` (compile-ink, tsc, vitest, sim-playthroughs, lint-narrative, check-hygiene, MANIFEST, vite build).",
        "3. Run `npm run export:playscript` to refresh artifacts/playscript.md and artifacts/shift_review.html.",
        "4. Present artifacts/shift_review.html to the Creative Director for 1-by-1 editorial review.",
        f"5. ASK THE CREATIVE DIRECTOR TO CONFIRM before running `npm run generate:voices -- --shift={shift_num}` (never run heavy TTS generation without explicit confirmation).",
        "6. After VO synthesis, run `npm run audit:voices:strict` and invoke the independent read-only `voice-critic` skill (`.agents/skills/voice-critic/SKILL.md`) to verify single-anchor identity lock, natural inflection, and zero tail hallucinations before opening a PR.",
    ],
}
log("Shift Factory complete. Next steps for coordinator:")
for step in handoff["nextStepsForCoordinator"]:
    log(" ", step)
print(json.dumps(handoff, indent=2))
