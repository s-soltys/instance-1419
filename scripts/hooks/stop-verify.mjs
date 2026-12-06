import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { isClaude, readStdinJson } from './hookIO.mjs';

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
  const claude = isClaude(input);
  // agy: only at a natural turn end. Claude Code: skip when this hook already sent the agent back once.
  const skip = claude ? Boolean(input.stop_hook_active) : input.continuationActive || input.terminationReason !== 'NO_TOOL_CALL';
  if (skip) {
    process.stdout.write(JSON.stringify({}));
    return;
  }

  const root = input.cwd || path.resolve(import.meta.dirname, '..', '..');
  const dirtyContent = getDirtyContentFiles(root);
  if (dirtyContent.length === 0) {
    process.stdout.write(JSON.stringify({}));
    return;
  }

  // lint-narrative also checks VO audio, which needs Git LFS files that cloud sessions often lack;
  // Claude Code sessions run the compile and prose gates here and leave audio parity to verify/CI.
  const gates = claude
    ? 'node scripts/compile-ink.mjs && node scripts/lint-prose.mjs'
    : 'node scripts/compile-ink.mjs && node scripts/lint-narrative.mjs && node scripts/lint-prose.mjs';
  try {
    execSync(gates, {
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
    const reason = `Dirty narrative/content files (${dirtyContent.slice(0, 4).join(', ')}) failed Ink compile or narrative lint:\n${tail}`;
    process.stdout.write(JSON.stringify(claude ? { decision: 'block', reason } : { decision: 'continue', reason }));
  }
}

try {
  main();
} catch {
  process.stdout.write(JSON.stringify({}));
}
