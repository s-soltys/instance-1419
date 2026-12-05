// Prose lint for Instance-1419. Rules: docs/STYLE_GUIDE.md and docs/EXPOSITION_LEDGER.md.
// Limits: src/content/narrative_rules.json. Hard rules exit 1; style rules only warn.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(process.cwd());
const DIALOGUE_DIR = path.join(ROOT, 'src', 'content', 'dialogue');
const RULES = JSON.parse(fs.readFileSync(path.join(ROOT, 'src', 'content', 'narrative_rules.json'), 'utf8'));
const CODEX_PATH = path.join(ROOT, 'src', 'content', 'codex.json');

let errors = 0;
let warnings = 0;
const err = (where, msg) => { console.error(`[lint-prose] ERROR ${where}: ${msg}`); errors++; };
const warn = (where, msg) => { console.warn(`[lint-prose] warn  ${where}: ${msg}`); warnings++; };
const rx = (p) => new RegExp(p, 'gi');
const count = (text, p) => (text.match(rx(p)) || []).length;
const words = (t) => t.split(/\s+/).filter(Boolean);
const norm = (t) => t.toLowerCase().replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim();

// ---------- Parse Ink into player-facing lines ----------
function parseInk(file) {
  const src = fs.readFileSync(path.join(DIALOGUE_DIR, file), 'utf8').split('\n');
  const lines = [];
  let knot = '';
  let tags = {};
  src.forEach((raw, i) => {
    const line = raw.trim();
    const where = `${file}:${i + 1}`;
    if (!line || line.startsWith('//') || /^(VAR|EXTERNAL|CONST|INCLUDE)\b/.test(line)) return;
    const knotMatch = line.match(/^={2,}\s*(?:function\s+)?([A-Za-z0-9_]+)/);
    if (knotMatch) { knot = knotMatch[1]; tags = {}; return; }
    if (line.startsWith('#')) {
      tags = {};
      for (const m of line.matchAll(/#\s*([a-z_]+)(?::\s*([^#]+))?/gi)) {
        const k = m[1].toLowerCase(); const v = (m[2] || '').trim();
        tags[k] = tags[k] ? `${tags[k]},${v}` : v;
      }
      return;
    }
    const choice = line.match(/^[*+]+\s*(?:\{[^}]*\}\s*)*\[([^\]]*)\]/);
    if (choice) {
      const text = choice[1].replace(/#.*$/, '').trim().replace(/^"|"$/g, '');
      const cb = (choice[1].match(/#\s*callback:\s*([^#\]]+)/i) || [])[1] || '';
      if (text) lines.push({ where, knot, speaker: 'player', text, raw: choice[1], callback: cb.trim() });
      return;
    }
    if (/^(~|->|\{|\}|-\s|else|<-)/.test(line) || /^-\s*$/.test(line)) return;
    const text = line.replace(/#.*$/, '').trim().replace(/^"|"$/g, '');
    if (!text) return;
    lines.push({ where, knot, speaker: tags.speaker || 'unknown', text, raw: line, callback: tags.callback || '' });
  });
  return lines;
}

const shiftOf = (file) => Number((file.match(/shift(\d+)/) || [])[1] || 1);
const inkFiles = fs.readdirSync(DIALOGUE_DIR).filter((f) => f.endsWith('.ink'));
const all = [];
for (const file of inkFiles) for (const l of parseInk(file)) all.push({ ...l, shift: shiftOf(file) });

// ---------- Hard rules ----------
for (const l of all) {
  if (/\[\[(warm|cold):/.test(l.raw)) err(l.where, 'inline [[warm:]]/[[cold:]] highlight markup is retired');
  if (RULES.retiredSpeakers.includes(l.speaker)) err(l.where, `retired psyche speaker "${l.speaker}"`);
  const finale = RULES.finaleKnots.includes(l.knot);
  for (const s of RULES.spoilers) {
    if (!finale && l.shift < s.earliestShift && count(l.text, s.pattern)) err(l.where, `${s.id} is not allowed before Shift ${s.earliestShift}: "${l.text}"`);
  }
  if (!finale) for (const t of RULES.themePatterns) if (count(l.text, t)) err(l.where, `states the theme ("${t}"): "${l.text}"`);
  for (const [name, p] of Object.entries(RULES.retiredMotifs)) if (count(l.text, p)) err(l.where, `retired motif "${name}"`);
}

// Ledger facts after the briefing
for (const f of RULES.facts) {
  const hits = all.filter((l) => !RULES.briefingKnots.includes(l.knot) && !RULES.finaleKnots.includes(l.knot) && count(l.text, f.pattern));
  if (hits.length > f.maxAfterBriefing) {
    for (const h of hits) err(h.where, `${f.id} spoken after the briefing (${hits.length} > ${f.maxAfterBriefing} allowed): "${h.text}"`);
  }
}

// Motif budget: first use free, every later use must carry # callback:<motif>, max one callback per motif per shift
for (const [name, p] of Object.entries(RULES.motifs)) {
  const hits = all.filter((l) => count(l.text, p));
  const uncalled = hits.filter((l) => !l.callback.split(',').map((s) => s.trim()).includes(name));
  if (uncalled.length > 1) for (const h of uncalled.slice(1)) err(h.where, `motif "${name}" used again without # callback:${name}`);
  const perShift = {};
  for (const h of hits) if (h.callback.includes(name)) perShift[h.shift] = (perShift[h.shift] || 0) + 1;
  for (const [s, n] of Object.entries(perShift)) if (n > 1) err(`shift ${s}`, `motif "${name}" has ${n} callbacks (max 1 per shift)`);
}

// Copied lines
const seen = new Map();
for (const l of all) {
  if (words(l.text).length < RULES.duplicateLineMinWords) continue;
  const k = norm(l.text);
  if (seen.has(k)) err(l.where, `line copied from ${seen.get(k)}: "${l.text}"`);
  else seen.set(k, l.where);
}

// ---------- Style warnings ----------
for (const l of all) {
  const n = words(l.text).length;
  if (n > RULES.softMaxWordsPerLine) warn(l.where, `${n} words (soft max ${RULES.softMaxWordsPerLine})`);
  for (const w of RULES.avoidWords) if (count(l.text, `\\b${w}\\b`)) warn(l.where, `avoid-list word "${w}"`);
  if (/\bas an? [a-z]+, [a-z ]*as an? /i.test(l.text) || /\b(\w+) as (?:a |an )?\w+, (\w+ )?as (?:a |an )?\w+/i.test(l.text)) warn(l.where, `mirrored "X as A, Y as B" construction`);
}
const bySpeaker = {};
for (const l of all) { const s = (bySpeaker[l.speaker] ||= { w: 0, d: 0 }); s.w += words(l.text).length; s.d += (l.text.match(/—/g) || []).length; }
for (const [sp, s] of Object.entries(bySpeaker)) {
  const rate = s.w ? (100 * s.d) / s.w : 0;
  if (s.w > 40 && rate > RULES.maxEmdashPer100Words) warn(sp, `${rate.toFixed(1)} em-dashes per 100 words (max ${RULES.maxEmdashPer100Words})`);
}
const grams = new Map();
for (const l of all) {
  const w = norm(l.text).split(' ');
  const local = new Set();
  for (let i = 0; i + RULES.ngramSize <= w.length; i++) local.add(w.slice(i, i + RULES.ngramSize).join(' '));
  for (const g of local) grams.set(g, [...(grams.get(g) || []), l.where]);
}
for (const [g, at] of grams) if (at.length > RULES.ngramMaxRepeats) warn(`"${g}"`, `repeated ${at.length}x (${at.join(', ')})`);

// ---------- Codex ----------
if (fs.existsSync(CODEX_PATH)) {
  const codex = JSON.parse(fs.readFileSync(CODEX_PATH, 'utf8'));
  for (const e of codex.entries ?? []) {
    const stageShift = (st) => st.unlock?.minShift ?? 1;
    const entryShift = Math.min(...(e.stages ?? [{ unlock: {} }]).map(stageShift));
    const texts = [
      ...['title', 'subtitle', 'plateCaption', 'nextHint'].filter((k) => e[k]).map((k) => [k, e[k], entryShift]),
      ...Object.entries(e.annotations ?? {}).map(([k, v]) => [`annotations.${k}`, v, entryShift]),
      ...(e.stages ?? []).map((st) => [`stages.${st.id}`, `${st.heading ?? ''} ${st.body ?? st.text ?? ''}`, stageShift(st)]),
    ];
    for (const [k, t, shift] of texts) {
      const where = `codex:${e.id}.${k}`;
      for (const s of RULES.spoilers) if (shift < s.earliestShift && count(t, s.pattern)) err(where, `${s.id} visible before Shift ${s.earliestShift}`);
      for (const w of RULES.avoidWords) if (count(t, `\\b${w}\\b`)) warn(where, `avoid-list word "${w}"`);
      for (const [name, p] of Object.entries(RULES.retiredMotifs)) if (count(t, p)) warn(where, `retired motif "${name}"`);
      if (shift < 5) for (const th of RULES.themePatterns) if (count(t, th)) err(where, `states the theme before the finale ("${th}")`);
    }
  }
  for (const c of codex.categories ?? []) {
    for (const s of RULES.spoilers) if (count(`${c.label} ${c.description ?? ''}`, s.pattern)) err(`codex:category.${c.id}`, `${s.id} always visible`);
  }
}

if (errors) {
  console.error(`[lint-prose] FAILED: ${errors} error(s), ${warnings} warning(s).`);
  process.exit(1);
}
console.log(`[lint-prose] PASS: ${all.length} Ink lines checked, ${warnings} style warning(s).`);
