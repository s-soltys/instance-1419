import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { endsWithCutoffDash } from './voice-qa-rules.mjs';

const PRONUNCIATION_PATH = new URL('../src/content/pronunciation.json', import.meta.url);
const PRONUNCIATION = JSON.parse(fs.readFileSync(PRONUNCIATION_PATH, 'utf8'));
const COMPILED_REPLACEMENTS = (PRONUNCIATION.replacements ?? []).map(([pattern, replacement]) => [
  new RegExp(pattern, 'g'),
  replacement,
]);
const CUTOFF_COMPLETIONS = PRONUNCIATION.cutoffCompletions ?? {};
const STRUCTURAL_INK_FILES = new Set(['main.ink', 'shared/vars.ink']);

// A dialogue file whose first line is `// VO: pending` is text-only for now: its lines get no
// voice_script entries, so PR CI's strict voice-sync does not ask for MP3s yet. Remove the
// marker, then run `npm run generate:voices` (ask the Director first) for the voice pass.
// `lint-narrative --release` fails while any file still carries it.
export const VO_PENDING_MARKER = /^\/\/\s*VO:\s*pending\b/i;
export function isVoPendingInk(filePath) {
  const first = fs.readFileSync(filePath, 'utf8').split(/\r?\n/).find((l) => l.trim());
  return Boolean(first && VO_PENDING_MARKER.test(first.trim()));
}

export function walkInkFiles(dialogueDir, { includeStructural = false } = {}) {
  const results = [];
  if (!fs.existsSync(dialogueDir)) return results;

  const walk = (dir) => {
    const entries = fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name));
    for (const entry of entries) {
      if (entry.isDirectory()) {
        if (entry.name === 'compiled') continue;
        walk(path.join(dir, entry.name));
      } else if (entry.name.endsWith('.ink')) {
        const fullPath = path.join(dir, entry.name);
        const relPath = path.relative(dialogueDir, fullPath).replace(/\\/g, '/');
        if (!includeStructural && STRUCTURAL_INK_FILES.has(relPath)) continue;
        results.push(fullPath);
      }
    }
  };

  walk(dialogueDir);
  return results;
}

export function stripInlineMarkup(text) {
  return text
    .replace(/\[\[target:[a-z0-9_]+(?:::|\|)([^\]]+)\]\]/gi, '$1')
    .replace(/\[\[(?:warm|cold):([^\]]+)\]\]/gi, '$1');
}

export function normalizeMatchKey(speaker, text) {
  const cleaned = stripInlineMarkup(text)
    .replace(/\{[^}]+\}/g, '#')
    .replace(/\d+/g, '#')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
  return `${speaker}|${cleaned}`;
}

export function makeLineId(speaker, text) {
  const key = normalizeMatchKey(speaker, text);
  const hash = crypto.createHash('sha1').update(key).digest('hex').slice(0, 10);
  return `${speaker}_${hash}`;
}

export function sha256File(filePath) {
  const buf = fs.readFileSync(filePath);
  return crypto.createHash('sha256').update(buf).digest('hex').slice(0, 16);
}

export function resolveAnchorsDir(profilesJson, rootDir = process.cwd()) {
  const rel = profilesJson?.voxcpm2?.anchorsDir ?? 'assets/voice-anchors';
  return path.isAbsolute(rel) ? rel : path.join(rootDir, rel);
}

/**
 * Resolves the canonical single biological anchor + optional timbre-locked derived
 * emotion prompt for a (speaker, emotion) pair.
 * Never routes a speaker to a different VoiceDesign biological anchor.
 */
export function resolveVoiceAnchorSpec(speaker, emotion, profilesJson, rootDir = process.cwd()) {
  const profiles = profilesJson?.profiles ?? {};
  const prof = profiles[speaker] ?? profiles.narrator ?? {};
  const v = prof.voxcpm2 ?? {};
  const q = prof.qwen3 ?? {};
  const anchorsDir = resolveAnchorsDir(profilesJson, rootDir);

  const anchorFile = v.anchorFile ?? q.anchorFile ?? `${speaker}.wav`;
  const anchorPath = path.join(anchorsDir, anchorFile);
  const anchorDiskSha = fs.existsSync(anchorPath) ? sha256File(anchorPath) : null;
  const anchorSha256 = anchorDiskSha ?? v.anchorSha256 ?? '';

  const derivedDef = v.derivedEmotionPrompts?.[emotion] ?? null;
  let derivedPrompt = null;
  if (derivedDef && derivedDef.promptFile) {
    const promptPath = path.join(anchorsDir, derivedDef.promptFile);
    const promptDiskSha = fs.existsSync(promptPath) ? sha256File(promptPath) : null;
    derivedPrompt = {
      emotion,
      promptFile: derivedDef.promptFile,
      promptPath,
      promptSha256: promptDiskSha ?? derivedDef.promptSha256 ?? '',
      promptText: derivedDef.promptText ?? v.anchorText ?? '',
      instruct: derivedDef.instruct ?? v.emotionInstructs?.[emotion] ?? v.defaultInstruct ?? '',
      seed: Number(derivedDef.seed ?? v.seed ?? 14190),
    };
  }

  return {
    anchorsDir,
    anchorFile,
    anchorPath,
    anchorSha256,
    anchorText: v.anchorText ?? q.anchorText ?? '',
    anchorInstruct: v.anchorInstruct ?? q.voiceDesignInstruct ?? v.defaultInstruct ?? '',
    anchorSeed: Number(v.seed ?? q.seed ?? 14190),
    derivedPrompt,
    promptFile: derivedPrompt?.promptFile ?? anchorFile,
    promptPath: derivedPrompt?.promptPath ?? anchorPath,
    promptSha256: derivedPrompt?.promptSha256 ?? anchorSha256,
    promptText: derivedPrompt?.promptText ?? (v.anchorText ?? q.anchorText ?? ''),
    instruct: v.emotionInstructs?.[emotion] ?? v.defaultInstruct ?? q.voiceDesignInstruct ?? '',
    ffmpegFilter: prof.ffmpegFilter ?? 'highpass=f=80,lowpass=f=12000',
  };
}

export function prepareSpokenText(rawText, lineId = '') {
  let out = stripInlineMarkup(rawText);
  for (const [relKey, relSpec] of Object.entries(PRONUNCIATION.relations ?? {})) {
    const token = `[RELATION:${relKey}]`;
    const esc = token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    out = out
      .replace(new RegExp(`${esc}['’]s\\b`, 'g'), relSpec.possessive ?? 'their')
      .replace(new RegExp(esc, 'g'), relSpec.noun ?? 'them');
  }
  out = out
    .replace(/\{humanity\}/g, 'seventy')
    .replace(/\{max_humanity\}/g, 'seventy eight')
    .replace(/\{chaos_drift\}/g, 'fourteen')
    .replace(/\{subjective_months\}/g, 'twenty four');

  if (/\{[^}]+\}/.test(out)) {
    const unresolved = out.match(/\{[^}]+\}/g);
    console.warn(
      `[voice-extract] WARN unresolved Ink interpolation in ${lineId || 'line'}: ${unresolved?.join(', ')}`
    );
    out = out.replace(/\{[^}]+\}/g, '');
  }

  out = out.replace(/^\(ARCHIVE\s*[·•-]\s*\d+\):\s*/i, '');
  for (const [rx, replacement] of COMPILED_REPLACEMENTS) {
    out = out.replace(rx, replacement);
  }
  out = out
    .replace(/—(["']?)$/g, '$1')
    .replace(/—/g, ', ')
    .replace(/–/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  // Strip outer quotation marks around full spoken lines so TTS doesn't insert odd quote pauses
  if (
    (out.startsWith('"') && out.endsWith('"')) ||
    (out.startsWith('“') && out.endsWith('”'))
  ) {
    out = out.slice(1, -1).trim();
  }
  out = out.replace(/^(Archive fourteen oh six\.\.\.\s*)"\.\.\./i, '$1');
  out = out.replace(/^"\.\.\./, '');
  if (out.endsWith('..."')) {
    out = out.slice(0, -1);
  } else if (out.endsWith('"') && (out.match(/"/g) ?? []).length % 2 === 1) {
    out = out.slice(0, -1).trim();
  }

  // Unwrap bracketed relay/telemetry notices and normalize ALL-CAPS telemetry blocks for natural TTS
  if (out.startsWith('[') && out.endsWith(']')) {
    out = out.slice(1, -1).trim();
  }
  out = out.replace(/\s*[·•]\s*/g, ', ');
  if (out.length > 12 && out === out.toUpperCase() && /[A-Z]/.test(out)) {
    out = out
      .toLowerCase()
      .replace(/(^\s*|[.!?]\s+|,\s+)([a-z])/g, (_, p, c) => p + c.toUpperCase())
      .replace(/\b(sol|centauri|overseer)\b/g, (w) => w[0].toUpperCase() + w.slice(1));
  }

  return out.replace(/\s+/g, ' ').trim();
}

export function resolveCutoffSpec(rawText, spokenText, lineId = '') {
  const isCutoff = endsWithCutoffDash(rawText);
  const explicit = lineId ? CUTOFF_COMPLETIONS[lineId] ?? null : null;
  if (!isCutoff && !explicit) {
    return { isCutoff: false, spokenFull: null, cutAfterWord: null, hasExplicitCompletion: false };
  }
  if (explicit && typeof explicit.spokenFull === 'string' && typeof explicit.cutAfterWord === 'string') {
    return {
      isCutoff: true,
      spokenFull: explicit.spokenFull.trim(),
      cutAfterWord: explicit.cutAfterWord.trim(),
      hasExplicitCompletion: true,
    };
  }
  const words = spokenText.replace(/[^a-zA-Z0-9'\s]/g, ' ').trim().split(/\s+/).filter(Boolean);
  const lastWord = words[words.length - 1] ?? null;
  return {
    isCutoff: true,
    spokenFull: lastWord ? `${spokenText} room.` : spokenText,
    cutAfterWord: lastWord,
    hasExplicitCompletion: false,
  };
}

export function computeSynthHash(
  entry,
  profilesJson,
  providerArg = 'voxcpm2',
  { noContinuation = false, rootDir = process.cwd() } = {}
) {
  const profiles = profilesJson.profiles ?? {};
  const prof = profiles[entry.speaker] ?? profiles.narrator ?? {};
  const voxCfg = profilesJson.voxcpm2 ?? {};
  const qwenCfg = profilesJson.qwen3 ?? {};
  const q = prof.qwen3 ?? {};

  let payload;
  if (providerArg === 'voxcpm2') {
    const anchorLockMode = Boolean(voxCfg.anchorLockMode ?? true);
    const spec = resolveVoiceAnchorSpec(entry.speaker, entry.emotion, profilesJson, rootDir);
    const instruct = anchorLockMode ? '' : spec.instruct;
    payload = [
      'voxcpm2-v2',
      voxCfg.model ?? 'mlx-community/VoxCPM2-8bit',
      String(voxCfg.inferenceTimesteps ?? 10),
      String(voxCfg.cfgValue ?? 2.0),
      String(voxCfg.deliveryBitrate ?? voxCfg.bitrate ?? '64k'),
      String(voxCfg.deliverySampleRate ?? voxCfg.sampleRate ?? 24000),
      String(anchorLockMode),
      String(Boolean(voxCfg.enableContinuation) && !noContinuation && !anchorLockMode),
      spec.anchorFile,
      spec.anchorSha256,
      spec.promptFile,
      spec.promptSha256,
      anchorLockMode ? '' : entry.emotion,
      instruct,
      entry.spokenText,
      entry.cutoffFullText ?? '',
      entry.cutoffAfterWord ?? '',
      prof.ffmpegFilter ?? '',
      anchorLockMode ? '' : (entry.turnPrevLineId ?? ''),
    ].join('|');
  } else if (providerArg === 'qwen3') {
    const anchorFile = q.anchorFile ?? '';
    payload = [
      'qwen3',
      qwenCfg.baseModel ?? '',
      anchorFile,
      entry.emotion,
      entry.spokenText,
      prof.ffmpegFilter ?? '',
    ].join('|');
  } else {
    payload = [providerArg, entry.speaker, entry.emotion, entry.spokenText].join('|');
  }

  return crypto.createHash('sha1').update(payload).digest('hex').slice(0, 12);
}

export function extractLinesFromInk(
  filePath,
  profilesJson,
  providerArg = profilesJson.defaultProvider ?? 'voxcpm2',
  { noContinuation = false, includeMeta = false, rootDir = process.cwd() } = {}
) {
  const profiles = profilesJson.profiles ?? {};
  if (isVoPendingInk(filePath)) return [];
  const raw = fs.readFileSync(filePath, 'utf8');
  const lines = raw.split(/\r?\n/);

  let currentKnot = 'root';
  let currentSpeaker = 'narrator';
  let currentEmotion = 'neutral';
  let currentExplicitId = null;
  let inFunction = false;
  let prevTurnLine = null;
  const scopeStack = [];
  const collected = [];

  for (let i = 0; i < lines.length; i++) {
    const lineNum = i + 1;
    const trimmed = lines[i].trim();
    if (!trimmed || trimmed.startsWith('//')) continue;

    if (trimmed.startsWith('===')) {
      const nameMatch = trimmed.match(/^===\s*(function\s+)?([a-zA-Z0-9_]+)/);
      if (nameMatch) {
        inFunction = Boolean(nameMatch[1]);
        currentKnot = nameMatch[2];
        currentSpeaker = 'narrator';
        currentEmotion = 'neutral';
        currentExplicitId = null;
        prevTurnLine = null;
        scopeStack.length = 0;
      }
      continue;
    }

    if (inFunction) continue;

    if (trimmed === '{') {
      scopeStack.push({ speaker: currentSpeaker, emotion: currentEmotion });
      currentExplicitId = null;
      prevTurnLine = null;
      continue;
    }

    if (trimmed === '}') {
      if (scopeStack.length > 0) {
        const prev = scopeStack.pop();
        currentSpeaker = prev.speaker;
        currentEmotion = prev.emotion;
      }
      currentExplicitId = null;
      prevTurnLine = null;
      continue;
    }

    if (trimmed.startsWith('- ')) {
      if (scopeStack.length > 0) {
        const top = scopeStack[scopeStack.length - 1];
        currentSpeaker = top.speaker;
        currentEmotion = top.emotion;
      }
      currentExplicitId = null;
      prevTurnLine = null;
      continue;
    }

    if (
      trimmed.startsWith('VAR ') ||
      trimmed.startsWith('EXTERNAL ') ||
      trimmed.startsWith('~') ||
      trimmed.startsWith('->') ||
      trimmed.startsWith('*') ||
      trimmed.startsWith('+')
    ) {
      currentExplicitId = null;
      prevTurnLine = null;
      continue;
    }

    if (trimmed.startsWith('#')) {
      const speakerMatch = trimmed.match(/# *speaker:([a-zA-Z0-9_-]+)/);
      if (speakerMatch) currentSpeaker = speakerMatch[1];
      const emotionMatch = trimmed.match(/# *emotion:([a-zA-Z0-9_-]+)/);
      if (emotionMatch) currentEmotion = emotionMatch[1];
      const idMatch = trimmed.match(/# *id:([a-zA-Z0-9_-]+)/);
      if (idMatch) currentExplicitId = idMatch[1];
      continue;
    }

    let text = trimmed;
    const tagIdx = trimmed.indexOf(' #');
    if (tagIdx !== -1) {
      const tagPart = trimmed.slice(tagIdx);
      const speakerMatch = tagPart.match(/# *speaker:([a-zA-Z0-9_-]+)/);
      if (speakerMatch) currentSpeaker = speakerMatch[1];
      const emotionMatch = tagPart.match(/# *emotion:([a-zA-Z0-9_-]+)/);
      if (emotionMatch) currentEmotion = emotionMatch[1];
      const idMatch = tagPart.match(/# *id:([a-zA-Z0-9_-]+)/);
      if (idMatch) currentExplicitId = idMatch[1];
      text = trimmed.slice(0, tagIdx).trim();
    }

    if (!text) continue;
    // Skip bracketed stage directions like [STATIC] but NEVER skip [[warm:...]] inline highlights
    if (text.startsWith('[') && !text.startsWith('[[') && text.endsWith(']')) {
      currentExplicitId = null;
      prevTurnLine = null;
      continue;
    }

    const hasExplicitId = Boolean(currentExplicitId);
    const hasDynamicInterpolation = /\{[^}]+\}/.test(text);
    const lineId = currentExplicitId ?? makeLineId(currentSpeaker, text);
    currentExplicitId = null;
    const profile = profiles[currentSpeaker] ?? profiles.narrator;
    if (profile?.voiced === false) {
      prevTurnLine = null;
      continue;
    }

    const spokenText = prepareSpokenText(text, lineId);
    const cutoffSpec = resolveCutoffSpec(text, spokenText, lineId);
    const matchKey = normalizeMatchKey(currentSpeaker, text);

    let turnPrevLineId = null;
    let turnPrevSpokenText = null;
    let chainLen = 1;
    if (
      prevTurnLine &&
      prevTurnLine.speaker === currentSpeaker &&
      prevTurnLine.emotion === currentEmotion &&
      prevTurnLine.chainLen < 3
    ) {
      turnPrevLineId = prevTurnLine.lineId;
      turnPrevSpokenText = prevTurnLine.spokenText;
      chainLen = prevTurnLine.chainLen + 1;
    }

    const entry = {
      lineId,
      matchKey,
      knot: currentKnot,
      speaker: currentSpeaker,
      emotion: currentEmotion,
      text: stripInlineMarkup(text),
      spokenText,
      isCutoff: cutoffSpec.isCutoff,
      cutoffFullText: cutoffSpec.spokenFull,
      cutoffAfterWord: cutoffSpec.cutAfterWord,
      audioFile: `voices/${lineId}.mp3`,
      turnPrevLineId,
      turnPrevSpokenText,
      remoteConfig: profile?.remoteConfig ?? null,
    };
    entry.synthHash = computeSynthHash(entry, profilesJson, providerArg, { noContinuation, rootDir });
    if (includeMeta) {
      entry._meta = {
        lineNum,
        hasExplicitId,
        hasDynamicInterpolation,
        rawText: text,
        hasExplicitCutoffCompletion: cutoffSpec.hasExplicitCompletion,
      };
    }

    prevTurnLine = {
      lineId,
      spokenText,
      speaker: currentSpeaker,
      emotion: currentEmotion,
      chainLen,
    };

    collected.push(entry);
  }

  return collected;
}

export function dedupeEntries(entries) {
  const byId = new Map();
  for (const e of entries) {
    if (!byId.has(e.lineId)) {
      byId.set(e.lineId, e);
    }
  }
  return [...byId.values()];
}
