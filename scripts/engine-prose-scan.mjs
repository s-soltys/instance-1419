// Counts sentence-like string literals (4+ words with lowercase letters) in src/engine/minigames.
// Player-facing instrument text belongs in src/content/ui_copy.json `instruments` (see
// src/engine/minigames/core/instrumentCopy.ts). tests/unit/engineProse.test.ts holds each file to its
// count in scripts/engine-prose-baseline.json: counts may only go down.
// Usage: node scripts/engine-prose-scan.mjs [--write]
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const DIR = path.join(ROOT, 'src/engine/minigames');
const LITERAL = /(['`"])((?:(?!\1)[^\\\n]|\\.){12,}?)\1/g;

export function countProse(source) {
  let n = 0;
  for (const line of source.split('\n')) {
    const t = line.trim();
    if (t.startsWith('//') || t.startsWith('*') || t.startsWith('import ')) continue;
    for (const m of line.matchAll(LITERAL)) {
      if (/(?:\d|\})px\b/.test(m[2])) continue; // canvas font specs
      const words = m[2].replace(/\$\{[^}]*\}/g, 'X').split(/\s+/).filter((w) => /[a-z]{2,}/.test(w));
      if (words.length >= 4) n++;
    }
  }
  return n;
}

export function scan() {
  const out = {};
  const walk = (d) => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) walk(p);
      else if (p.endsWith('.ts')) {
        const n = countProse(fs.readFileSync(p, 'utf8'));
        if (n) out[path.relative(ROOT, p)] = n;
      }
    }
  };
  walk(DIR);
  return Object.fromEntries(Object.entries(out).sort());
}

if (process.argv[1] === new URL(import.meta.url).pathname) {
  const counts = scan();
  if (process.argv.includes('--write')) {
    fs.writeFileSync(path.join(ROOT, 'scripts/engine-prose-baseline.json'), JSON.stringify({ _comment: 'Sentence-like string literals per file in src/engine/minigames. Counts may only go down; move text to ui_copy.json instruments.', files: counts }, null, 2) + '\n');
  }
  console.log(counts);
}
