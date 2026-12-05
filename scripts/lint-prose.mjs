// Prose lint for Instance-1419. Rules: docs/STYLE_GUIDE.md and docs/EXPOSITION_LEDGER.md.
// Limits: src/content/narrative_rules.json. Hard rules exit 1; style rules only warn.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(process.cwd());
const DIALOGUE_DIR = path.join(ROOT, 'src', 'content', 'dialogue');
const RULES = JSON.parse(fs.readFileSync(path.join(ROOT, 'src', 'content', 'narrative_rules.json'), 'utf8'));
const CODEX_PATH = path.join(ROOT, 'src', 'content', 'codex.json');
const ANOMALIES_PATH = path.join(ROOT, 'src', 'content', 'anomalies.json');
const BIBLE_PATH = path.join(ROOT, 'docs', 'CHARACTER_BIBLE.md');

let errors = 0;
let warnings = 0;
const err = (where, msg) => {
  console.error(`[lint-prose] ERROR ${where}: ${msg}`);
  errors++;
};
const warn = (where, msg) => {
  console.warn(`[lint-prose] warn  ${where}: ${msg}`);
  warnings++;
};
const rx = (p) => new RegExp(p, 'gi');
const count = (text, p) => (text.match(rx(p)) || []).length;
const words = (t) => t.split(/\s+/).filter(Boolean);
const norm = (t) =>
  t
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/[^a-z0-9' ]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
// [[target:id::Label]] -> Label; [[warm:x]] -> x
const plain = (t) => t.replace(/\[\[target:[^\]]*?::([^\]]*)\]\]/g, '$1').replace(/\[\[(?:warm|cold):([^\]]*)\]\]/g, '$1');
const ngrams = (t, n) => {
  const w = norm(t).split(' ').filter(Boolean);
  const out = new Set();
  for (let i = 0; i + n <= w.length; i++) out.add(w.slice(i, i + n).join(' '));
  return out;
};

// ---------- Parse Ink into player-facing lines ----------
function walkInk(dir) {
  const out = [];
  for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, item.name);
    if (item.isDirectory()) {
      if (item.name === 'compiled' || item.name === 'shared') continue;
      out.push(...walkInk(full));
    } else if (item.name.endsWith('.ink') && item.name !== 'main.ink') {
      out.push(full);
    }
  }
  return out;
}

function parseTags(str) {
  const tags = {};
  for (const m of str.matchAll(/#\s*([a-z_]+)(?::\s*([^#\]]*))?/gi)) {
    const k = m[1].toLowerCase();
    const v = (m[2] || '').trim();
    tags[k] = tags[k] ? `${tags[k]},${v}` : v;
  }
  return tags;
}

function parseInk(fullPath) {
  const file = path.relative(DIALOGUE_DIR, fullPath).replace(/\\/g, '/');
  const src = fs.readFileSync(fullPath, 'utf8').split(/\r?\n/);
  const lines = [];
  let knot = '';
  let tags = {};
  src.forEach((raw, i) => {
    const line = raw.trim();
    const where = `${file}:${i + 1}`;
    if (!line || line.startsWith('//') || /^(VAR|EXTERNAL|CONST|INCLUDE)\b/.test(line)) return;
    const knotMatch = line.match(/^={2,}\s*(?:function\s+)?([A-Za-z0-9_]+)/);
    if (knotMatch) {
      knot = knotMatch[1];
      tags = {};
      return;
    }
    if (line.startsWith('#')) {
      tags = parseTags(line);
      return;
    }
    const choice = line.match(/^[*+]+\s*(?:\{[^}]*\}\s*)*\[(.*)\]\s*$/);
    if (choice) {
      const inner = choice[1];
      const text = inner.replace(/#.*$/, '').trim().replace(/^"|"$/g, '');
      const ct = parseTags(inner);
      if (text) lines.push({ where, file, knot, speaker: 'player', text: plain(text), raw: inner, callback: ct.callback || '' });
      return;
    }
    if (/^(~|->|<-|\{|\})/.test(line) || /^-(\s|$)/.test(line) || /^else\b/.test(line)) return;
    const tagIdx = line.indexOf(' #');
    const body = tagIdx === -1 ? line : line.slice(0, tagIdx);
    const inlineTags = tagIdx === -1 ? {} : parseTags(line.slice(tagIdx));
    const text = body.trim().replace(/^"|"$/g, '');
    if (!text) return;
    const speaker = inlineTags.speaker || tags.speaker || 'unknown';
    const callback = inlineTags.callback || tags.callback || '';
    lines.push({ where, file, knot, speaker, text: plain(text), raw: line, callback });
    tags = {};
  });
  return lines;
}

const shiftOf = (file) => Number((file.match(/shift(\d+)/) || [])[1] || 1);
const all = [];
for (const full of walkInk(DIALOGUE_DIR)) {
  for (const l of parseInk(full)) all.push({ ...l, shift: shiftOf(l.file) });
}
const isBriefing = (l) => RULES.briefingKnots.includes(l.knot);
const isFinale = (l) => RULES.finaleKnots.includes(l.knot);
const isStage = (l) => /^\[[^\[].*\]$/.test(l.text);

// ---------- Hard rules on Ink ----------
for (const l of all) {
  if (/\[\[(warm|cold):/.test(l.raw)) err(l.where, 'inline [[warm:]]/[[cold:]] highlight markup is retired');
  if (RULES.retiredSpeakers.includes(l.speaker)) err(l.where, `retired psyche speaker "${l.speaker}" (psyche voices live only in anomalies.json margin notes)`);
  for (const s of RULES.spoilers) {
    if (!isFinale(l) && l.shift < s.earliestShift && count(l.text, s.pattern)) {
      err(l.where, `${s.id} is not allowed before Shift ${s.earliestShift}: "${l.text}"`);
    }
  }
  if (!isFinale(l)) for (const t of RULES.themePatterns) if (count(l.text, t)) err(l.where, `states the theme ("${t}"): "${l.text}"`);
  for (const [name, p] of Object.entries(RULES.retiredMotifs)) if (count(l.text, p)) err(l.where, `retired motif "${name}": "${l.text}"`);
}

// Ledger facts after the briefing (per shift)
for (const f of RULES.facts) {
  const byShift = {};
  for (const l of all) {
    if (isBriefing(l) || isFinale(l) || isStage(l) || !count(l.text, f.pattern)) continue;
    (byShift[l.shift] ||= []).push(l);
  }
  for (const [shift, hits] of Object.entries(byShift)) {
    if (hits.length > f.maxPerShiftAfterBriefing) {
      for (const h of hits.slice(f.maxPerShiftAfterBriefing)) {
        err(h.where, `${f.id} restated after the briefing (${hits.length} in Shift ${shift}, max ${f.maxPerShiftAfterBriefing}): "${h.text}"`);
      }
    }
  }
}

// Motif budget: first use free; every later use needs # callback:<motif>; max one callback per motif per shift
for (const [name, p] of Object.entries(RULES.motifs)) {
  // A line within 4 source lines of the previous use, in the same knot, belongs to the same exchange.
  const lineNo = (l) => Number(l.where.split(':').pop());
  const hits = all.filter((l) => count(l.text, p)).filter((l, i, arr) => {
    const prev = arr[i - 1];
    return !(prev && prev.file === l.file && prev.knot === l.knot && lineNo(l) - lineNo(prev) <= 4);
  });
  const tagged = (l) => l.callback.split(',').map((s) => s.trim()).includes(name);
  const untagged = hits.filter((l) => !tagged(l));
  for (const h of untagged.slice(1)) err(h.where, `motif "${name}" used again without # callback:${name} (first use ${untagged[0].where}): "${h.text}"`);
  const perShift = {};
  for (const h of hits.filter(tagged)) perShift[h.shift] = (perShift[h.shift] || 0) + 1;
  for (const [s, n] of Object.entries(perShift)) if (n > 1) err(`shift ${s}`, `motif "${name}" has ${n} callbacks (max 1 per shift)`);
}

// Copied lines (Ink + margin notes)
const corpus = all.map((l) => ({ where: l.where, text: l.text }));
let anomalies = [];
if (fs.existsSync(ANOMALIES_PATH)) {
  const raw = JSON.parse(fs.readFileSync(ANOMALIES_PATH, 'utf8'));
  anomalies = Array.isArray(raw) ? raw : raw.anomalies ?? [];
  for (const a of anomalies) {
    const pe = a.postScanEcho ?? {};
    for (const k of ['psycheLine', 'dossierFinding']) if (pe[k]) corpus.push({ where: `anomalies:${a.id}.${k}`, text: pe[k] });
  }
}
const seen = new Map();
for (const c of corpus) {
  if (words(c.text).length < RULES.duplicateLineMinWords) continue;
  const k = norm(c.text);
  if (seen.has(k)) err(c.where, `line copied from ${seen.get(k)}: "${c.text}"`);
  else seen.set(k, c.where);
}
// Near-copies: an Ink line sharing 7+ consecutive words with a margin note or another Ink line
{
  const N = 7;
  const owners = new Map();
  for (const c of corpus) {
    for (const g of ngrams(c.text, N)) {
      const prev = owners.get(g);
      if (prev && prev !== c.where && norm(c.text) !== norm(corpus.find((x) => x.where === prev)?.text ?? '')) {
        err(c.where, `shares "${g}" with ${prev}`);
      } else if (!prev) owners.set(g, c.where);
    }
  }
}

// Casting-audition lines (CHARACTER_BIBLE.md §3) must never be reused
if (fs.existsSync(BIBLE_PATH)) {
  const bible = fs.readFileSync(BIBLE_PATH, 'utf8');
  const sec = bible.split(/^## 3\./m)[1] ?? '';
  const auditions = [...sec.matchAll(/`"([^"]+)"`/g)].map((m) => m[1]);
  const grams = new Set(auditions.flatMap((a) => [...ngrams(a, RULES.auditionOverlapWords)]));
  for (const l of all) {
    for (const g of ngrams(l.text, RULES.auditionOverlapWords)) {
      if (grams.has(g)) {
        err(l.where, `reuses casting-audition wording "${g}" (CHARACTER_BIBLE.md §3 is for voice tests only)`);
        break;
      }
    }
  }
}

// ---------- Style warnings on Ink ----------
for (const l of all) {
  const n = words(l.text).length;
  if (n > RULES.softMaxWordsPerLine) warn(l.where, `${n} words (soft max ${RULES.softMaxWordsPerLine})`);
  for (const w of RULES.avoidWords) if (count(l.text, `\\b${w}\\b`)) warn(l.where, `avoid-list word "${w}"`);
  if (/\b(\w+) as (?:a |an )?\w+(?: \w+)?, (?:\w+ )?as (?:a |an )?\w+/i.test(l.text)) warn(l.where, `mirrored "X as A, Y as B" construction`);
}
const bySpeaker = {};
for (const l of all) {
  const s = (bySpeaker[l.speaker] ||= { w: 0, d: 0 });
  s.w += words(l.text).length;
  s.d += (l.text.match(/—/g) || []).length;
}
for (const [sp, s] of Object.entries(bySpeaker)) {
  const rate = s.w ? (100 * s.d) / s.w : 0;
  if (s.w > 40 && rate > RULES.maxEmdashPer100Words) warn(sp, `${rate.toFixed(1)} em-dashes per 100 words (max ${RULES.maxEmdashPer100Words})`);
}
const grams = new Map();
for (const l of all) {
  for (const g of ngrams(l.text, RULES.ngramSize)) grams.set(g, [...(grams.get(g) || []), l.where]);
}
for (const [g, at] of grams) if (at.length > RULES.ngramMaxRepeats) warn(`"${g}"`, `repeated ${at.length}x (${at.join(', ')})`);

// ---------- Codex ----------
function checkText(where, t, shift) {
  for (const s of RULES.spoilers) if (shift < s.earliestShift && count(t, s.pattern)) err(where, `${s.id} visible before Shift ${s.earliestShift}`);
  for (const w of RULES.avoidWords) if (count(t, `\\b${w}\\b`)) warn(where, `avoid-list word "${w}"`);
  for (const [name, p] of Object.entries(RULES.retiredMotifs)) if (count(t, p)) warn(where, `retired motif "${name}"`);
  if (shift < 5) for (const th of RULES.themePatterns) if (count(t, th)) err(where, `states the theme before the finale ("${th}")`);
}
if (fs.existsSync(CODEX_PATH)) {
  const codex = JSON.parse(fs.readFileSync(CODEX_PATH, 'utf8'));
  for (const e of codex.entries ?? []) {
    const stageShift = (st) => st.unlock?.minShift ?? 1;
    const entryShift = Math.min(...(e.stages ?? [{ unlock: {} }]).map(stageShift));
    const texts = [
      ...['title', 'subtitle', 'plateCaption', 'nextHint'].filter((k) => e[k]).map((k) => [k, e[k], entryShift]),
      ...Object.entries(e.annotations ?? {}).map(([k, v]) => [`annotations.${k}`, v, entryShift]),
      ...(e.stages ?? []).map((st) => [`stages.${st.id}`, `${st.heading ?? ''} ${st.tag ?? ''} ${st.body ?? ''}`, stageShift(st)]),
    ];
    for (const [k, t, shift] of texts) checkText(`codex:${e.id}.${k}`, t, shift);
  }
  for (const c of codex.categories ?? []) checkText(`codex:category.${c.id}`, `${c.label} ${c.description ?? ''}`, 1);
  const walk = (obj, where) => {
    if (typeof obj === 'string') checkText(where, obj, 1);
    else if (obj && typeof obj === 'object') for (const [k, v] of Object.entries(obj)) walk(v, `${where}.${k}`);
  };
  walk(codex.dynamicTemplates ?? {}, 'codex:dynamicTemplates');
}

// ---------- Margin notes & briefs (anomalies.json) ----------
for (const a of anomalies) {
  const shift = a.spoilerFloorShift ?? 1;
  const pe = a.postScanEcho ?? {};
  const pb = a.preScanBrief ?? {};
  for (const [k, v] of Object.entries({ ...pb, psycheLine: pe.psycheLine, dossierFinding: pe.dossierFinding })) {
    if (typeof v === 'string') checkText(`anomalies:${a.id}.${k}`, v, shift);
  }
}

if (errors) {
  console.error(`[lint-prose] FAILED: ${errors} error(s), ${warnings} warning(s).`);
  process.exit(1);
}
console.log(`[lint-prose] PASS: ${all.length} Ink lines, ${corpus.length - all.length} margin notes and the codex checked; ${warnings} style warning(s).`);
