"""Run stats and Haiku audit for an ai-playtest transcript (Claude Code --output-format stream-json).

Usage: python3 stats.py transcript.jsonl
Prints tool/turn/token/cost counts, every model seen, and MODEL_CHECK=OK|FAIL|UNKNOWN.
FAIL means some turn ran on a model that is not Haiku.
"""
import json
import sys


def summarize(lines):
    tools = shots = assists = turns = 0
    cost = 0.0
    inp = out = cache = 0
    models = set()
    for line in lines:
        try:
            e = json.loads(line)
        except Exception:
            continue
        t = e.get('type')
        if t == 'system' and e.get('subtype') == 'init' and e.get('model'):
            models.add(e['model'])
        elif t == 'assistant':
            m = e.get('message') or {}
            if m.get('model'):
                models.add(m['model'])
            for c in m.get('content') or []:
                if c.get('type') == 'tool_use':
                    tools += 1
                    name, s = c.get('name', ''), json.dumps(c.get('input', {}))
                    shots += 'take_screenshot' in name
                    assists += s.count('solveStage') + s.count('solveMinigame') + s.count('__i1419.jump')
        elif t == 'result':
            cost = e.get('total_cost_usd') or 0.0
            turns = e.get('num_turns') or 0
            u = e.get('usage') or {}
            inp = u.get('input_tokens', 0)
            out = u.get('output_tokens', 0)
            cache = u.get('cache_read_input_tokens', 0)
            models.update((e.get('modelUsage') or {}).keys())
    models.discard('<synthetic>')
    bad = sorted(m for m in models if 'haiku' not in m.lower())
    if bad:
        check = 'FAIL non-Haiku: ' + ','.join(bad)
    elif models:
        check = 'OK'
    else:
        check = 'UNKNOWN (no model in transcript)'
    return [
        f'tool_calls={tools} screenshots={shots} console_assists~={assists} turns={turns}',
        f'tokens_in={inp} tokens_out={out} cache_read={cache} cost_usd={cost:.4f}',
        f"models={','.join(sorted(models)) or 'unknown'}",
        f'MODEL_CHECK={check}',
    ]


if __name__ == '__main__':
    with open(sys.argv[1]) as f:
        print('\n'.join(summarize(f)))
