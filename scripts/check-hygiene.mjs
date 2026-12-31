import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(process.cwd());
const SRC_DIR = path.join(ROOT, 'src');
const TESTS_DIR = path.join(ROOT, 'tests');
const SCRIPTS_DIR = path.join(ROOT, 'scripts');

function walkFiles(dir, exts) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...walkFiles(full, exts));
    } else if (exts.some((ext) => entry.name.endsWith(ext))) {
      out.push(full);
    }
  }
  return out;
}

const srcTsFiles = walkFiles(SRC_DIR, ['.ts']).map((f) => path.relative(ROOT, f).replace(/\\/g, '/'));
const testTsFiles = walkFiles(TESTS_DIR, ['.ts']).map((f) => path.relative(ROOT, f).replace(/\\/g, '/'));
const allTsSet = new Set(srcTsFiles);

let errors = 0;

// 1. Dead / Unimported Source File Check
const importedSrcFiles = new Set();
const IMPORT_RE =
  /(?:import|export)\s+[^'"]*?from\s+['"](\.[^'"]+)['"]|import\s*\(\s*['"](\.[^'"]+)['"]\s*\)|import\s+['"](\.[^'"]+)['"]/g;

for (const relFile of [...srcTsFiles, ...testTsFiles]) {
  const absFile = path.join(ROOT, relFile);
  const srcDir = path.dirname(relFile);
  const content = fs.readFileSync(absFile, 'utf8');
  for (const m of content.matchAll(IMPORT_RE)) {
    const spec = m[1] || m[2] || m[3];
    if (!spec) continue;
    const resolvedBase = path.posix.normalize(path.posix.join(srcDir, spec));
    for (const candidate of [resolvedBase, `${resolvedBase}.ts`, `${resolvedBase}/index.ts`]) {
      if (allTsSet.has(candidate)) {
        importedSrcFiles.add(candidate);
      }
    }
  }
}

const registrySrc = fs.readFileSync(path.join(ROOT, 'src/engine/minigames/MinigameRegistry.ts'), 'utf8');
const ENTRYPOINT_EXEMPT = new Set(['src/main.ts', 'src/vite-env.d.ts']);

for (const relFile of srcTsFiles) {
  if (ENTRYPOINT_EXEMPT.has(relFile)) continue;
  if (!importedSrcFiles.has(relFile)) {
    console.error(`[check-hygiene] Unimported/orphaned TypeScript module: ${relFile}`);
    errors++;
  }
  if (/^src\/engine\/minigames\/games\/.*Game\.ts$/.test(relFile)) {
    const baseName = path.basename(relFile, '.ts');
    if (!registrySrc.includes(`./games/${baseName}`)) {
      console.error(`[check-hygiene] Minigame file not registered in MinigameRegistry.ts: ${relFile}`);
      errors++;
    }
  }
}

// 2. Orphaned Content JSON Check
const contentDir = path.join(ROOT, 'src', 'content');
const jsonFiles = fs
  .readdirSync(contentDir)
  .filter((f) => f.endsWith('.json'))
  .map((f) => path.posix.join('src/content', f));

const referenceCorpus = [
  ...srcTsFiles.map((f) => fs.readFileSync(path.join(ROOT, f), 'utf8')),
  ...walkFiles(SCRIPTS_DIR, ['.mjs', '.py']).map((f) => fs.readFileSync(f, 'utf8')),
].join('\n');

for (const relJson of jsonFiles) {
  const base = path.basename(relJson);
  if (!referenceCorpus.includes(base)) {
    console.error(`[check-hygiene] Orphaned content JSON (unreferenced in src/ or scripts/): ${relJson}`);
    errors++;
  }
}

// 3. Zombie Architecture Regression Guard
const ZOMBIE_TOKENS = [
  { token: 'coupled_showcase', allowIn: new Set() },
  { token: 'StuckTimeDirector', allowIn: new Set() },
  { token: 'LatchController', allowIn: new Set() },
  { token: 'requiresRawResidual', allowIn: new Set() },
  { token: 'pareidoliaChance', allowIn: new Set() },
  { token: 'overclockRiskMul', allowIn: new Set() },
  { token: 'choice-affinity-dot', allowIn: new Set() },
  // Only valid in StateStore.ts (v6->v7 save migration) & AppShell.ts
  { token: 'target_inspect', allowIn: new Set(['src/engine/gameState.ts', 'src/ui/shell/AppShell.ts']) },
];

const scanFiles = walkFiles(SRC_DIR, ['.ts', '.css', '.ink', '.json']).map((f) =>
  path.relative(ROOT, f).replace(/\\/g, '/')
);

for (const relFile of scanFiles) {
  const content = fs.readFileSync(path.join(ROOT, relFile), 'utf8');
  for (const rule of ZOMBIE_TOKENS) {
    if (rule.allowIn.has(relFile)) continue;
    if (content.includes(rule.token)) {
      console.error(`[check-hygiene] Retired zombie architecture token "${rule.token}" found in ${relFile}`);
      errors++;
    }
  }
}

// 4. Dangling unlocksStoryletId & Unused Star/Sky Catalog Check
const anomaliesData = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/content/anomalies.json'), 'utf8'));
const storyletsData = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/content/storylets.json'), 'utf8'));
const validStoryletIds = new Set((storyletsData.storylets ?? []).map((s) => s.id));

for (const anomaly of anomaliesData.anomalies ?? []) {
  const unlockId = anomaly.postScanEcho?.unlocksStoryletId;
  if (unlockId && !validStoryletIds.has(unlockId)) {
    console.error(
      `[check-hygiene] Dangling postScanEcho.unlocksStoryletId "${unlockId}" on anomaly "${anomaly.id}"`
    );
    errors++;
  }
}

const catalogCandidates = [
  ...walkFiles(path.join(ROOT, 'assets', 'astro'), ['.bin', '.json']),
  ...walkFiles(path.join(ROOT, 'public', 'catalogs'), ['.bin', '.json', '.csv']),
];
for (const catAbs of catalogCandidates) {
  const base = path.basename(catAbs);
  if (!referenceCorpus.includes(base)) {
    console.error(
      `[check-hygiene] Unused astronomy catalog file (unreferenced in src/ or scripts/): ${path.relative(ROOT, catAbs).replace(/\\/g, '/')}`
    );
    errors++;
  }
}

// 5. Engine Prose Ratchet (docs/ARCHITECTURE.md §1.2: zero hardcoded prose in src/engine/)
// Flags sentence-like string literals (>= 4 words, >= 2 lowercase words, no code punctuation).
// Legacy per-minigame copy is capped by scripts/hygiene-prose-baseline.json until moved to src/content/.
const PROSE_LITERAL_RE = /(['"`])((?:\\.|(?!\1)[^\\\n])*)\1/g;
const PROSE_CODE_HINT_RE = /(rgba?\(|\dpx|serif|monospace|ease|translate|vec[234]|uniform|gl_)/;

function isSentenceLikeLiteral(raw) {
  const text = raw.replace(/\$\{[^}]*\}/g, 'X');
  if (/[_/{};=<>]/.test(text) || PROSE_CODE_HINT_RE.test(text)) return false;
  const tokens = text.trim().split(/\s+/).filter((w) => /^[A-Za-z][A-Za-z'’.,:;!?()·-]*$/.test(w));
  const lowerWords = tokens.filter((w) => /^[a-z]/.test(w));
  return tokens.length >= 4 && lowerWords.length >= 2;
}

function findEngineProse(relFile) {
  const hits = [];
  const lines = fs.readFileSync(path.join(ROOT, relFile), 'utf8').split('\n');
  lines.forEach((line, idx) => {
    const trimmed = line.trim();
    if (trimmed.startsWith('//') || trimmed.startsWith('*') || trimmed.startsWith('/*')) return;
    if (/console\.|new Error\(|throw /.test(line)) return;
    for (const m of line.matchAll(PROSE_LITERAL_RE)) {
      if (isSentenceLikeLiteral(m[2])) hits.push(`${relFile}:${idx + 1}: ${m[2].slice(0, 90)}`);
    }
  });
  return hits;
}

const proseBaseline = JSON.parse(fs.readFileSync(path.join(SCRIPTS_DIR, 'hygiene-prose-baseline.json'), 'utf8')).files ?? {};
let engineProseTotal = 0;
for (const relFile of srcTsFiles.filter((f) => f.startsWith('src/engine/'))) {
  const hits = findEngineProse(relFile);
  engineProseTotal += hits.length;
  const allowed = proseBaseline[relFile] ?? 0;
  if (hits.length > allowed) {
    console.error(
      `[check-hygiene] Hardcoded prose in ${relFile}: ${hits.length} sentence-like literal(s), baseline allows ${allowed}. Move player-facing copy to src/content/ (ui_copy.json, minigames.json, ...):`
    );
    for (const hit of hits) console.error(`    ${hit}`);
    errors++;
  } else if (hits.length < allowed) {
    console.log(
      `[check-hygiene] Note: ${relFile} now has ${hits.length} prose literal(s) (baseline ${allowed}); lower scripts/hygiene-prose-baseline.json.`
    );
  }
}

// 6. Single Dev Mode & Rejected-Option Pruning Guard
const mainSrc = fs.readFileSync(path.join(SRC_DIR, 'main.ts'), 'utf8');
const FORBIDDEN_STUDIO_ROUTES = ['review', 'effects', 'visualstudio', 'minigamestudio', 'endgamestudio', 'dreamstudio', 'studio', 'cast'];
for (const route of FORBIDDEN_STUDIO_ROUTES) {
  if (new RegExp(`params\\.get\\(['"]${route}['"]\\)`).test(mainSrc)) {
    console.error(`[check-hygiene] Standalone studio route "?${route}=" found in src/main.ts; keep a single unified ?dev=1 mode.`);
    errors++;
  }
}

const studioFiles = walkFiles(path.join(SRC_DIR, 'studio'), ['.ts', '.css']).map((f) =>
  path.relative(ROOT, f).replace(/\\/g, '/')
);
const studioReachable = new Set();
const studioQueue = ['src/studio/live/LiveGameTuner.ts'];
while (studioQueue.length > 0) {
  const rel = studioQueue.shift();
  if (studioReachable.has(rel)) continue;
  const abs = path.join(ROOT, rel);
  if (!fs.existsSync(abs)) continue;
  studioReachable.add(rel);
  const src = fs.readFileSync(abs, 'utf8');
  const dir = path.dirname(rel);
  for (const m of src.matchAll(IMPORT_RE)) {
    const spec = m[1] || m[2] || m[3];
    if (!spec) continue;
    const base = path.posix.normalize(path.posix.join(dir, spec));
    for (const cand of [base, `${base}.ts`, `${base}/index.ts`]) {
      if (cand.startsWith('src/studio/') && fs.existsSync(path.join(ROOT, cand)) && !studioReachable.has(cand)) {
        studioQueue.push(cand);
      }
    }
  }
}
for (const sf of studioFiles) {
  if (!studioReachable.has(sf)) {
    console.error(`[check-hygiene] Unreachable src/studio file (prune rejected/dead visual tooling): ${sf}`);
    errors++;
  }
}

const looksSrc = fs.readFileSync(path.join(SRC_DIR, 'studio/live/liveGameLooks.ts'), 'utf8');
const detectorSrc = fs.readFileSync(path.join(SRC_DIR, 'studio/live/liveGameDetector.ts'), 'utf8');
const sceneLooksBlock = looksSrc.match(/export const LIVE_SCENE_LOOKS[\s\S]*?\n\};/)?.[0] ?? '';
const fineFnBlock = looksSrc.match(/export function visibleFineTuneControls[\s\S]*?\n\}/)?.[0] ?? '';
const lookFieldsBlock = looksSrc.match(/export const LOOK_FIELDS[\s\S]*?\n\};/)?.[0] ?? '';
for (const m of lookFieldsBlock.matchAll(/^  ([a-zA-Z0-9_]+): \{ label:/gm)) {
  if (!sceneLooksBlock.includes(`'${m[1]}'`)) {
    console.error(`[check-hygiene] Dead LOOK_FIELDS entry "${m[1]}" in liveGameLooks.ts (not in LIVE_SCENE_LOOKS). Prune rejected option.`);
    errors++;
  }
}
const fineSpecsBlock = looksSrc.match(/const FINE_CONTROL_SPECS[\s\S]*?\n\};/)?.[0] ?? '';
for (const m of fineSpecsBlock.matchAll(/^  ([a-zA-Z0-9_]+): \{/gm)) {
  if (!fineFnBlock.includes(`'${m[1]}'`)) {
    console.error(`[check-hygiene] Dead FINE_CONTROL_SPECS entry "${m[1]}" in liveGameLooks.ts (not returned by visibleFineTuneControls). Prune rejected option.`);
    errors++;
  }
}

const overlaySrc = fs.readFileSync(path.join(SRC_DIR, 'studio/visual/renderers/OverlayEffectsCanvas.ts'), 'utf8');
for (const m of overlaySrc.matchAll(/case '([a-z0-9_]+)':/g)) {
  if (!detectorSrc.includes(m[1]) && !looksSrc.includes(m[1])) {
    console.error(`[check-hygiene] Dead OverlayEffectsCanvas case "${m[1]}" (unused by live tuner). Prune rejected effect.`);
    errors++;
  }
}
const cosmicSrc = fs.readFileSync(path.join(SRC_DIR, 'studio/visual/renderers/CosmicStageRenderer.ts'), 'utf8');
const subjUnion = cosmicSrc.match(/export type CosmicSubjectKind\s*=([\s\S]*?);/)?.[1] ?? '';
for (const m of subjUnion.matchAll(/'([a-z0-9_]+)'/g)) {
  if (!detectorSrc.includes(m[1]) && !looksSrc.includes(m[1])) {
    console.error(`[check-hygiene] Dead CosmicSubjectKind "${m[1]}" in CosmicStageRenderer.ts (unused by live tuner). Prune rejected subject.`);
    errors++;
  }
}

if (errors > 0) {
  console.error(`[check-hygiene] FAILED with ${errors} hygiene issue(s).`);
  process.exit(1);
}

console.log(
  `[check-hygiene] PASS (${srcTsFiles.length} TS modules imported, ${jsonFiles.length} content JSONs active, ${catalogCandidates.length} catalog file(s) active, 0 dangling storylet unlocks, 0 retired zombie symbols, ${studioReachable.size}/${studioFiles.length} studio files live, 0 dead visual options, ${engineProseTotal} legacy engine prose literal(s) within baseline).`
);
