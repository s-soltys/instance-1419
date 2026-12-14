#!/usr/bin/env node
// Validates every site/<date>/day.json and site/weeks/<id>/report.json, then rebuilds site/ledger.json.
// Usage: node tools/build.mjs [--check]   (--check: validate only, fail if ledger.json is stale)
import fs from 'node:fs';
import path from 'node:path';

const SITE = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..', 'site');
const STATUSES = ['open', 'answered', 'building', 'shipped', 'blocked', 'parked', 'declined'];
const OWNERS = ['storyteller', 'ux', 'art', 'audio', 'architect', 'qa', 'producer'];
const KINDS = ['choice', 'quiz', 'rank', 'open'];
const BLOCKS = ['text', 'callout', 'image', 'video', 'frame', 'svg', 'compare', 'html'];
const errors = [];
const err = (where, msg) => errors.push(`${where}: ${msg}`);

function checkMedia(dir, where, blocks) {
  for (const b of blocks || []) {
    if (!BLOCKS.includes(b.type)) err(where, `unknown block type ${b.type}`);
    for (const k of ['src', 'poster', 'before', 'after']) {
      const v = b[k];
      if (!v || /^https?:/.test(v)) continue;
      const f = path.resolve(dir, v.split(/[?#]/)[0]);
      if (!fs.existsSync(f)) err(where, `missing media ${v}`);
      else if (fs.statSync(f).size > 2 * 1024 * 1024) err(where, `${v} is over 2 MB; compress it`);
    }
  }
}

const days = [];
for (const name of fs.readdirSync(SITE).sort()) {
  if (!/^\d{4}-\d{2}-\d{2}(-\d+)?$/.test(name)) continue;
  const dir = path.join(SITE, name);
  if (!fs.existsSync(path.join(dir, 'index.html'))) err(name, 'missing index.html (copy day.template.html)');
  let day;
  try { day = JSON.parse(fs.readFileSync(path.join(dir, 'day.json'), 'utf8')); } catch (e) { err(name, `day.json: ${e.message}`); continue; }
  if (day.date !== name) err(name, `date field ${day.date} != folder`);
  if (!Array.isArray(day.pitches) || !day.pitches.length) { err(name, 'no pitches'); continue; }
  const ids = new Set();
  const counts = {};
  for (const p of day.pitches) {
    const w = `${name}/${p.id}`;
    if (!p.id || ids.has(p.id)) err(w, 'missing or duplicate id');
    ids.add(p.id);
    if (!p.title) err(w, 'missing title');
    if (!p.why) err(w, 'missing why');
    const kind = p.kind || 'choice';
    if (!KINDS.includes(kind)) err(w, `bad kind ${kind}`);
    if (kind !== 'open' && !(p.variants || []).length) err(w, 'needs variants');
    const keys = new Set();
    for (const v of p.variants || []) {
      if (!v.key || keys.has(v.key)) err(w, `bad variant key ${v.key}`);
      keys.add(v.key);
      if (!v.label) err(w, `variant ${v.key} needs label`);
      checkMedia(dir, `${w}/${v.key}`, v.blocks);
    }
    checkMedia(dir, w, p.blocks);
    if (p.owner && !OWNERS.includes(p.owner)) err(w, `unknown owner ${p.owner}`);
    const st = p.status || 'open';
    if (!STATUSES.includes(st)) err(w, `bad status ${st}`);
    counts[st] = (counts[st] || 0) + 1;
  }
  for (const t of day.team || []) {
    if (!OWNERS.includes(t.owner)) err(name, `team: unknown owner ${t.owner}`);
    if (t.status && !['on-track', 'worried', 'blocked'].includes(t.status)) err(name, `team: bad status ${t.status}`);
  }
  for (const it of day.outcomes?.items || []) checkMedia(dir, `${name}/outcomes`, it.blocks);
  days.push({ date: name, title: day.title || '', counts, reply: day.reply || undefined, shipped: Boolean(day.outcomes) || undefined });
}

const weeks = [];
const wdir = path.join(SITE, 'weeks');
if (fs.existsSync(wdir)) {
  for (const id of fs.readdirSync(wdir).sort()) {
    const dir = path.join(wdir, id);
    let r;
    try { r = JSON.parse(fs.readFileSync(path.join(dir, 'report.json'), 'utf8')); } catch (e) { err(`weeks/${id}`, e.message); continue; }
    if (!fs.existsSync(path.join(dir, 'index.html'))) err(`weeks/${id}`, 'missing index.html (copy report.template.html)');
    for (const s of r.sections || []) checkMedia(dir, `weeks/${id}`, s.blocks);
    weeks.push({ id, title: r.title, summary: r.summary || '', path: `./weeks/${id}/` });
  }
}

const ledger = JSON.stringify({ days, weeks }, null, 2) + '\n';
const ledgerPath = path.join(SITE, 'ledger.json');
if (errors.length) { console.error(errors.map((e) => `✗ ${e}`).join('\n')); process.exit(1); }
if (process.argv.includes('--check')) {
  if (fs.readFileSync(ledgerPath, 'utf8') !== ledger) { console.error('✗ ledger.json is stale: run node tools/build.mjs'); process.exit(1); }
} else fs.writeFileSync(ledgerPath, ledger);
const open = days.reduce((n, d) => n + (d.counts.open || 0), 0);
console.log(`✓ ${days.length} day(s), ${weeks.length} week(s), ${open} open pitch(es)`);
