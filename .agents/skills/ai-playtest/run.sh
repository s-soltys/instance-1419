#!/bin/zsh
# AI playtest runner: OpenCode + a cheap model drives headless Chromium through Playwright MCP,
# records video, and writes notes.md. See SKILL.md in this folder.
#
# Usage: run.sh [--url URL] [--model provider/model] [--cap MIN] [--mg-stage MIN] [--scope TEXT] [--out DIR]
set -u
SKILL_DIR=${0:A:h}
URL="https://s-soltys.github.io/instance-1419/?dev=1"
MODEL="opencode-go/deepseek-v4.1-flash"
CAP_MIN=40
MG_STAGE_MIN=4
SCOPE="from the very start through the Prologue and Shift 1 (its scans, the calls from 1420, Dream 1 and the Overseer audit), stopping at the hibernation interlude or the start of Shift 2"
OUT="$HOME/ai-playtest/runs/$(date +%Y%m%d-%H%M%S)"
MEM_PAUSE_PCT=10   # SIGSTOP the browser + agent when system free memory drops below this
MEM_RESUME_PCT=20

while [ $# -gt 0 ]; do
  case "$1" in
    --url) URL="$2"; shift 2 ;;
    --model) MODEL="$2"; shift 2 ;;
    --cap) CAP_MIN="$2"; shift 2 ;;
    --mg-stage) MG_STAGE_MIN="$2"; shift 2 ;;
    --scope) SCOPE="$2"; shift 2 ;;
    --out) OUT="$2"; shift 2 ;;
    *) echo "Unknown option: $1" >&2; exit 2 ;;
  esac
done

command -v opencode >/dev/null || { echo "opencode not found (https://opencode.ai)" >&2; exit 1; }
mkdir -p "$OUT/video" "$OUT/out"
cd "$OUT" || exit 1

cat > pw-mcp.json <<EOF
{
  "browser": {
    "browserName": "chromium",
    "isolated": true,
    "launchOptions": { "headless": true, "args": ["--autoplay-policy=no-user-gesture-required"] },
    "contextOptions": {
      "viewport": { "width": 1280, "height": 720 },
      "recordVideo": { "dir": "$OUT/video", "size": { "width": 1280, "height": 720 } }
    }
  },
  "capabilities": ["vision"],
  "outputDir": "$OUT/out"
}
EOF
cat > opencode.json <<EOF
{
  "\$schema": "https://opencode.ai/config.json",
  "mcp": {
    "playwright": { "type": "local", "command": ["npx", "-y", "@playwright/mcp@latest", "--config", "$OUT/pw-mcp.json"], "enabled": true }
  }
}
EOF
python3 - "$SKILL_DIR/PROMPT.md" "$OUT/PROMPT.md" "$URL" "$SCOPE" "$CAP_MIN" "$MG_STAGE_MIN" <<'PY'
import sys
src, dst, url, scope, cap, mg = sys.argv[1:]
t = open(src).read()
for k, v in {'{{URL}}': url, '{{SCOPE}}': scope, '{{CAP_MIN}}': cap, '{{MG_STAGE_MIN}}': mg}.items():
    t = t.replace(k, v)
open(dst, 'w').write(t)
PY
touch notes.md
echo "[ai-playtest] run dir: $OUT"
echo "[ai-playtest] model: $MODEL · url: $URL · cap: ${CAP_MIN} min"

START=$(date +%s)
HARD_CAP=$(( (CAP_MIN + 8) * 60 ))
opencode run --auto --format json --title "AI playtest $(date +%F)" -m "$MODEL" "$(cat PROMPT.md)" > transcript.jsonl 2> stderr.log &
OC=$!
PAUSED=0
while kill -0 $OC 2>/dev/null; do
  FREE=$(memory_pressure 2>/dev/null | tail -1 | grep -o '[0-9]*' | head -1)
  FREE=${FREE:-100}
  EL=$(( $(date +%s) - START ))
  echo "$(date +%T) el=${EL}s free=${FREE}% paused=$PAUSED" >> mem.log
  PIDS=$(pgrep -f "ms-playwright/chromium")
  if [ "$FREE" -lt $MEM_PAUSE_PCT ] && [ $PAUSED = 0 ] && [ -n "$PIDS" ]; then
    kill -STOP ${=PIDS} $OC; PAUSED=1; echo "PAUSED" >> mem.log
  elif [ "$FREE" -gt $MEM_RESUME_PCT ] && [ $PAUSED = 1 ]; then
    kill -CONT ${=PIDS} $OC; PAUSED=0; echo "RESUMED" >> mem.log
  fi
  if [ $EL -gt $HARD_CAP ]; then
    echo "TIMEOUT" >> mem.log
    kill -CONT ${=PIDS} $OC 2>/dev/null; kill $OC; sleep 5; pkill -f "ms-playwright/chromium"
    break
  fi
  sleep 10
done
wait $OC 2>/dev/null
echo "done elapsed=$(( $(date +%s) - START ))s" >> mem.log

# Run stats from the transcript.
python3 - <<'PY' > stats.txt
import json
tools = shots = inp = out = cache = 0
cost = 0.0
assists = 0
for line in open('transcript.jsonl'):
    try:
        e = json.loads(line)
    except Exception:
        continue
    p = e.get('part', {})
    if p.get('type') == 'tool':
        tools += 1
        s = str(p.get('state', {}).get('input'))
        shots += s.count('take_screenshot')
        assists += s.count('solveStage') + s.count('solveMinigame') + s.count('__i1419.jump')
    if p.get('type') == 'step-finish':
        t = p.get('tokens', {})
        inp += t.get('input', 0); out += t.get('output', 0); cache += t.get('cache', {}).get('read', 0)
        cost += p.get('cost', 0) or 0
print(f"tool_calls={tools} screenshots={shots} console_assists~={assists}")
print(f"tokens_in={inp} tokens_out={out} cache_read={cache} cost_usd={cost:.4f}")
PY
cat stats.txt

# Watchable copies of the recording (low priority so parallel jobs keep the CPU).
V=$(ls video/*.webm 2>/dev/null | head -1)
if [ -n "$V" ] && command -v ffmpeg >/dev/null; then
  nice -n 19 ffmpeg -v error -y -i "$V" -vf "setpts=PTS/4,fps=30" -an -c:v libx264 -preset veryfast -crf 28 -threads 2 -movflags +faststart playtest_4x.mp4
  nice -n 19 ffmpeg -v error -y -i "$V" -an -c:v libx264 -preset veryfast -crf 30 -r 15 -threads 2 -movflags +faststart playtest_full.mp4
fi
echo "[ai-playtest] finished: $OUT"
