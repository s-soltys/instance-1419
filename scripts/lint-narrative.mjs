import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {
  dedupeEntries,
  extractLinesFromInk,
  isVoPendingInk,
  resolveAnchorsDir,
  sha256File,
  stripInlineMarkup,
  walkInkFiles,
} from './voice-extract.mjs';
import {
  analyzePunctuationAlignment,
  CUTOFF_DANGLING_WORDS,
  endsWithCutoffDash,
  normalizeWordsForWer,
} from './voice-qa-rules.mjs';

const ROOT = path.resolve(process.cwd());
const DIALOGUE_DIR = path.join(ROOT, 'src', 'content', 'dialogue');
const COMPILED_DIR = path.join(DIALOGUE_DIR, 'compiled');
const VOICE_SCRIPT = path.join(COMPILED_DIR, 'voice_script.json');
const VOICE_RUNTIME = path.join(COMPILED_DIR, 'voice_runtime.json');
const VOICE_PROFILES_PATH = path.join(ROOT, 'src', 'content', 'voice_profiles.json');
const PRONUNCIATION_PATH = path.join(ROOT, 'src', 'content', 'pronunciation.json');
const CHARACTERS_PATH = path.join(ROOT, 'src', 'content', 'characters.json');
const ANOMALIES_PATH = path.join(ROOT, 'src', 'content', 'anomalies.json');
const SHIFTS_PATH = path.join(ROOT, 'src', 'content', 'shifts.json');
const STORYLETS_PATH = path.join(ROOT, 'src', 'content', 'storylets.json');
const UI_COPY_PATH = path.join(ROOT, 'src', 'content', 'ui_copy.json');
const MINIGAMES_DIR = path.join(ROOT, 'src', 'engine', 'minigames');
const UI_DIR = path.join(ROOT, 'src', 'ui');

const pronunciationJson = JSON.parse(fs.readFileSync(PRONUNCIATION_PATH, 'utf8'));
const charactersJson = JSON.parse(fs.readFileSync(CHARACTERS_PATH, 'utf8'));
const anomaliesJson = JSON.parse(fs.readFileSync(ANOMALIES_PATH, 'utf8'));
const shiftsJson = JSON.parse(fs.readFileSync(SHIFTS_PATH, 'utf8'));
const storyletsJson = JSON.parse(fs.readFileSync(STORYLETS_PATH, 'utf8'));
const uiCopyJson = fs.existsSync(UI_COPY_PATH) ? JSON.parse(fs.readFileSync(UI_COPY_PATH, 'utf8')) : null;

const VALID_SCALE_CLASSES = new Set([
  'planet',
  'star_system',
  'nebula',
  'galaxy',
  'galaxy_cluster',
  'horizon_anomaly',
]);
const VALID_ANOMALY_ROLES = new Set(['baseline', 'boundary_bleed', 'direct_anomaly']);
const DISALLOWED_IP_TERMS = [/\bMMAcevedo\b/i, /\bqntm\b/i, /\bLena\b/];

function extractMinigameCatalogMeta() {
  const catalogPath = path.join(ROOT, 'src', 'content', 'minigames.json');
  const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'));
  const scalesById = new Map();
  const issues = [];
  for (const mg of catalog.minigames ?? []) {
    const where = `minigames.json entry "${mg.id}"`;
    for (const field of [
      'id',
      'instrumentCode',
      'title',
      'subtitle',
      'physicalPrinciple',
      'physicsArticle',
      'probePurpose',
      'warmthNote',
    ]) {
      if (typeof mg[field] !== 'string' || !mg[field].trim()) {
        issues.push(`[lint-narrative] ${where} missing non-empty "${field}"`);
      }
    }
    for (const rx of DISALLOWED_IP_TERMS) {
      for (const field of ['title', 'subtitle', 'physicalPrinciple', 'physicsArticle', 'probePurpose', 'warmthNote']) {
        if (typeof mg[field] === 'string' && rx.test(mg[field])) {
          issues.push(`[lint-narrative] IP boundary violation (${rx}) in ${where}.${field}`);
        }
      }
    }
    if (!Array.isArray(mg.supportedScales) || mg.supportedScales.length === 0) {
      issues.push(`[lint-narrative] ${where} must declare >= 1 supportedScales`);
    }
    for (const scale of mg.supportedScales ?? []) {
      if (!VALID_SCALE_CLASSES.has(scale)) {
        issues.push(`[lint-narrative] ${where} has unknown scale class "${scale}"`);
      }
    }
    if (typeof mg.supportsAnomalyBleed !== 'boolean') {
      issues.push(`[lint-narrative] ${where} must set boolean supportsAnomalyBleed`);
    }
    if (!Array.isArray(mg.platePool) || mg.platePool.length !== 3) {
      issues.push(`[lint-narrative] ${where} must declare exactly 3 platePool plates`);
    }
    if (!Array.isArray(mg.variantLabels) || mg.variantLabels.length !== 4) {
      issues.push(`[lint-narrative] ${where} must declare exactly 4 variantLabels`);
    }
    if (scalesById.has(mg.id)) {
      issues.push(`[lint-narrative] Duplicate minigame id "${mg.id}" in minigames.json`);
    }
    scalesById.set(mg.id, new Set(mg.supportedScales ?? []));
  }
  return { scalesById, issues };
}

const { scalesById: minigameSupportedScales, issues: minigameCatalogIssues } = extractMinigameCatalogMeta();
const validSpeakers = new Set(Object.keys(charactersJson.characters));
const validMinigames = new Set(minigameSupportedScales.keys());
const validAnomalyIds = new Set(anomaliesJson.anomalies.map((a) => a.id));

const SPEAKER_TAG = /# *speaker:([a-zA-Z0-9_-]+)/g;
const PORTRAIT_TAG = /# *portrait:([a-zA-Z0-9_-]+)/g;
const ID_TAG = /# *id:([a-zA-Z0-9_-]+)/g;
const CHOICE_KIND_TAG = /# *kind:([a-zA-Z0-9_-]+)/g;
const CHOICE_WEIGHT_TAG = /# *weight:([a-zA-Z0-9_-]+)/g;

const VALID_CHOICE_KINDS = new Set(['ask', 'reply', 'action', 'prune']);
const VALID_CHOICE_WEIGHTS = new Set(['explore', 'consequential', 'permanent']);
const INK_WORD_FLOOR = 150;
const INK_WORD_CEILING = 8000;
const TOTAL_INK_WORD_WARNING_CEILING = 45000;
const STRUCTURAL_INK_FILES = new Set(['main.ink', 'shared/vars.ink']);
const VO_CHAR_WARN = 160;
const VO_CHAR_HARD_CAP = 190;

let errors = 0;
for (const issue of minigameCatalogIssues) {
  console.error(issue);
  errors++;
}
const seenLineIds = new Map();

const strictVoiceSync =
  process.argv.includes('--release') ||
  process.argv.includes('--strict-voice-sync') ||
  process.env.VOICE_SYNC_STRICT === '1' ||
  process.env.GITHUB_BASE_REF === 'main' ||
  process.env.GITHUB_REF_NAME === 'main' ||
  process.env.GITHUB_EVENT_NAME === 'release';

// VOICE_SYNC_ADVISORY=1 (set by the main deploy) downgrades only the voice-audio checks
// (missing/stale MP3s, anchors, Voice QA, MP3 format) to warnings, so text changes can ship
// before `npm run generate:voices` catches up. Strict style gates stay blocking, and PR CI
// (ci.yml) still enforces strict voice-sync.
const voiceSyncAdvisory = process.env.VOICE_SYNC_ADVISORY === '1';
const strictVoiceAudio = strictVoiceSync && !voiceSyncAdvisory;

const warnings = [];
function warn(msg) {
  warnings.push(msg);
  console.warn(`[lint-narrative] WARN: ${msg}`);
}

function styleGate(msg) {
  if (strictVoiceSync) {
    console.error(`[lint-narrative] ERROR (strict style gate): ${msg}`);
    errors++;
  } else {
    warn(msg);
  }
}

// 0. [RELATION:*] 1:1 parity across characters.json, .ink files, and pronunciation.json
const pronRelations = pronunciationJson.relations ?? {};
const charRelationKeys = new Set();
for (const m of JSON.stringify(charactersJson).matchAll(/\[RELATION:([A-Z0-9_]+)\]/g)) {
  charRelationKeys.add(m[1]);
}
for (const relKey of charRelationKeys) {
  const spec = pronRelations[relKey];
  if (!spec || typeof spec.possessive !== 'string' || !spec.possessive.trim() || typeof spec.noun !== 'string' || !spec.noun.trim()) {
    console.error(`[lint-narrative] characters.json [RELATION:${relKey}] missing valid possessive/noun entry in pronunciation.json.relations`);
    errors++;
  }
}
for (const pronKey of Object.keys(pronRelations)) {
  if (!charRelationKeys.has(pronKey)) {
    console.error(`[lint-narrative] pronunciation.json.relations key "${pronKey}" has no matching [RELATION:${pronKey}] in characters.json`);
    errors++;
  }
}

function countInkProseWords(rawInk) {
  const cleanedLines = [];
  for (const rawLine of rawInk.split(/\r?\n/)) {
    const trimmed = rawLine.trim();
    if (
      !trimmed ||
      trimmed.startsWith('//') ||
      trimmed.startsWith('===') ||
      trimmed.startsWith('VAR ') ||
      trimmed.startsWith('EXTERNAL ') ||
      trimmed.startsWith('~') ||
      trimmed.startsWith('->') ||
      trimmed.startsWith('<-') ||
      trimmed.startsWith('#') ||
      trimmed === '{' ||
      trimmed === '}' ||
      trimmed.startsWith('- else:') ||
      /^-\s+[a-zA-Z0-9_]+\s*(==|!=|>=|<=|>|<)/.test(trimmed)
    ) {
      continue;
    }
    const noTags = trimmed
      .replace(/#.*$/, '')
      .replace(/^[\*\+]+\s*(\{[^}]*\})?\s*/, '')
      .replace(/->\s*[a-zA-Z0-9_]+\s*$/, '')
      .replace(/\[\[target:[a-z0-9_]+(?:::|\|)([^\]]+)\]\]/gi, '$1')
      .replace(/\[\[(?:warm|cold):([^\]]+)\]\]/gi, '$1');
    cleanedLines.push(noTags);
  }
  const words = cleanedLines.join(' ').match(/\b[a-zA-Z0-9'’-]+\b/g);
  return words ? words.length : 0;
}

// 1. Ink dialogue lint (IP guardrails, valid speakers/portraits, unique line IDs, word budgets, choice enums)
let totalInkWords = 0;
const allInkPaths = walkInkFiles(DIALOGUE_DIR, { includeStructural: true });
for (const fullPath of allInkPaths) {
  const file = path.relative(DIALOGUE_DIR, fullPath).replace(/\\/g, '/');
  const text = fs.readFileSync(fullPath, 'utf8');

  for (const rx of DISALLOWED_IP_TERMS) {
    if (rx.test(text)) {
      console.error(`[lint-narrative] IP boundary violation (${rx}) in ${file}`);
      errors++;
    }
  }

  for (const match of text.matchAll(SPEAKER_TAG)) {
    const id = match[1];
    if (!validSpeakers.has(id)) {
      console.error(`[lint-narrative] Unregistered speaker "${id}" in ${file}`);
      errors++;
    }
  }

  for (const match of text.matchAll(PORTRAIT_TAG)) {
    const id = match[1];
    if (!validSpeakers.has(id)) {
      console.error(`[lint-narrative] Unregistered portrait "${id}" in ${file}`);
      errors++;
    }
  }

  for (const m of text.matchAll(/\[\[target:([a-zA-Z0-9_]+)(?:::|\|)([^\]]+)\]\]/g)) {
    const targetId = m[1];
    if (!validAnomalyIds.has(targetId)) {
      console.error(`[lint-narrative] Invalid [[target:${targetId}|...]] link in ${file}`);
      errors++;
    }
  }

  for (const m of text.matchAll(/\[RELATION:([A-Z0-9_]+)\]/g)) {
    const relKey = m[1];
    if (!pronRelations[relKey] || !charRelationKeys.has(relKey)) {
      console.error(`[lint-narrative] Ink [RELATION:${relKey}] in ${file} missing from characters.json or pronunciation.json.relations`);
      errors++;
    }
  }

  for (const match of text.matchAll(ID_TAG)) {
    const id = match[1];
    if (seenLineIds.has(id)) {
      console.error(`[lint-narrative] Duplicate # id:${id} in ${file} (already used in ${seenLineIds.get(id)})`);
      errors++;
    } else {
      seenLineIds.set(id, file);
    }
  }

  // Check 8: Per-file Ink word budget (floor & ceiling) — skip structural hubs (main.ink, shared/vars.ink)
  if (!STRUCTURAL_INK_FILES.has(file)) {
    const wordCount = countInkProseWords(text);
    totalInkWords += wordCount;
    if (wordCount < INK_WORD_FLOOR || wordCount > INK_WORD_CEILING) {
      console.error(
        `[lint-narrative] Word budget violation in ${file}: ${wordCount} words (expected ${INK_WORD_FLOOR}..${INK_WORD_CEILING})`
      );
      errors++;
    }
  }

  // Check 9: Choice tag enum integrity (# kind:, # weight:)
  for (const line of text.split(/\r?\n/)) {
    if (!/^\s*[\*\+]\s/.test(line)) continue;
    for (const m of line.matchAll(CHOICE_KIND_TAG)) {
      if (!VALID_CHOICE_KINDS.has(m[1])) {
        console.error(`[lint-narrative] Invalid choice # kind:${m[1]} in ${file}`);
        errors++;
      }
    }
    for (const m of line.matchAll(CHOICE_WEIGHT_TAG)) {
      if (!VALID_CHOICE_WEIGHTS.has(m[1])) {
        console.error(`[lint-narrative] Invalid choice # weight:${m[1]} in ${file}`);
        errors++;
      }
    }
  }
}

// 2. Cross-JSON referential integrity & Checks 13–19
if (validMinigames.size === 0) {
  console.error('[lint-narrative] No minigame entries found in src/content/minigames.json');
  errors++;
}

for (const a of anomaliesJson.anomalies) {
  if (!validMinigames.has(a.minigameId)) {
    console.error(`[lint-narrative] Anomaly "${a.id}" references uncurated/unknown minigameId "${a.minigameId}"`);
    errors++;
  }
}

if (!Array.isArray(shiftsJson.shifts) || shiftsJson.shifts.length !== 6) {
  console.error(`[lint-narrative] shifts.json must define exactly 6 shifts (found ${shiftsJson.shifts?.length ?? 0})`);
  errors++;
}

const shiftByAnomalyId = new Map();
const shiftAssignedAnomalies = new Set();
for (const shift of shiftsJson.shifts ?? []) {
  const targets = shift.targetAnomalies ?? [];
  if (targets.length < 2) {
    console.error(`[lint-narrative] Shift ${shift.shift} must define >= 2 targetAnomalies (found ${targets.length})`);
    errors++;
  }
  for (const targetId of targets) {
    if (!validAnomalyIds.has(targetId)) {
      console.error(`[lint-narrative] Shift ${shift.shift} references unknown targetAnomaly "${targetId}"`);
      errors++;
    }
    if (shiftAssignedAnomalies.has(targetId)) {
      console.error(`[lint-narrative] Duplicate shift assignment for anomaly "${targetId}"`);
      errors++;
    }
    shiftAssignedAnomalies.add(targetId);
    shiftByAnomalyId.set(targetId, shift.shift);
  }
}

for (const anomalyId of validAnomalyIds) {
  if (!shiftAssignedAnomalies.has(anomalyId)) {
    console.error(`[lint-narrative] Anomaly "${anomalyId}" is not assigned to any Shift in shifts.json`);
    errors++;
  }
}

const assignedMinigames = new Set(anomaliesJson.anomalies.map((a) => a.minigameId));
for (const mgId of validMinigames) {
  if (!assignedMinigames.has(mgId)) {
    console.error(`[lint-narrative] Minigame "${mgId}" has no anomaly mapping in anomalies.json`);
    errors++;
  }
}

// Multi-file compiled Ink discovery
const compiledInkFiles = fs.existsSync(COMPILED_DIR)
  ? fs.readdirSync(COMPILED_DIR).filter((f) => f.endsWith('.ink.json')).sort()
  : [];
const unionCompiledKnots = new Set();
const compiledStoryTexts = [];
for (const f of compiledInkFiles) {
  const raw = fs.readFileSync(path.join(COMPILED_DIR, f), 'utf8');
  compiledStoryTexts.push(raw);
  const compiled = JSON.parse(raw);
  const rootDict = compiled?.root?.[2] ?? {};
  for (const knotName of Object.keys(rootDict)) {
    unionCompiledKnots.add(knotName);
  }
}
const rawInkCorpus = allInkPaths
  .map((fullPath) => fs.readFileSync(fullPath, 'utf8'))
  .join('\n');

if (compiledInkFiles.length > 0) {
  for (const st of storyletsJson.storylets) {
    if (!unionCompiledKnots.has(st.knot)) {
      console.error(`[lint-narrative] Storylet "${st.id}" points to missing Ink knot "${st.knot}"`);
      errors++;
    }
  }
}

// 3. Anti-HTML rule enforcement in minigames (recursive scan across games/, core/, render/: zero raw <input type="range">)
function scanMinigamesTs(dir) {
  for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, item.name);
    if (item.isDirectory()) {
      scanMinigamesTs(full);
    } else if (item.name.endsWith('.ts')) {
      const src = fs.readFileSync(full, 'utf8');
      if (/type\s*=\s*['"]range['"]/i.test(src)) {
        const rel = path.relative(ROOT, full).replace(/\\/g, '/');
        console.error(`[lint-narrative] Disallowed raw HTML <input type="range"> found in ${rel}`);
        errors++;
      }
    }
  }
}
scanMinigamesTs(MINIGAMES_DIR);

// 4. Codex content canon, IP hygiene, plate manifest & anomaly cross-references
const CODEX_PATH = path.join(ROOT, 'src', 'content', 'codex.json');
const MANIFEST_PATH = path.join(ROOT, 'assets', 'MANIFEST.json');
if (fs.existsSync(CODEX_PATH)) {
  const codexRaw = fs.readFileSync(CODEX_PATH, 'utf8');
  for (const rx of DISALLOWED_IP_TERMS) {
    if (rx.test(codexRaw)) {
      console.error(`[lint-narrative] IP boundary violation (${rx}) in codex.json`);
      errors++;
    }
  }
  const codexJson = JSON.parse(codexRaw);
  const manifestAssets = new Set(
    JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8')).assets.map((a) => a.path)
  );
  const expectedCategories = ['systems', 'instruments', 'world'];
  const actualCategories = (codexJson.categories ?? []).map((c) => c.id);
  if (
    codexJson.schema_version !== 3 ||
    actualCategories.length !== expectedCategories.length ||
    expectedCategories.some((id, idx) => actualCategories[idx] !== id)
  ) {
    console.error(
      `[lint-narrative] codex.json must use schema_version: 3 and categories [${expectedCategories.join(', ')}] (found v${codexJson.schema_version}, [${actualCategories.join(', ')}])`
    );
    errors++;
  }
  const validCategories = new Set(actualCategories);
  const seenCodexIds = new Set();
  const validCodexUnlockKeys = new Set();

  for (const entry of codexJson.entries ?? []) {
    if (seenCodexIds.has(entry.id)) {
      console.error(`[lint-narrative] Duplicate codex entry id "${entry.id}"`);
      errors++;
    }
    seenCodexIds.add(entry.id);

    if (!validCategories.has(entry.category) || entry.category !== 'world') {
      console.error(`[lint-narrative] Codex static entry "${entry.id}" must belong to "world" category (found "${entry.category}")`);
      errors++;
    }
    if (entry.targetId && !validAnomalyIds.has(entry.targetId)) {
      console.error(`[lint-narrative] Codex entry "${entry.id}" references unknown targetId "${entry.targetId}"`);
      errors++;
    }
    if (entry.plateAsset && !manifestAssets.has(entry.plateAsset)) {
      console.error(`[lint-narrative] Codex entry "${entry.id}" references unmanifested plateAsset "${entry.plateAsset}"`);
      errors++;
    }
    for (const stage of entry.stages ?? []) {
      const cond = stage.unlock ?? {};
      if (cond.codexUnlock) {
        validCodexUnlockKeys.add(cond.codexUnlock);
      }
      if (
        (cond.always || (typeof cond.minShift === 'number' && cond.minShift <= 2)) &&
        /\b(?:93[- ]billion|93[- ]?BLY|simulation dome|synthetic sky|rest[- ]frame|spherical enclosure)\b/i.test(
          stage.body ?? ''
        )
      ) {
        console.error(
          `[lint-narrative] Codex Shift 1–2 stage "${entry.id}.${stage.id}" leaks late-game Shift 3–6 spoiler`
        );
        errors++;
      }
      if (cond.scannedAnomaly && !validAnomalyIds.has(cond.scannedAnomaly)) {
        console.error(`[lint-narrative] Codex stage "${entry.id}.${stage.id}" references unknown scannedAnomaly "${cond.scannedAnomaly}"`);
        errors++;
      }
      if (cond.decodedTarget && !validAnomalyIds.has(cond.decodedTarget)) {
        console.error(`[lint-narrative] Codex stage "${entry.id}.${stage.id}" references unknown decodedTarget "${cond.decodedTarget}"`);
        errors++;
      }
    }
  }
  for (const requiredWorldId of ['inst_prior_copies', 'horizon_enclosure']) {
    if (!seenCodexIds.has(requiredWorldId)) {
      console.error(`[lint-narrative] codex.json missing required "world" entry "${requiredWorldId}"`);
      errors++;
    }
  }

  for (const m of rawInkCorpus.matchAll(/# *codex:([a-zA-Z0-9_-]+)/g)) {
    const codexId = m[1];
    if (!seenCodexIds.has(codexId) && !validCodexUnlockKeys.has(codexId)) {
      console.error(`[lint-narrative] Ink # codex:${codexId} references unknown codex.json entry or codexUnlock key`);
      errors++;
    }
  }
}

// 5. Anti-HTML rule enforcement on player-facing SettingsView & CodexView + Check 10: Zero Warm/Cold spoiler dots in UI
for (const relView of ['src/ui/views/SettingsView.ts', 'src/ui/views/CodexView.ts']) {
  const fullView = path.join(ROOT, relView);
  if (fs.existsSync(fullView)) {
    const viewSrc = fs.readFileSync(fullView, 'utf8');
    if (/type\s*=\s*['"]range['"]/i.test(viewSrc)) {
      console.error(`[lint-narrative] Disallowed raw HTML <input type="range"> found in ${relView}`);
      errors++;
    }
  }
}

function scanUiForSpoilerDots(dir) {
  for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, item.name);
    if (item.isDirectory()) {
      scanUiForSpoilerDots(full);
    } else if (item.name.endsWith('.ts') || item.name.endsWith('.css')) {
      const src = fs.readFileSync(full, 'utf8');
      if (/choice-affinity-dot/.test(src)) {
        const rel = path.relative(ROOT, full).replace(/\\/g, '/');
        console.error(`[lint-narrative] Disallowed Warm/Cold spoiler dot ("choice-affinity-dot") found in ${rel}`);
        errors++;
      }
    }
  }
}
scanUiForSpoilerDots(UI_DIR);

// 6. Voice script audio file coverage + Check 11 (VO length & unvoiced isolation) + Check 12 (1420/1406 voice parity)
let voiceProfiles = null;
if (fs.existsSync(VOICE_PROFILES_PATH)) {
  voiceProfiles = JSON.parse(fs.readFileSync(VOICE_PROFILES_PATH, 'utf8'));
  const profiles = voiceProfiles.profiles ?? {};
  const sib = profiles.sibling_primary;
  const arch = profiles.archive_echo;
  if (!sib || !arch) {
    console.error('[lint-narrative] voice_profiles.json missing sibling_primary or archive_echo');
    errors++;
  } else {
    const sec = profiles.sibling_secondary;
    if (
      sib.voxcpm2?.anchorFile !== arch.voxcpm2?.anchorFile ||
      sib.voxcpm2?.seed !== arch.voxcpm2?.seed
    ) {
      console.error(
        `[lint-narrative] Biological-original VoxCPM2 voice parity broken: sibling_primary (${sib.voxcpm2?.anchorFile}/${sib.voxcpm2?.seed}) != archive_echo (${arch.voxcpm2?.anchorFile}/${arch.voxcpm2?.seed})`
      );
      errors++;
    }
    if (
      sec &&
      (sib.voxcpm2?.anchorFile !== sec.voxcpm2?.anchorFile ||
        sib.voxcpm2?.seed !== sec.voxcpm2?.seed)
    ) {
      console.error(
        `[lint-narrative] Biological-original VoxCPM2 voice parity broken: sibling_primary (${sib.voxcpm2?.anchorFile}/${sib.voxcpm2?.seed}) != sibling_secondary (${sec.voxcpm2?.anchorFile}/${sec.voxcpm2?.seed})`
      );
      errors++;
    }
    if (sib.qwen3?.anchorFile !== arch.qwen3?.anchorFile || sib.qwen3?.seed !== arch.qwen3?.seed) {
      console.error(
        `[lint-narrative] Biological-original Qwen3 voice parity broken: sibling_primary (${sib.qwen3?.anchorFile}/${sib.qwen3?.seed}) != archive_echo (${arch.qwen3?.anchorFile}/${arch.qwen3?.seed})`
      );
      errors++;
    }
    if (sib.kokoroVoice !== arch.kokoroVoice) {
      console.error(
        `[lint-narrative] Biological-original Kokoro fallback mismatch: ${sib.kokoroVoice} != ${arch.kokoroVoice}`
      );
      errors++;
    }
  }

  // Check 12b: Single-Biological-Anchor Invariant (no legacy separate-seed VoiceDesign emotionAnchors)
  for (const [spk, prof] of Object.entries(profiles)) {
    if (prof?.voiced === false) continue;
    const v = prof?.voxcpm2 ?? {};
    const q = prof?.qwen3 ?? {};
    if (!v.anchorFile) {
      console.error(`[lint-narrative] Check 12b: Voiced speaker "${spk}" missing voxcpm2.anchorFile`);
      errors++;
    }
    if (q.emotionAnchors && Object.keys(q.emotionAnchors).length > 0) {
      console.error(
        `[lint-narrative] Check 12b: Voiced speaker "${spk}" defines forbidden multi-seed qwen3.emotionAnchors (use voxcpm2.derivedEmotionPrompts cloned from single biological anchorFile)`
      );
      errors++;
    }
    for (const [emo, dp] of Object.entries(v.derivedEmotionPrompts ?? {})) {
      if (!dp?.promptFile || !String(dp.promptFile).startsWith('prompts/')) {
        console.error(
          `[lint-narrative] Check 12b: ${spk}.voxcpm2.derivedEmotionPrompts.${emo}.promptFile must live under "prompts/"`
        );
        errors++;
      }
      if (dp?.promptFile === v.anchorFile) {
        console.error(
          `[lint-narrative] Check 12b: ${spk}.${emo} derivedEmotionPrompts.promptFile collides with primary anchorFile`
        );
        errors++;
      }
    }
  }
}

const BAD_COLLOCATIONS = [
  { rx: /\b(?<!a\s)full\s+(?:100\s*%|hundred\s+percent)\b/i, msg: 'missing article before "full hundred percent / 100%"' },
  { rx: /\ba\s+(?:surface\s+|forgotten\s+)?warmth\b/i, msg: 'uncountable "warmth" used with indefinite article "a"' },
  { rx: /\ba\s+(?:\[\[cold:)?preventive\s+memory\s+compression\b/i, msg: 'uncountable "compression" used with indefinite article "a"' },
  { rx: /\brest\s+cleanly\b/i, msg: 'unidiomatic "Rest cleanly"' },
  { rx: /\b([a-z]{3,})\s+\1\b/i, msg: 'accidental doubled word', allow: new Set(['had', 'that']) },
];

function countWords(text) {
  if (typeof text !== 'string') return 0;
  const tokens = text.trim().match(/\S+/g);
  return tokens ? tokens.length : 0;
}

function checkTextHygiene(label, text) {
  for (const rx of DISALLOWED_IP_TERMS) {
    if (rx.test(text)) {
      console.error(`[lint-narrative] IP boundary violation (${rx}) in ${label}`);
      errors++;
    }
  }
  for (const rule of BAD_COLLOCATIONS) {
    const hit = text.match(rule.rx);
    if (hit && !(rule.allow && rule.allow.has(hit[1]?.toLowerCase()))) {
      console.error(`[lint-narrative] Prose error in ${label}: ${rule.msg} ("${hit[0]}")`);
      errors++;
    }
  }
}

// Check 14 & Check 15: Scale/Role/Plate/SupportedScales + preScanBrief/postScanEcho/proofContribution
const seenStoryFlags = new Set();
for (const a of anomaliesJson.anomalies) {
  // Check 14
  if (!VALID_SCALE_CLASSES.has(a.scaleClass)) {
    console.error(`[lint-narrative] Check 14: Anomaly "${a.id}" has invalid scaleClass "${a.scaleClass}"`);
    errors++;
  }
  if (!VALID_ANOMALY_ROLES.has(a.anomalyRole)) {
    console.error(`[lint-narrative] Check 14: Anomaly "${a.id}" has invalid anomalyRole "${a.anomalyRole}"`);
    errors++;
  }
  if (typeof a.plateId !== 'string' || !a.plateId.trim()) {
    console.error(`[lint-narrative] Check 14: Anomaly "${a.id}" missing non-empty plateId`);
    errors++;
  }
  const supported = minigameSupportedScales.get(a.minigameId);
  if (!supported || !supported.has(a.scaleClass)) {
    console.error(
      `[lint-narrative] Check 14: Anomaly "${a.id}" (${a.scaleClass}) incompatible with minigame "${a.minigameId}" supportedScales=[${[...(supported ?? [])].join(',')}]`
    );
    errors++;
  }

  // Check 15
  const brief = a.preScanBrief ?? {};
  for (const field of ['objective', 'instrumentAction', 'whyNow']) {
    const val = brief[field];
    if (typeof val !== 'string' || !val.trim()) {
      console.error(`[lint-narrative] Check 15: Anomaly "${a.id}" missing preScanBrief.${field}`);
      errors++;
    } else {
      const wc = countWords(val);
      if (wc > 18) {
        console.error(`[lint-narrative] Check 15: Anomaly "${a.id}" preScanBrief.${field} exceeds 18 words (${wc})`);
        errors++;
      }
      checkTextHygiene(`anomalies.${a.id}.preScanBrief.${field}`, val);
    }
  }

  const echo = a.postScanEcho ?? {};
  if (typeof echo.dossierFinding !== 'string' || !echo.dossierFinding.trim()) {
    console.error(`[lint-narrative] Check 15: Anomaly "${a.id}" missing postScanEcho.dossierFinding`);
    errors++;
  } else {
    if (echo.dossierFinding.length > 110) {
      console.error(
        `[lint-narrative] Check 15: Anomaly "${a.id}" postScanEcho.dossierFinding exceeds 110 chars (${echo.dossierFinding.length})`
      );
      errors++;
    }
    checkTextHygiene(`anomalies.${a.id}.postScanEcho.dossierFinding`, echo.dossierFinding);
  }
  if (typeof echo.psycheVoice !== 'string' || !validSpeakers.has(echo.psycheVoice)) {
    console.error(`[lint-narrative] Check 15: Anomaly "${a.id}" has invalid postScanEcho.psycheVoice "${echo.psycheVoice}"`);
    errors++;
  }
  if (typeof echo.psycheLine !== 'string' || !echo.psycheLine.trim()) {
    console.error(`[lint-narrative] Check 15: Anomaly "${a.id}" missing postScanEcho.psycheLine`);
    errors++;
  } else {
    const wc = countWords(echo.psycheLine);
    if (wc > 24) {
      console.error(`[lint-narrative] Check 15: Anomaly "${a.id}" postScanEcho.psycheLine exceeds 24 words (${wc})`);
      errors++;
    }
    checkTextHygiene(`anomalies.${a.id}.postScanEcho.psycheLine`, echo.psycheLine);
  }
  if (typeof echo.storyFlag !== 'string' || !echo.storyFlag.trim()) {
    console.error(`[lint-narrative] Check 15: Anomaly "${a.id}" missing postScanEcho.storyFlag`);
    errors++;
  } else if (seenStoryFlags.has(echo.storyFlag)) {
    console.error(`[lint-narrative] Check 15: Duplicate postScanEcho.storyFlag "${echo.storyFlag}"`);
    errors++;
  } else {
    seenStoryFlags.add(echo.storyFlag);
  }

  const assignedShift = shiftByAnomalyId.get(a.id);
  if (!a.proofContribution || a.proofContribution.phase !== assignedShift) {
    console.error(
      `[lint-narrative] Check 15: Anomaly "${a.id}" proofContribution.phase (${a.proofContribution?.phase}) != assigned shift (${assignedShift})`
    );
    errors++;
  }
}

// Check 16: shifts.json v2 required/optional invariants & shiftMandate hygiene
const sortedShifts = [...(shiftsJson.shifts ?? [])].sort((a, b) => a.shift - b.shift);
const v2AssignedAnomalies = new Set();
for (const sh of sortedShifts) {
  if (typeof sh.shiftMandate !== 'string' || !sh.shiftMandate.trim()) {
    console.error(`[lint-narrative] Check 16: Shift ${sh.shift} missing shiftMandate`);
    errors++;
  } else {
    checkTextHygiene(`shifts.${sh.shift}.shiftMandate`, sh.shiftMandate);
  }
  const req = Array.isArray(sh.requiredTargets) ? sh.requiredTargets : [];
  const opt = Array.isArray(sh.optionalTargets) ? sh.optionalTargets : [];
  const all = Array.isArray(sh.targetAnomalies) ? sh.targetAnomalies : [];
  const maxReq = sh.shift === 1 ? 3 : 2;
  if (req.length < 2 || req.length > maxReq) {
    console.error(`[lint-narrative] Check 16: Shift ${sh.shift} requiredTargets must have length 2..${maxReq} (found ${req.length})`);
    errors++;
  }
  if (opt.length < 1 || opt.length > 2) {
    console.error(`[lint-narrative] Check 16: Shift ${sh.shift} optionalTargets must have length 1..2 (found ${opt.length})`);
    errors++;
  }
  const reqSet = new Set(req);
  if (reqSet.size !== req.length || opt.some((id) => reqSet.has(id)) || new Set(opt).size !== opt.length) {
    console.error(`[lint-narrative] Check 16: Shift ${sh.shift} requiredTargets and optionalTargets must be disjoint`);
    errors++;
  }
  const combined = [...req, ...opt];
  if (combined.length !== all.length || combined.some((id, idx) => all[idx] !== id)) {
    console.error(`[lint-narrative] Check 16: Shift ${sh.shift} targetAnomalies must equal [...requiredTargets, ...optionalTargets]`);
    errors++;
  }
  for (const id of combined) {
    if (v2AssignedAnomalies.has(id)) {
      console.error(`[lint-narrative] Check 16: Duplicate anomaly "${id}" in Shift ${sh.shift}`);
      errors++;
    }
    v2AssignedAnomalies.add(id);
  }
}
if (v2AssignedAnomalies.size !== anomaliesJson.anomalies.length) {
  console.error(
    `[lint-narrative] Check 16: Shift required/optional targets cover ${v2AssignedAnomalies.size} anomalies (expected ${anomaliesJson.anomalies.length})`
  );
  errors++;
}

// Check 17: Monotonic skyRevealTier & anomalyPhase across Shifts 1..6
if (sortedShifts.length === 6) {
  for (let i = 0; i < sortedShifts.length; i++) {
    const sh = sortedShifts[i];
    const sky = sh.skyRevealTier;
    const anom = sh.anomalyPhase;
    if (!sky || typeof sky.maxMagnitude !== 'number' || typeof sky.starBudget !== 'number') {
      console.error(`[lint-narrative] Check 17: Shift ${sh.shift} missing skyRevealTier numeric fields`);
      errors++;
    }
    if (!anom || anom.fractalStage !== sh.shift || typeof anom.skyShellOpacity !== 'number' || typeof anom.minigameBleedIntensity !== 'number') {
      console.error(`[lint-narrative] Check 17: Shift ${sh.shift} invalid anomalyPhase (fractalStage=${anom?.fractalStage})`);
      errors++;
    }
    if (i === 0 && anom && anom.skyShellOpacity !== 0) {
      console.error(`[lint-narrative] Check 17: Shift 1 anomalyPhase.skyShellOpacity must be 0 (found ${anom.skyShellOpacity})`);
      errors++;
    }
    if (i > 0) {
      const prevSky = sortedShifts[i - 1].skyRevealTier;
      const prevAnom = sortedShifts[i - 1].anomalyPhase;
      if (sky && prevSky && (sky.maxMagnitude < prevSky.maxMagnitude || sky.starBudget < prevSky.starBudget)) {
        console.error(`[lint-narrative] Check 17: Shift ${sh.shift} skyRevealTier is not monotonic`);
        errors++;
      }
      if (
        anom &&
        prevAnom &&
        (anom.skyShellOpacity < prevAnom.skyShellOpacity || anom.minigameBleedIntensity < prevAnom.minigameBleedIntensity)
      ) {
        console.error(`[lint-narrative] Check 17: Shift ${sh.shift} anomalyPhase is not monotonic`);
        errors++;
      }
    }
  }
  const s1Sky = sortedShifts[0].skyRevealTier;
  const s6Sky = sortedShifts[5].skyRevealTier;
  if (s1Sky && s6Sky && (s6Sky.maxMagnitude <= s1Sky.maxMagnitude || s6Sky.starBudget <= s1Sky.starBudget)) {
    console.error('[lint-narrative] Check 17: Shift 6 skyRevealTier must strictly exceed Shift 1');
    errors++;
  }
}

// Check 18: Anti-premature-spoiler guard on Shift 1-2 baseline briefs/echoes & ui_copy detailFirst
const PREMATURE_SPOILER_RX = /\b(?:impossible\s+geometry|93[- ]billion|93\s*BLY|recursive\s+enclosure|spherical\s+enclosure)\b/i;
for (const a of anomaliesJson.anomalies) {
  const shNum = shiftByAnomalyId.get(a.id);
  if ((shNum === 1 || shNum === 2) && a.anomalyRole === 'baseline') {
    const texts = [
      ['preScanBrief.objective', a.preScanBrief?.objective ?? ''],
      ['preScanBrief.instrumentAction', a.preScanBrief?.instrumentAction ?? ''],
      ['preScanBrief.whyNow', a.preScanBrief?.whyNow ?? ''],
      ['postScanEcho.dossierFinding', a.postScanEcho?.dossierFinding ?? ''],
      ['postScanEcho.psycheLine', a.postScanEcho?.psycheLine ?? ''],
    ];
    for (const [fld, txt] of texts) {
      if (PREMATURE_SPOILER_RX.test(txt)) {
        console.error(`[lint-narrative] Check 18: Premature spoiler leak in Shift ${shNum} baseline "${a.id}" ${fld}: "${txt}"`);
        errors++;
      }
    }
  }
}
const detailFirst = uiCopyJson?.statusAlerts?.targetDecoded?.detailFirst ?? '';
if (PREMATURE_SPOILER_RX.test(detailFirst)) {
  console.error(`[lint-narrative] Check 18: Premature spoiler leak in ui_copy.json statusAlerts.targetDecoded.detailFirst: "${detailFirst}"`);
  errors++;
}

// Check 19: Multi-file Ink coverage for implemented shifts + project word-count budget warning
const combinedInkText = `${rawInkCorpus}\n${compiledStoryTexts.join('\n')}`;
for (const sh of sortedShifts) {
  if (sh.status !== 'implemented') continue;
  const hooks = sh.narrativeHooks ?? {};
  for (const hookKey of ['openingKnot', 'postRequiredKnot', 'dreamKnot']) {
    const knotName = hooks[hookKey];
    if (!knotName || !unionCompiledKnots.has(knotName)) {
      console.error(`[lint-narrative] Check 19: Implemented Shift ${sh.shift} missing compiled Ink knot for narrativeHooks.${hookKey} ("${knotName}")`);
      errors++;
    }
  }
  const hasStoryletForShift = (storyletsJson.storylets ?? []).some((st) => {
    const c = st.conditions ?? {};
    if (c.exactShift !== undefined) return c.exactShift === sh.shift;
    const minS = c.minShift ?? 1;
    const maxS = c.maxShift ?? 6;
    return sh.shift >= minS && sh.shift <= maxS;
  });
  if (!hasStoryletForShift) {
    console.error(`[lint-narrative] Check 19: Implemented Shift ${sh.shift} has no matching entry in storylets.json`);
    errors++;
  }
  const shiftFlags = (sh.targetAnomalies ?? [])
    .map((id) => anomaliesJson.anomalies.find((a) => a.id === id)?.postScanEcho?.storyFlag)
    .filter(Boolean);
  const refsTargetFlag = shiftFlags.some((flag) => combinedInkText.includes(flag));
  const refsShiftScanState =
    combinedInkText.includes(`shift${sh.shift}_optional_scan`) ||
    combinedInkText.includes(`shift_${sh.shift}_scan`) ||
    combinedInkText.includes('shift_required_done') ||
    combinedInkText.includes('shift_optional_done') ||
    (hooks.postRequiredKnot ? unionCompiledKnots.has(hooks.postRequiredKnot) : false);
  if (!refsTargetFlag && !refsShiftScanState) {
    console.error(`[lint-narrative] Check 19: Implemented Shift ${sh.shift} has no Ink reference to target storyFlags or shift scan state`);
    errors++;
  }
}
if (totalInkWords > TOTAL_INK_WORD_WARNING_CEILING) {
  warn(`Total project Ink word count (${totalInkWords}) exceeds ${TOTAL_INK_WORD_WARNING_CEILING.toLocaleString()}-word pacing budget.`);
}

// 5b. Spoken-line personal-address ban, burst/chain pacing, sci-fi jargon, em-dash, and ◇ ASK hub checks
const knotEntryBursts = new Map();
const knotFiles = new Map();
const knotChainTargets = [];
const knotDivertEdges = new Map();
const askCountByKnot = new Map();
const askCountByFile = new Map();

const JARGON_RULES = [
  {
    rx: /\bconnectomes?\b/i,
    label: 'connectome',
    allowSpeakers: new Set(['overseer', 'archive_echo', 'psyche_clinical']),
  },
  {
    rx: /\bsubjective\s+years?\b/i,
    label: 'subjective years',
    allowSpeakers: new Set(),
  },
  {
    rx: /\bair[- ]gap(?:ped|s)?\b/i,
    label: 'air-gap',
    allowSpeakers: new Set(),
  },
  {
    rx: /\bsafety\s+hardware\b/i,
    label: 'safety hardware',
    allowSpeakers: new Set(),
  },
  {
    rx: /\btelemetry\b/i,
    label: 'telemetry',
    allowSpeakers: new Set(['overseer', 'archive_echo', 'psyche_clinical', 'sibling_primary', 'sibling_secondary']),
  },
  {
    rx: /\bwarmth\s+check\b/i,
    label: 'anti-exposition: warmth check',
    allowSpeakers: new Set(['overseer']),
  },
  {
    rx: /\bdrift\s+meter\b/i,
    label: 'anti-exposition: drift meter',
    allowSpeakers: new Set(['overseer']),
  },
  {
    rx: /\bsubjective\s+months?\b/i,
    label: 'anti-exposition: subjective months',
    allowSpeakers: new Set(['overseer']),
  },
  {
    rx: /\bstill\s+sound\s+warm\b/i,
    label: 'anti-exposition: still sound warm',
    allowSpeakers: new Set(['overseer']),
  },
  {
    rx: /\boptical\s+noise\b/i,
    label: 'anti-exposition: optical noise',
    allowSpeakers: new Set(['overseer']),
  },
];

for (const fullPath of walkInkFiles(DIALOGUE_DIR, { includeStructural: false })) {
  const file = path.relative(DIALOGUE_DIR, fullPath).replace(/\\/g, '/');
  const rawInk = fs.readFileSync(fullPath, 'utf8');
  const rawLines = rawInk.split(/\r?\n/);
  let spokenLineCount = 0;
  let emDashLines = 0;
  let currentKnotName = 'root';
  let currentSpeaker = 'narrator';
  let currentBurst = 0;
  let inFunc = false;
  let inKnotEntry = false;
  let activeChoiceGroup = 0;
  const burstStack = [];
  const speakerStack = [];

  for (let idx = 0; idx < rawLines.length; idx++) {
    const ln = idx + 1;
    const t = rawLines[idx].trim();
    if (!t || t.startsWith('//')) continue;
    if (t.startsWith('===')) {
      const m = t.match(/^===\s*(function\s+)?([a-zA-Z0-9_]+)/);
      inFunc = Boolean(m?.[1]);
      currentKnotName = m?.[2] ?? currentKnotName;
      currentSpeaker = 'narrator';
      currentBurst = 0;
      activeChoiceGroup = 0;
      burstStack.length = 0;
      speakerStack.length = 0;
      inKnotEntry = !inFunc;
      if (!inFunc) {
        knotEntryBursts.set(currentKnotName, 0);
        knotFiles.set(currentKnotName, file);
        if (!knotDivertEdges.has(currentKnotName)) knotDivertEdges.set(currentKnotName, new Set());
      }
      continue;
    }
    if (inFunc) continue;
    if (t.startsWith('*') || t.startsWith('+')) {
      inKnotEntry = false;
      currentBurst = 0;
      activeChoiceGroup++;
      const condMatch = t.match(/^[\*\+]+\s*\{([^}]+)\}/);
      const cond = condMatch?.[1]?.trim() ?? '';
      if (!cond && activeChoiceGroup > 5) {
        warn(`${file}:${ln} (${currentKnotName}) has ${activeChoiceGroup} unconditional choice lines in one block (target <=5).`);
      }
      for (const km of t.matchAll(CHOICE_KIND_TAG)) {
        if (km[1] === 'ask') {
          askCountByKnot.set(currentKnotName, (askCountByKnot.get(currentKnotName) ?? 0) + 1);
          askCountByFile.set(file, (askCountByFile.get(file) ?? 0) + 1);
        }
      }
      const choiceText = t.replace(/#.*$/, '');
      for (const rule of BAD_COLLOCATIONS) {
        const hit = choiceText.match(rule.rx);
        if (hit && !(rule.allow && rule.allow.has(hit[1]?.toLowerCase()))) {
          console.error(`[lint-narrative] Prose error in ${file}:${ln}: ${rule.msg} ("${hit[0]}")`);
          errors++;
        }
      }
      continue;
    }
    if (t.startsWith('->')) {
      const targetMatch = t.match(/^->\s*([a-zA-Z0-9_]+)/);
      if (targetMatch && targetMatch[1] !== 'DONE' && targetMatch[1] !== 'END') {
        const targetKnot = targetMatch[1];
        if (knotDivertEdges.has(currentKnotName)) {
          knotDivertEdges.get(currentKnotName).add(targetKnot);
        }
        if (currentBurst > 0) {
          knotChainTargets.push({ from: currentKnotName, to: targetKnot, preBurst: currentBurst, line: ln, file });
        }
      }
      if (burstStack.length === 0) {
        inKnotEntry = false;
      }
      activeChoiceGroup = 0;
      continue;
    }
    if (t === '{') {
      burstStack.push({ base: currentBurst, max: currentBurst });
      speakerStack.push(currentSpeaker);
      activeChoiceGroup = 0;
      continue;
    }
    if (t.startsWith('- ')) {
      if (burstStack.length > 0) {
        const top = burstStack[burstStack.length - 1];
        top.max = Math.max(top.max, currentBurst);
        currentBurst = top.base;
        if (inKnotEntry) {
          knotEntryBursts.set(currentKnotName, Math.max(knotEntryBursts.get(currentKnotName) ?? 0, top.max));
        }
      } else {
        inKnotEntry = false;
      }
      if (speakerStack.length > 0) {
        currentSpeaker = speakerStack[speakerStack.length - 1];
      }
      activeChoiceGroup = 0;
      continue;
    }
    if (t === '}') {
      if (burstStack.length > 0) {
        const top = burstStack.pop();
        currentBurst = Math.max(top.max, currentBurst);
        if (inKnotEntry) {
          knotEntryBursts.set(currentKnotName, Math.max(knotEntryBursts.get(currentKnotName) ?? 0, currentBurst));
        }
      }
      if (speakerStack.length > 0) {
        currentSpeaker = speakerStack.pop();
      }
      activeChoiceGroup = 0;
      continue;
    }
    if (t.startsWith('#')) {
      const sm = t.match(/# *speaker:([a-zA-Z0-9_-]+)/);
      if (sm) currentSpeaker = sm[1];
      continue;
    }
    if (t.startsWith('VAR ') || t.startsWith('EXTERNAL ') || t.startsWith('~')) {
      continue;
    }

    // Dialogue/prose line
    activeChoiceGroup = 0;
    let lineSpeaker = currentSpeaker;
    let proseOnly = t;
    const tagIdx = t.indexOf(' #');
    if (tagIdx !== -1) {
      const tagPart = t.slice(tagIdx);
      const sm = tagPart.match(/# *speaker:([a-zA-Z0-9_-]+)/);
      if (sm) {
        lineSpeaker = sm[1];
        currentSpeaker = sm[1];
      }
      proseOnly = t.slice(0, tagIdx).trim();
    }
    if (!proseOnly) continue;
    // Skip pure stage directions like [SOL-CENTAURI CARRIER SILENT...]
    const isBracketStage = proseOnly.startsWith('[') && !proseOnly.startsWith('[[') && proseOnly.endsWith(']');

    spokenLineCount++;
    if (proseOnly.includes('—')) emDashLines++;
    currentBurst++;
    if (inKnotEntry) {
      knotEntryBursts.set(currentKnotName, Math.max(knotEntryBursts.get(currentKnotName) ?? 0, currentBurst));
    }
    if (currentBurst > 3) {
      warn(`${file}:${ln} (${currentKnotName}) reaches ${currentBurst} uninterrupted lines before a player choice (target 1–3).`);
    }

    for (const rule of BAD_COLLOCATIONS) {
      const hit = proseOnly.match(rule.rx);
      if (hit && !(rule.allow && rule.allow.has(hit[1]?.toLowerCase()))) {
        console.error(`[lint-narrative] Prose error in ${file}:${ln}: ${rule.msg} ("${hit[0]}")`);
        errors++;
      }
    }

    if (!isBracketStage) {
      const cleanSpoken = stripInlineMarkup(proseOnly);
      const maskedCluster = cleanSpoken.replace(/\b(?:Cluster\s+)?J1419-A\b/g, 'CLUSTER_TAG');
      const personalHit =
        maskedCluster.match(/\bInstance[-\s]1419\b/i) ??
        maskedCluster.match(/(?<![A-Za-z0-9_-])1419(?![A-Za-z0-9_-])/);
      if (personalHit) {
        console.error(
          `[lint-narrative] Forbidden personal address "${personalHit[0]}" in spoken dialogue at ${file}:${ln} (${lineSpeaker})`
        );
        errors++;
      }

      for (const jr of JARGON_RULES) {
        if (jr.allowSpeakers.has(lineSpeaker)) continue;
        const jHit = cleanSpoken.match(jr.rx);
        if (jHit) {
          styleGate(`Sci-fi jargon "${jHit[0]}" (${jr.label}) in ${lineSpeaker} line at ${file}:${ln}`);
        }
      }
    }
  }

  if (spokenLineCount > 0 && emDashLines / spokenLineCount > 0.35) {
    styleGate(
      `${file} uses em-dashes in ${emDashLines}/${spokenLineCount} lines (${Math.round((emDashLines / spokenLineCount) * 100)}%, target <=35%).`
    );
  }
}

// Evaluate activated knotChainTargets (initial entry burst + pre-jump burst <= 3)
for (const chain of knotChainTargets) {
  const targetEntryBurst = knotEntryBursts.get(chain.to) ?? 0;
  const combined = chain.preBurst + targetEntryBurst;
  if (combined > 3) {
    console.error(
      `[lint-narrative] Burst > 3 across divert ${chain.file}:${chain.line} (${chain.from} -> ${chain.to}: ${chain.preBurst} + ${targetEntryBurst} = ${combined} lines, target 1–3).`
    );
    errors++;
  }
}

// Per-shift ◇ (# kind:ask) hub floor for every implemented shift
for (const sh of sortedShifts) {
  if (sh.status !== 'implemented') continue;
  const shiftKnots = new Set();
  const queue = [];
  const hooks = sh.narrativeHooks ?? {};
  for (const hk of ['openingKnot', 'postRequiredKnot', 'dreamKnot']) {
    if (typeof hooks[hk] === 'string' && hooks[hk]) queue.push(hooks[hk]);
  }
  for (const st of storyletsJson.storylets ?? []) {
    const c = st.conditions ?? {};
    const matchesShift =
      c.exactShift !== undefined
        ? c.exactShift === sh.shift
        : sh.shift >= (c.minShift ?? 1) && sh.shift <= (c.maxShift ?? 6);
    if (matchesShift && st.knot) queue.push(st.knot);
  }
  for (const k of knotFiles.keys()) {
    const f = knotFiles.get(k) ?? '';
    if (
      f.includes(`shift${sh.shift}`) ||
      (sh.shift === 1 && f.includes('spike_shift1')) ||
      k.startsWith(`shift${sh.shift}_`) ||
      k.startsWith(`s${sh.shift}_`) ||
      k.startsWith(`dream_shift${sh.shift}`)
    ) {
      queue.push(k);
    }
  }
  while (queue.length > 0) {
    const k = queue.shift();
    if (shiftKnots.has(k)) continue;
    shiftKnots.add(k);
    for (const nxt of knotDivertEdges.get(k) ?? []) {
      if (!shiftKnots.has(nxt)) queue.push(nxt);
    }
  }
  let askCount = 0;
  for (const k of shiftKnots) {
    askCount += askCountByKnot.get(k) ?? 0;
  }
  if (askCount < 2) {
    styleGate(`Implemented Shift ${sh.shift} has only ${askCount} # kind:ask (◇ ASK) hub choice(s) (minimum 2).`);
  }
}

let softLongVoLines = 0;
const extractedInkEntries = [];
if (fs.existsSync(VOICE_PROFILES_PATH) && fs.existsSync(VOICE_SCRIPT)) {
  const vs = JSON.parse(fs.readFileSync(VOICE_SCRIPT, 'utf8'));
  const profiles = voiceProfiles?.profiles ?? {};
  const provider = vs.provider ?? voiceProfiles.defaultProvider ?? 'voxcpm2';

  for (const fullPath of walkInkFiles(DIALOGUE_DIR, { includeStructural: false })) {
    const file = path.relative(DIALOGUE_DIR, fullPath).replace(/\\/g, '/');
    if (isVoPendingInk(fullPath)) {
      const msg = `${file} is text-only ("// VO: pending"); remove the marker and run the voice pass before release.`;
      if (process.argv.includes('--release')) {
        console.error(`[lint-narrative] ${msg}`);
        errors++;
      } else {
        warn(msg);
      }
      continue;
    }
    const lines = extractLinesFromInk(fullPath, voiceProfiles, provider, { includeMeta: true });
    for (const entry of lines) {
      extractedInkEntries.push({ ...entry, file });
      if (entry._meta?.hasDynamicInterpolation) {
        console.error(
          `[lint-narrative] Dynamic Ink "{var}" interpolation inside voiced line "${entry.lineId}" (${file}:${entry._meta.lineNum}); use static conditional branches instead.`
        );
        errors++;
      }
      if (!entry._meta?.hasExplicitId) {
        warn(`Voiced line at ${file}:${entry._meta?.lineNum} lacks an explicit # id: tag (generated "${entry.lineId}").`);
      }
      const quoteCount = (entry.text.match(/"/g) ?? []).length;
      if (quoteCount % 2 === 1 && !entry.text.startsWith('"...') && !entry.text.endsWith('..."')) {
        console.error(`[lint-narrative] Unbalanced quotation marks in voiced line "${entry.lineId}" (${file}:${entry._meta?.lineNum})`);
        errors++;
      }
      // Check 12d: Cut-off interrupt lines ending on dangling articles/prepositions need pronunciation.json cutoffCompletions
      if (endsWithCutoffDash(entry._meta?.rawText ?? entry.text)) {
        const words = normalizeWordsForWer(entry.spokenText);
        const lastWord = words[words.length - 1] ?? '';
        if (CUTOFF_DANGLING_WORDS.has(lastWord) && !entry._meta?.hasExplicitCutoffCompletion) {
          styleGate(
            `Cut-off interrupt line "${entry.lineId}" ends on dangling word "${lastWord}" without a pronunciation.json cutoffCompletions entry`
          );
        }
      }
    }
  }

  // Check ui_copy.json for objective bad collocations
  const uiCopyPath = path.join(ROOT, 'src', 'content', 'ui_copy.json');
  if (fs.existsSync(uiCopyPath)) {
    const uiRaw = fs.readFileSync(uiCopyPath, 'utf8');
    for (const rule of BAD_COLLOCATIONS) {
      const hit = uiRaw.match(rule.rx);
      if (hit && !(rule.allow && rule.allow.has(hit[1]?.toLowerCase()))) {
        console.error(`[lint-narrative] Prose error in ui_copy.json: ${rule.msg} ("${hit[0]}")`);
        errors++;
      }
    }
  }

  // Check voice_script.json integrity + .ink sync
  const dedupedInk = dedupeEntries(extractedInkEntries);
  const inkById = new Map(dedupedInk.map((e) => [e.lineId, e]));
  const vsById = new Map((vs.lines ?? []).map((l) => [l.lineId, l]));
  const syncIssues = [];

  for (const [lineId, inkEntry] of inkById) {
    const rec = vsById.get(lineId);
    if (!rec) {
      syncIssues.push(`missing from voice_script.json: "${lineId}"`);
      continue;
    }
    if (rec.text !== inkEntry.text || rec.spokenText !== inkEntry.spokenText) {
      syncIssues.push(`text/spokenText changed for "${lineId}"`);
    } else if (rec.speaker !== inkEntry.speaker || rec.emotion !== inkEntry.emotion) {
      syncIssues.push(`speaker/emotion changed for "${lineId}"`);
    } else if (rec.synthHash !== inkEntry.synthHash) {
      syncIssues.push(`synthHash stale for "${lineId}" (${rec.synthHash} != ${inkEntry.synthHash})`);
    }
  }
  for (const lineId of vsById.keys()) {
    if (!inkById.has(lineId)) {
      syncIssues.push(`stale extra entry in voice_script.json: "${lineId}"`);
    }
  }

  for (const line of vs.lines ?? []) {
    const speakerProfile = profiles[line.speaker];
    if (speakerProfile && speakerProfile.voiced === false) {
      console.error(`[lint-narrative] Unvoiced speaker "${line.speaker}" emitted into voice_script.json (${line.lineId})`);
      errors++;
    }
    const charLen = (line.text ?? '').length;
    if (charLen > VO_CHAR_HARD_CAP) {
      console.error(
        `[lint-narrative] Voiced line "${line.lineId}" exceeds ${VO_CHAR_HARD_CAP}-char hard cap (${charLen} chars)`
      );
      errors++;
    } else if (charLen > VO_CHAR_WARN) {
      softLongVoLines++;
    }
    const mp3Path = path.join(ROOT, 'public', line.audioFile);
    if (!fs.existsSync(mp3Path) || fs.statSync(mp3Path).size <= 512) {
      if (strictVoiceAudio) {
        console.error(`[lint-narrative] Missing or corrupt voice audio for lineId "${line.lineId}": ${line.audioFile}`);
        errors++;
      } else {
        syncIssues.push(`missing voice MP3 for "${line.lineId}" (${line.audioFile})`);
      }
    } else if (strictVoiceAudio && line.audioSha256 && sha256File(mp3Path) !== line.audioSha256) {
      syncIssues.push(`MP3 file sha256 mismatch on disk for "${line.lineId}"`);
    }
  }

  if (strictVoiceAudio) {
    if (!fs.existsSync(VOICE_RUNTIME)) {
      console.error('[lint-narrative] Missing compiled voice_runtime.json (--release gate). Run `npm run generate:voices`.');
      errors++;
    } else {
      const vr = JSON.parse(fs.readFileSync(VOICE_RUNTIME, 'utf8'));
      const vrById = vr.byId ?? {};
      for (const line of vs.lines ?? []) {
        if (!vrById[line.lineId]) {
          syncIssues.push(`missing from voice_runtime.json: "${line.lineId}"`);
        }
      }
    }

    // Check 12c & 12e: Committed biological anchors + persisted prosody/punctuation QA gate
    const anchorsDir = resolveAnchorsDir(voiceProfiles, ROOT);
    const activeSpks = new Set((vs.lines ?? []).map((l) => l.speaker));
    const activeEmoPairs = new Set((vs.lines ?? []).map((l) => `${l.speaker}:${l.emotion}`));
    const qaExceptions = voiceProfiles?.voxcpm2?.qaExceptions ?? {};

    for (const spk of activeSpks) {
      const v = profiles[spk]?.voxcpm2;
      if (!v?.anchorFile) continue;
      const aPath = path.join(anchorsDir, v.anchorFile);
      if (!fs.existsSync(aPath) || fs.statSync(aPath).size <= 4096) {
        console.error(
          `[lint-narrative] Check 12c: Missing committed biological anchor for active speaker "${spk}": ${path.relative(ROOT, aPath)}`
        );
        errors++;
      } else if (v.anchorSha256 && sha256File(aPath) !== v.anchorSha256) {
        console.error(
          `[lint-narrative] Check 12c: Biological anchor SHA mismatch for "${spk}": disk=${sha256File(aPath)} != locked=${v.anchorSha256}`
        );
        errors++;
      }
      for (const [emo, dp] of Object.entries(v.derivedEmotionPrompts ?? {})) {
        if (!activeEmoPairs.has(`${spk}:${emo}`)) continue;
        const pPath = path.join(anchorsDir, dp.promptFile);
        if (!fs.existsSync(pPath) || fs.statSync(pPath).size <= 4096) {
          console.error(
            `[lint-narrative] Check 12c: Missing derived emotion prompt for "${spk}:${emo}": ${path.relative(ROOT, pPath)}`
          );
          errors++;
        } else if (dp.promptSha256 && sha256File(pPath) !== dp.promptSha256) {
          console.error(
            `[lint-narrative] Check 12c: Derived prompt SHA mismatch for "${spk}:${emo}": disk=${sha256File(pPath)} != locked=${dp.promptSha256}`
          );
          errors++;
        }
      }
    }

    for (const line of vs.lines ?? []) {
      if (typeof line.sttTranscript !== 'string' || !line.sttTranscript.trim()) continue;
      const allowedCodes = new Set(qaExceptions[line.lineId]?.allowCodes ?? []);
      const isCutoff = Boolean(line.isCutoff || endsWithCutoffDash(line.text));
      const pa = analyzePunctuationAlignment(line.spokenText, line.sttTranscript, { isCutoff });
      for (const iss of pa.issues) {
        if (iss.severity !== 'error' || allowedCodes.has(iss.code)) continue;
        console.error(
          `[lint-narrative] Check 12e (Voice QA): "${line.lineId}" (${line.speaker}/${line.emotion}) failed ${iss.code}: ${iss.detail}`
        );
        errors++;
      }
    }

    // --release MP3 format parity check (uniform 24000 Hz sample rate and <= 72000 bps)
    const voicesDir = path.join(ROOT, 'public', 'voices');
    if (fs.existsSync(voicesDir)) {
      const ffprobeBin = ['/opt/homebrew/bin/ffprobe', '/usr/local/bin/ffprobe', '/usr/bin/ffprobe', 'ffprobe'].find(
        (cand) => {
          if (cand !== 'ffprobe' && !fs.existsSync(cand)) return false;
          try {
            execFileSync(cand, ['-version'], { stdio: 'ignore' });
            return true;
          } catch {
            return false;
          }
        }
      );
      if (!ffprobeBin) {
        warn('ffprobe not found on PATH; skipping --release MP3 format parity check (24000 Hz / <=72000 bps).');
      } else {
        const mp3Files = fs.readdirSync(voicesDir).filter((f) => f.endsWith('.mp3')).sort();
        const sampleRates = new Set();
        for (const f of mp3Files) {
          const fullMp3 = path.join(voicesDir, f);
          try {
            const rawProbe = execFileSync(
              ffprobeBin,
              ['-v', 'error', '-select_streams', 'a:0', '-show_entries', 'stream=sample_rate,bit_rate', '-of', 'json', fullMp3],
              { encoding: 'utf8' }
            );
            const stream = JSON.parse(rawProbe)?.streams?.[0];
            const sr = Number(stream?.sample_rate);
            const br = Number(stream?.bit_rate);
            sampleRates.add(sr);
            if (sr !== 24000 || !Number.isFinite(br) || br > 72000) {
              console.error(
                `[lint-narrative] MP3 format parity violation in public/voices/${f}: sample_rate=${sr} (expected 24000), bit_rate=${br} (expected <=72000)`
              );
              errors++;
            }
          } catch (probeErr) {
            console.error(`[lint-narrative] ffprobe failed on public/voices/${f}: ${probeErr.message}`);
            errors++;
          }
        }
        if (sampleRates.size > 1) {
          console.error(
            `[lint-narrative] Non-uniform MP3 sample rates across public/voices/*.mp3: ${[...sampleRates].join(', ')}`
          );
          errors++;
        }
      }
    }
  }

  if (syncIssues.length > 0) {
    const sample = syncIssues.slice(0, 6).join('; ') + (syncIssues.length > 6 ? ` (+${syncIssues.length - 6} more)` : '');
    const msg = `Voice-sync drift (${syncIssues.length} issue(s)): ${sample}. Run \`npm run generate:voices\`.`;
    if (strictVoiceAudio) {
      console.error(`[lint-narrative] ERROR (strict voice-sync): ${msg}`);
      errors++;
    } else {
      warn(`Draft voice-sync drift (allowed on draft branches and in the main deploy; hard-blocked in PR CI): ${msg}`);
    }
  }
}

// 7. Music catalog referential integrity & MP3 coverage
const MUSIC_CATALOG_PATH = path.join(ROOT, 'src', 'content', 'music_catalog.json');
if (fs.existsSync(MUSIC_CATALOG_PATH)) {
  const mc = JSON.parse(fs.readFileSync(MUSIC_CATALOG_PATH, 'utf8'));
  const coldStems = mc.coldStems ?? {};
  const cues = mc.cues ?? {};
  for (const stem of Object.values(coldStems)) {
    const mp3Path = path.join(ROOT, 'public', stem.file);
    if (!fs.existsSync(mp3Path) || fs.statSync(mp3Path).size <= 4096) {
      console.error(`[lint-narrative] Missing or corrupt cold stem audio "${stem.id}": ${stem.file}`);
      errors++;
    }
  }
  for (const cue of Object.values(cues)) {
    if (!coldStems[cue.coldStem]) {
      console.error(`[lint-narrative] Music cue "${cue.id}" references missing coldStem "${cue.coldStem}"`);
      errors++;
    }
    const mp3Path = path.join(ROOT, 'public', cue.file);
    if (!fs.existsSync(mp3Path) || fs.statSync(mp3Path).size <= 4096) {
      console.error(`[lint-narrative] Missing or corrupt music cue audio "${cue.id}": ${cue.file}`);
      errors++;
    }
  }
  for (const mgId of validMinigames) {
    const mapped = mc.routing?.minigames?.[mgId];
    if (!mapped || !cues[mapped]) {
      console.error(`[lint-narrative] Minigame "${mgId}" missing valid music_catalog routing`);
      errors++;
    }
  }
}

// 8. Check 20: Dream Persona Room-Registered Conversational Posture Variants (>= 3 per character) & Ink # tableau: tag integrity
const dreamPersonaTableaus = new Map();
const dreamPersonaSameRoomKeys = new Map();
const allTableauKeys = new Set();
const CROSS_ENCOUNTER_TABLEAU_RX = /^(beat2.*|beat3_.*|farewell)$/;
for (const [charId, charDef] of Object.entries(charactersJson.characters ?? {})) {
  if (charDef?.role !== 'dream_persona') continue;
  const tableaus = charDef.tableaus ?? {};
  const keys = new Set(Object.keys(tableaus));
  dreamPersonaTableaus.set(charId, keys);
  for (const k of keys) allTableauKeys.add(k);

  if (!tableaus.base) {
    console.error(`[lint-narrative] Check 20: Dream persona "${charId}" missing required "base" tableau in characters.json`);
    errors++;
  }

  const postureVariants = Array.isArray(charDef.postureVariants) ? charDef.postureVariants : [];
  const uniquePostures = new Set(postureVariants);
  dreamPersonaSameRoomKeys.set(charId, new Set(['base', ...uniquePostures]));
  if (uniquePostures.size < 3) {
    console.error(
      `[lint-narrative] Check 20: Dream persona "${charId}" must define >= 3 unique room-registered postureVariants in characters.json (found ${uniquePostures.size})`
    );
    errors++;
  }
  for (const poseKey of uniquePostures) {
    if (!tableaus[poseKey]) {
      console.error(
        `[lint-narrative] Check 20: Dream persona "${charId}" postureVariant "${poseKey}" is missing from tableaus in characters.json`
      );
      errors++;
    }
  }
  for (const [tKey, tDef] of Object.entries(tableaus)) {
    const imgRel = tDef?.image;
    if (typeof imgRel !== 'string' || !imgRel.trim()) {
      console.error(`[lint-narrative] Check 20: Dream persona "${charId}.tableaus.${tKey}" missing image path`);
      errors++;
      continue;
    }
    const imgAbs = path.join(ROOT, imgRel);
    if (!fs.existsSync(imgAbs) || fs.statSync(imgAbs).size <= 1024) {
      console.error(`[lint-narrative] Check 20: Missing or empty tableau asset "${imgRel}" for "${charId}.tableaus.${tKey}"`);
      errors++;
    }
  }
}

for (const fullPath of allInkPaths) {
  const file = path.relative(DIALOGUE_DIR, fullPath).replace(/\\/g, '/');
  const lines = fs.readFileSync(fullPath, 'utf8').split(/\r?\n/);
  let currentPortrait = null;
  let currentKnot = '__root__';
  const knotNodes = new Map();
  const ensureKnotNode = (name) => {
    if (!knotNodes.has(name)) {
      knotNodes.set(name, { owners: new Set(), tableaus: [], adj: new Set() });
    }
    return knotNodes.get(name);
  };
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();
    if (/^\s*===/.test(line)) {
      currentPortrait = null;
      const km = trimmed.match(/^===\s*(?:function\s+)?([a-zA-Z0-9_]+)/);
      if (km) currentKnot = km[1];
    }
    const knotNode = ensureKnotNode(currentKnot);
    const portraitHit = line.match(/# *portrait:([a-zA-Z0-9_-]+)/);
    if (portraitHit) {
      currentPortrait = portraitHit[1];
      if (dreamPersonaTableaus.has(currentPortrait)) knotNode.owners.add(currentPortrait);
    }

    if (!trimmed.startsWith('//')) {
      const codeOnly = line.replace(/\/\/.*$/, '');
      for (const divertMatch of codeOnly.matchAll(/->\s*([a-zA-Z0-9_]+)/g)) {
        const targetKnot = divertMatch[1];
        if (targetKnot === 'DONE' || targetKnot === 'END') continue;
        const targetNode = ensureKnotNode(targetKnot);
        knotNode.adj.add(targetKnot);
        targetNode.adj.add(currentKnot);
      }
    }

    const tableauHit = line.match(/# *tableau:([a-zA-Z0-9_-]+)/);
    if (!tableauHit) continue;
    const tKey = tableauHit[1];
    const speakerHit = line.match(/# *speaker:([a-zA-Z0-9_-]+)/);
    if (speakerHit?.[1] && dreamPersonaTableaus.has(speakerHit[1])) {
      knotNode.owners.add(speakerHit[1]);
    }
    const owner = speakerHit?.[1] && dreamPersonaTableaus.has(speakerHit[1])
      ? speakerHit[1]
      : currentPortrait && dreamPersonaTableaus.has(currentPortrait)
        ? currentPortrait
        : null;

    knotNode.tableaus.push({ owner, key: tKey, line: i + 1 });

    if (owner) {
      if (!dreamPersonaTableaus.get(owner)?.has(tKey)) {
        console.error(
          `[lint-narrative] Check 20: Unknown # tableau:${tKey} for "${owner}" in ${file}:${i + 1} (valid: ${[...(dreamPersonaTableaus.get(owner) ?? [])].join(', ')})`
        );
        errors++;
      }
    } else if (!allTableauKeys.has(tKey)) {
      console.error(`[lint-narrative] Check 20: Unknown # tableau:${tKey} in ${file}:${i + 1}`);
      errors++;
    }
  }

  // Check 20b: Single-position stability within a conversation knot chain (no mixing base/postureVariants with beat2*/beat3_*/farewell)
  const visitedKnots = new Set();
  for (const startKnot of knotNodes.keys()) {
    if (visitedKnots.has(startKnot)) continue;
    const queue = [startKnot];
    const compKnots = [];
    const compOwners = new Set();
    const compTableaus = [];
    visitedKnots.add(startKnot);
    while (queue.length > 0) {
      const k = queue.shift();
      compKnots.push(k);
      const node = knotNodes.get(k);
      if (!node) continue;
      for (const o of node.owners) compOwners.add(o);
      for (const t of node.tableaus) compTableaus.push(t);
      for (const nxt of node.adj) {
        if (!visitedKnots.has(nxt)) {
          visitedKnots.add(nxt);
          queue.push(nxt);
        }
      }
    }
    const fallbackOwner = compOwners.size === 1 ? [...compOwners][0] : null;
    const byOwner = new Map();
    for (const t of compTableaus) {
      const resolvedOwner = t.owner ?? fallbackOwner;
      if (!resolvedOwner || !dreamPersonaSameRoomKeys.has(resolvedOwner)) continue;
      if (!byOwner.has(resolvedOwner)) byOwner.set(resolvedOwner, { sameRoom: new Set(), crossSetting: new Set() });
      const rec = byOwner.get(resolvedOwner);
      if (dreamPersonaSameRoomKeys.get(resolvedOwner).has(t.key)) {
        rec.sameRoom.add(t.key);
      }
      if (CROSS_ENCOUNTER_TABLEAU_RX.test(t.key)) {
        rec.crossSetting.add(t.key);
      }
    }
    for (const [owner, rec] of byOwner.entries()) {
      if (rec.sameRoom.size > 0 && rec.crossSetting.size > 0) {
        console.error(
          `[lint-narrative] Check 20b: Conversation knot chain [${compKnots.join(', ')}] mixes same-room postureVariants (${[...rec.sameRoom].join(', ')}) with cross-encounter setting keys (${[...rec.crossSetting].join(', ')}) for "${owner}" in ${file}`
        );
        errors++;
      }
    }
  }
}

if (errors > 0) {
  console.error(`[lint-narrative] FAILED with ${errors} issue(s).`);
  process.exit(1);
}

if (softLongVoLines > 0) {
  console.log(`[lint-narrative] Note: ${softLongVoLines} voiced line(s) sit in soft ${VO_CHAR_WARN + 1}..${VO_CHAR_HARD_CAP} char range (under ${VO_CHAR_HARD_CAP} hard cap).`);
}
console.log(
  `[lint-narrative] PASS (${totalInkWords} Ink words across ${compiledInkFiles.length} compiled Ink file(s), ${seenLineIds.size} unique line IDs, choice tags, Checks 13-20 cohesion/spoiler/scale/posture contracts, 1420/1406 voice parity, anti-HTML & zero spoiler dots, Codex, VO & Lyria music verified).`
);
