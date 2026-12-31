import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { isClaude, readStdinJson } from './hookIO.mjs';

function safeGit(cmd, cwd) {
  try {
    return execSync(cmd, { cwd, timeout: 3000, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  } catch {
    return '';
  }
}

function main() {
  const input = readStdinJson();
  const root = input.cwd || path.resolve(import.meta.dirname, '..', '..');

  let activeFeature = 'none pending';
  try {
    const features = JSON.parse(fs.readFileSync(path.join(root, 'features.json'), 'utf8'));
    const pending = (features.features || []).find((f) => f.status !== 'passing');
    if (pending) {
      activeFeature = `${pending.id} (${pending.owner}): ${pending.title}`;
    } else {
      activeFeature = 'all tracked features passing';
    }
  } catch {
    // keep fallback
  }

  const branch = safeGit('git rev-parse --abbrev-ref HEAD', root) || 'unknown';
  const statusLines = safeGit('git status --short', root)
    .split('\n')
    .map((l) => l.trimEnd())
    .filter(Boolean);
  const dirtySummary =
    statusLines.length === 0
      ? 'clean working tree'
      : `${statusLines.length} dirty path(s): ${statusLines.slice(0, 4).join(', ')}${statusLines.length > 4 ? ', ...' : ''}`;

  const systemMessage = [
    `[Harness 4.0 Session Boot] Branch: ${branch} | Active: ${activeFeature} | Git: ${dirtySummary}`,
    'Director Defaults:',
    '1. Ask 1 question at a time via ask_question at Director abstraction; confirm suspicious STT homophones.',
    '2. Work 1 Shift at a time: Draft -> Critics (prose-critic + consistency-auditor) -> Verify -> HTML Review Pack -> Confirm VO -> audit:voices:strict + voice-critic -> Live Playtest.',
    '3. Keep prose plain, grounded, and low-jargon (1-3 line bursts across jumps, <=5 choices, rich ◇ ASK hubs, zero spoken "1419").',
    '4. Export & present artifacts/shift_review.html (`npm run export:review`) first; ALWAYS ask Director to confirm before `npm run generate:voices`.',
    '5. Use `npm run verify:fast` (~5s) during dev; reserve full `npm run verify` for CI or phase sign-off.',
    '6. Single dev mode (?dev=1 + Scene Tuner Shift+T; zero standalone studios); prune rejected visual options & unused renderers in the same commit (check-hygiene.mjs).',
  ].join('\n');

  const userMarkdown = `**Instance-1419** · \`${branch}\` · Next: \`${activeFeature}\` · ${statusLines.length} dirty file(s)`;

  if (isClaude(input)) {
    process.stdout.write(
      JSON.stringify({ hookSpecificOutput: { hookEventName: 'SessionStart', additionalContext: systemMessage } })
    );
    return;
  }

  process.stdout.write(
    JSON.stringify({
      injectSteps: [
        {
          systemMessage: {
            systemMessage,
            metadata: {
              user_markdown: userMarkdown,
            },
          },
        },
      ],
    })
  );
}

try {
  main();
} catch {
  process.stdout.write(JSON.stringify({}));
}
