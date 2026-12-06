#!/bin/zsh
# AI playtest runner: headless Claude Code (`claude -p`), pinned to Claude Haiku, drives headless
# Chromium through Playwright MCP, records video, and writes notes.md. See SKILL.md in this folder.
#
# Usage: run.sh [--url URL] [--model claude-haiku-*] [--cap MIN] [--mg-stage MIN] [--budget USD] [--scope TEXT] [--out DIR]
#
# Cost guard: the playtester MUST run on Haiku. --model only accepts Haiku ids, no --fallback-model is
# passed, the Agent tool is disallowed, and the transcript is audited afterwards: any non-Haiku turn
# writes MODEL_CHECK=FAIL to stats.txt and makes the script exit 3.
set -u
SKILL_DIR=${0:A:h}
URL="https://s-soltys.github.io/instance-1419/?dev=1"
MODEL="claude-haiku-5-5"
BUDGET_USD=5       # hard spend cap, passed to claude --max-budget-usd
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
    --budget) BUDGET_USD="$2"; shift 2 ;;
    --scope) SCOPE="$2"; shift 2 ;;
    --out) OUT="$2"; shift 2 ;;
    *) echo "Unknown option: $1" >&2; exit 2 ;;
  esac
done

case "$MODEL" in
  claude-haiku-*) ;;
  *) echo "Refusing model '$MODEL': the AI playtest is pinned to Claude Haiku for cost (claude-haiku-*)." >&2; exit 2 ;;
esac
command -v claude >/dev/null || { echo "claude (Claude Code CLI) not found: https://docs.claude.com/en/docs/claude-code" >&2; exit 1; }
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
cat > mcp.json <<EOF
{
  "mcpServers": {
    "playwright": { "command": "npx", "args": ["-y", "@playwright/mcp@latest", "--config", "$OUT/pw-mcp.json"] }
  }
}
EOF
# The playtester agent. Its model is pinned here as well as on the command line, so neither user
# settings nor an alias change can move it off Haiku.
cat > agents.json <<EOF
{
  "ai-playtester": {
    "description": "First-time player of Instance-1419 who writes tagged notes.md",
    "prompt": "You are a first-time playtester. Follow the user's instructions exactly. Use only the playwright browser tools and the file tools in the current directory.",
    "model": "$MODEL",
    "tools": ["mcp__playwright", "Read", "Write", "Edit"]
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
echo "[ai-playtest] model: $MODEL (pinned) · url: $URL · cap: ${CAP_MIN} min · budget: \$${BUDGET_USD}"

START=$(date +%s)
HARD_CAP=$(( (CAP_MIN + 8) * 60 ))
# Model pinning: --model, the agent's model and the subagent env all name Haiku; no --fallback-model;
# the Agent tool is disallowed so nothing can spawn a pricier subagent. Permissions: only Playwright
# MCP and file tools are allowed; print mode denies anything else instead of prompting.
CLAUDE_CODE_SUBAGENT_MODEL="$MODEL" \
claude -p "$(cat PROMPT.md)" \
  --model "$MODEL" \
  --agents "$OUT/agents.json" --agent ai-playtester \
  --mcp-config "$OUT/mcp.json" --strict-mcp-config \
  --allowedTools "mcp__playwright" "Read" "Write" "Edit" \
  --disallowedTools "Agent" "Task" "Bash" "WebFetch" "WebSearch" \
  --permission-mode acceptEdits \
  --max-budget-usd "$BUDGET_USD" \
  --output-format stream-json --verbose \
  < /dev/null > transcript.jsonl 2> stderr.log &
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

# Run stats from the Claude Code stream-json transcript, plus the Haiku audit.
python3 "$SKILL_DIR/stats.py" transcript.jsonl > stats.txt
cat stats.txt

# Watchable copies of the recording (low priority so parallel jobs keep the CPU).
V=$(ls video/*.webm 2>/dev/null | head -1)
if [ -n "$V" ] && command -v ffmpeg >/dev/null; then
  nice -n 19 ffmpeg -v error -y -i "$V" -vf "setpts=PTS/4,fps=30" -an -c:v libx264 -preset veryfast -crf 28 -threads 2 -movflags +faststart playtest_4x.mp4
  nice -n 19 ffmpeg -v error -y -i "$V" -an -c:v libx264 -preset veryfast -crf 30 -r 15 -threads 2 -movflags +faststart playtest_full.mp4
fi
echo "[ai-playtest] finished: $OUT"
if grep -q '^MODEL_CHECK=FAIL' stats.txt; then
  echo "[ai-playtest] WARNING: a non-Haiku model was used, see stats.txt" >&2
  exit 3
fi
exit 0
