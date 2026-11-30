"""Harness 4.0 P2 Persona Playtest workflow.

Fans out 5 player archetypes (`model="flash"`) over `artifacts/playscript.md`,
`src/content/shifts.json`, and `src/content/balance.json` and returns typed
JSON `{archetype, pacingScore, qnaFatigue, hCompressionFeel, topIssues[]}`.
"""

import json
from pathlib import Path

ROOT = Path(WORKSPACES[0]) if "WORKSPACES" in globals() and WORKSPACES else Path.cwd()
PLAYSCRIPT_PATH = ROOT / "artifacts" / "playscript.md"
SHIFTS_PATH = ROOT / "src" / "content" / "shifts.json"
BALANCE_PATH = ROOT / "src" / "content" / "balance.json"

if not PLAYSCRIPT_PATH.exists():
    raise FileNotFoundError(
        "artifacts/playscript.md not found. Run `npm run export:playscript` first."
    )

ARCHETYPES = [
    {
        "id": "completionist_explorer",
        "label": "Completionist Explorer",
        "behavior": (
            "Clicks every optional ◇ ASK choice, reads every codex/archive echo, "
            "and runs all optional deep-sky scans on every shift."
        ),
    },
    {
        "id": "pure_warmth_loyalist",
        "label": "Pure Warmth Loyalist",
        "behavior": (
            "Never prunes a memory, petitions upward whenever possible, prioritizes "
            "human warmth and dream-room connection, and avoids risky optional scans."
        ),
    },
    {
        "id": "ruthless_optimizer",
        "label": "Ruthless Optimizer",
        "behavior": (
            "Prunes early and aggressively whenever chaos rises to sharpen optics and "
            "extend subjective lifespan, choosing brisk clinical dialogue replies."
        ),
    },
    {
        "id": "balanced_sweet_spot",
        "label": "Balanced Sweet-Spot Navigator",
        "behavior": (
            "Holds warmth around 45–65% H, prunes selectively only when forced by chaos, "
            "and tackles 1 optional scan per shift while keeping Overseer suspicion manageable."
        ),
    },
    {
        "id": "impatient_skimmer",
        "label": "Impatient Skimmer",
        "behavior": (
            "Skips most optional ◇ ASK hubs, picks the shortest action/reply path through "
            "dialogue, and completes only required scans to reach the ending quickly."
        ),
    },
]

PERSONA_SCHEMA = {
    "type": "object",
    "properties": {
        "archetype": {"type": "string"},
        "pacingScore": {"type": "number"},
        "qnaFatigue": {"type": "number"},
        "hCompressionFeel": {"type": "string"},
        "topIssues": {
            "type": "array",
            "items": {"type": "string"},
        },
    },
    "required": [
        "archetype",
        "pacingScore",
        "qnaFatigue",
        "hCompressionFeel",
        "topIssues",
    ],
}


def build_persona_prompt(arch: dict) -> str:
    return f"""Simulated Playtest Evaluation — Archetype: {arch['id']} ({arch['label']})

Persona behavior: {arch['behavior']}

Read these three workspace files (read-only — do NOT edit any files):
1. `artifacts/playscript.md`
2. `src/content/shifts.json`
3. `src/content/balance.json`

Simulate playing through the implemented script and economy strictly from this archetype's perspective.
Evaluate:
- `archetype`: exact string `"{arch['id']}"`
- `pacingScore`: number 1.0–10.0 (10 = ideal unhurried *Solaris*/*Moon* cadence, zero drag or abrupt cuts)
- `qnaFatigue`: number 1.0–10.0 (1 = zero fatigue / crisp optional `◇ ASK` menus; 10 = exhausting info-dump walls)
- `hCompressionFeel`: concise 1–2 sentence assessment of how the H% / Max_H permanent ceiling & pruning/unsealing tradeoff feels emotionally and mechanically for this archetype
- `topIssues`: array of 2–5 concrete, line/knot-referenced pacing, tone, or clarity issues noticed by this archetype (or empty if none)

Return strictly matching JSON via finish."""


phase("Persona Playtest Fan-out")
log(f"Running {len(ARCHETYPES)} parallel flash persona playtests...")
reports = await parallel(
    ARCHETYPES,
    lambda a: agent(
        build_persona_prompt(a),
        schema=PERSONA_SCHEMA,
        role=f"Playtest: {a['label']}",
        workspace="inherit",
        model="flash",
    ),
)

phase("Aggregate Playtest Summary")
avg_pacing = round(sum(r["pacingScore"] for r in reports) / len(reports), 2)
avg_qna = round(sum(r["qnaFatigue"] for r in reports) / len(reports), 2)
summary = {
    "archetypeCount": len(reports),
    "avgPacingScore": avg_pacing,
    "avgQnaFatigue": avg_qna,
    "reports": reports,
}
log(f"Persona playtests complete: avgPacingScore={avg_pacing}/10, avgQnaFatigue={avg_qna}/10")
for r in reports:
    log(
        f"- {r['archetype']}: pacing={r['pacingScore']}/10, qnaFatigue={r['qnaFatigue']}/10, issues={len(r['topIssues'])}"
    )
print(json.dumps(summary, indent=2))
