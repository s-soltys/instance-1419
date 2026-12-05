import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

function readStdinJson() {
  try {
    const raw = fs.readFileSync(0, 'utf8').trim();
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function getDirtyContentFiles(root) {
  try {
    const raw = execSync('git status --porcelain', {
      cwd: root,
      timeout: 3000,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    });
    return raw
      .split('\n')
      .map((line) => line.trimEnd())
      .filter(Boolean)
      .map((line) => {
        const entry = line.slice(3).trim();
        const arrowIdx = entry.lastIndexOf(' -> ');
        return (arrowIdx >= 0 ? entry.slice(arrowIdx + 4) : entry).replace(/^"|"$/g, '');
      })
      .filter((rel) => /^src\/content\/(?:dialogue\/|[^/]+\.json$)/.test(rel));
  } catch {
    return [];
  }
}

function main() {
  const input = readStdinJson();
  if (input.continuationActive || input.terminationReason !== 'NO_TOOL_CALL') {
    process.stdout.write(JSON.stringify({}));
    return;
  }

  const root = input.cwd || path.resolve(import.meta.dirname, '..', '..');
  const dirtyContent = getDirtyContentFiles(root);
  if (dirtyContent.length === 0) {
    process.stdout.write(JSON.stringify({}));
    return;
  }

  try {
    execSync('node scripts/compile-ink.mjs && node scripts/lint-narrative.mjs && node scripts/lint-prose.mjs', {
      cwd: root,
      timeout: 10000,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    process.stdout.write(JSON.stringify({}));
  } catch (err) {
    const combined = `${err?.stdout || ''}\n${err?.stderr || ''}\n${err?.message || ''}`.trim();
    const lines = combined
      .split('\n')
      .map((l) => l.trimEnd())
      .filter(Boolean);
    const tail = lines.slice(-10).join('\n').slice(0, 800) || 'compile-ink / lint-narrative failed.';
    process.stdout.write(
      JSON.stringify({
        decision: 'continue',
        reason: `Dirty narrative/content files (${dirtyContent.slice(0, 4).join(', ')}) failed Ink compile or narrative lint:\n${tail}`,
      })
    );
  }
}

try {
  main();
} catch {
  process.stdout.write(JSON.stringify({}));
}
