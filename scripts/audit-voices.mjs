#!/usr/bin/env node
/**
 * Deterministic Voice Consistency & Audio QA Auditor for Instance-1419.
 * Runs cleanly in Node + ffmpeg/ffprobe (zero Python/MLX/GPU dependencies — CI-ready).
 *
 * Checks:
 *  1. Single-Biological-Anchor Architecture & Committed Anchor SHA Lock
 *  2. Parakeet STT WER + Punctuation / Clause-Boundary Alignment (voice-qa-rules.mjs)
 *  3. Audio DSP & Signal Hygiene:
 *       - Sample rate (24000 Hz) & bitrate (<= 72000 bps)
 *       - Loudness bounds (LUFS within [lufsMin, lufsMax], default [-19.2, -14.8])
 *       - Internal pause ceiling (maxInternalPauseSec, default 1.35s)
 *       - Non-speech tail hallucination detector (isolated post-pause spectral outlier burst)
 *       - Within-speaker F0 & spectral-centroid consistency (flags emotion-anchor voice swaps!)
 *
 * Flags:
 *   --strict          Exit 1 on any error-severity issue (used by --release / CI on main)
 *   --json[=PATH]     Write machine-readable audit report (default artifacts/voice_audit.json)
 *   --ids-only        Print comma-separated flagged lineIds (for targeted regeneration)
 *   --backfill        Backfill measured lufs/f0Med/maxPauseMs/durSec/qaFlags into voice_script.json
 *   --skip-audio-dsp  Skip ffmpeg/ffprobe decoding (metadata + punctuation + anchor checks only)
 */
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {
  resolveAnchorsDir,
  resolveVoiceAnchorSpec,
  sha256File,
} from './voice-extract.mjs';
import {
  analyzePunctuationAlignment,
  computeWer,
  endsWithCutoffDash,
  normalizeWordsForWer,
} from './voice-qa-rules.mjs';

const ROOT = path.resolve(process.cwd());
const PROFILES_PATH = path.join(ROOT, 'src', 'content', 'voice_profiles.json');
const VOICE_SCRIPT_PATH = path.join(ROOT, 'src', 'content', 'dialogue', 'compiled', 'voice_script.json');
const MANIFEST_PATH = path.join(ROOT, 'assets', 'MANIFEST.json');

const argv = process.argv.slice(2);
const strictMode = argv.includes('--strict') || argv.includes('--release');
const idsOnly = argv.includes('--ids-only');
const backfill = argv.includes('--backfill');
const skipAudioDsp = argv.includes('--skip-audio-dsp');
const jsonArg = argv.find((a) => a === '--json' || a.startsWith('--json='));
const jsonOutPath = jsonArg
  ? jsonArg.includes('=')
    ? path.resolve(ROOT, jsonArg.split('=')[1])
    : path.join(ROOT, 'artifacts', 'voice_audit.json')
  : null;

function resolveBinary(bin) {
  const candidates = [`/opt/homebrew/bin/${bin}`, `/usr/local/bin/${bin}`, `/usr/bin/${bin}`, bin];
  for (const cand of candidates) {
    if (cand !== bin && !fs.existsSync(cand)) continue;
    try {
      execFileSync(cand, ['-version'], { stdio: 'ignore' });
      return cand;
    } catch {
      // try next candidate
    }
  }
  return null;
}

const FFMPEG_BIN = resolveBinary('ffmpeg');
const FFPROBE_BIN = resolveBinary('ffprobe');

function median(arr) {
  if (!arr.length) return 0;
  const s = [...arr].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 === 0 ? (s[m - 1] + s[m]) / 2 : s[m];
}

function mean(arr) {
  if (!arr.length) return 0;
  return arr.reduce((a, b) => a + b, 0) / arr.length;
}

function pstdev(arr) {
  if (arr.length < 2) return 0;
  const m = mean(arr);
  return Math.sqrt(arr.reduce((acc, x) => acc + (x - m) ** 2, 0) / arr.length);
}

function probeMp3(mp3Path) {
  const raw = execFileSync(
    FFPROBE_BIN,
    ['-v', 'error', '-select_streams', 'a:0', '-show_entries', 'stream=sample_rate,bit_rate,channels,duration', '-of', 'json', mp3Path],
    { encoding: 'utf8' }
  );
  const st = JSON.parse(raw)?.streams?.[0] ?? {};
  return {
    sampleRate: Number(st.sample_rate) || 0,
    bitRate: Number(st.bit_rate) || 0,
    channels: Number(st.channels) || 0,
    durationSec: Number((Number(st.duration) || 0).toFixed(3)),
  };
}

function parseLoudnormJson(stderrText) {
  const m = String(stderrText).match(/\{[^{}]*"input_i"[^{}]*\}/s);
  if (!m) return null;
  try {
    const parsed = JSON.parse(m[0]);
    const val = Number.parseFloat(parsed.input_i);
    return Number.isFinite(val) ? Number(val.toFixed(2)) : null;
  } catch {
    return null;
  }
}

function measureAudioLufsAndPcm(mp3Path) {
  // Run loudnorm measure
  const lnRes = spawnSync(
    FFMPEG_BIN,
    ['-hide_banner', '-nostats', '-i', mp3Path, '-af', 'loudnorm=I=-17:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-'],
    { encoding: 'utf8', maxBuffer: 4 * 1024 * 1024 }
  );
  const lufs = parseLoudnormJson(lnRes.stderr);

  // Decode to 16kHz mono s16le PCM
  const pcmRes = spawnSync(
    FFMPEG_BIN,
    ['-v', 'error', '-i', mp3Path, '-ac', '1', '-ar', '16000', '-f', 's16le', '-'],
    { maxBuffer: 32 * 1024 * 1024 }
  );
  const buf = pcmRes.stdout;
  if (!buf || buf.length < 3200) {
    return { lufs, durSec: 0, maxPauseMs: 0, f0Med: 0, centroidHz: 0, tailBurstAfterGap: false, halfF0ShiftPct: 0, bandVec: [0, 0, 0, 0, 0] };
  }

  const n = Math.floor(buf.length / 2);
  const samples = new Float32Array(n);
  const inv = 1 / 32768;
  for (let i = 0; i < n; i++) {
    samples[i] = buf.readInt16LE(i * 2) * inv;
  }

  // RMS envelope (20ms win, 10ms hop)
  const hop = 160;
  const win = 320;
  const nFrames = Math.max(0, Math.floor((n - win) / hop));
  const rmsFrames = new Float32Array(nFrames);
  let maxRms = 1e-9;
  for (let f = 0; f < nFrames; f++) {
    let s2 = 0;
    const base = f * hop;
    for (let j = 0; j < win; j++) {
      const v = samples[base + j];
      s2 += v * v;
    }
    const r = Math.sqrt(s2 / win);
    rmsFrames[f] = r;
    if (r > maxRms) maxRms = r;
  }

  const silThresh = Math.max(maxRms * 0.055, 0.008);
  let firstSp = -1;
  let lastSp = -1;
  for (let f = 0; f < nFrames; f++) {
    if (rmsFrames[f] > silThresh) {
      if (firstSp === -1) firstSp = f;
      lastSp = f;
    }
  }

  let maxPauseMs = 0;
  const pauses = [];
  if (firstSp >= 0 && lastSp > firstSp) {
    let curSil = 0;
    for (let f = firstSp; f <= lastSp; f++) {
      if (rmsFrames[f] > silThresh) {
        if (curSil >= 20) {
          const durMs = curSil * 10;
          pauses.push({ start: f - curSil, durMs });
          if (durMs > maxPauseMs) maxPauseMs = durMs;
        }
        curSil = 0;
      } else {
        curSil++;
      }
    }
  }

  // Pure JS radix-2 FFT (N=512 -> 256 bins @ 31.25 Hz/bin)
  const hann = new Float32Array(512);
  for (let k = 0; k < 512; k++) hann[k] = 0.5 * (1 - Math.cos((2 * Math.PI * k) / 511));

  function spectralProfile(startSample, endSample) {
    const bandE = [0, 0, 0, 0, 0];
    let centSum = 0;
    let count = 0;
    const xr = new Float64Array(512);
    const xi = new Float64Array(512);
    for (let i = startSample; i + 512 <= endSample; i += 1280) {
      let e = 0;
      for (let k = 0; k < 512; k++) {
        const v = samples[i + k];
        e += v * v;
      }
      if (e < silThresh * silThresh * 512 * 2.0) continue;
      for (let k = 0; k < 512; k++) {
        xr[k] = samples[i + k] * hann[k];
        xi[k] = 0;
      }
      // Bit reversal
      let j = 0;
      for (let idx = 1; idx < 512; idx++) {
        let bit = 256;
        while (j & bit) {
          j ^= bit;
          bit >>= 1;
        }
        j ^= bit;
        if (idx < j) {
          const tr = xr[idx];
          xr[idx] = xr[j];
          xr[j] = tr;
        }
      }
      for (let len = 2; len <= 512; len <<= 1) {
        const ang = (-2 * Math.PI) / len;
        const wlr = Math.cos(ang);
        const wli = Math.sin(ang);
        const half = len >> 1;
        for (let b = 0; b < 512; b += len) {
          let wr = 1;
          let wi = 0;
          for (let k = 0; k < half; k++) {
            const ur = xr[b + k];
            const ui = xi[b + k];
            const vr = xr[b + k + half] * wr - xi[b + k + half] * wi;
            const vi = xr[b + k + half] * wi + xi[b + k + half] * wr;
            xr[b + k] = ur + vr;
            xi[b + k] = ui + vi;
            xr[b + k + half] = ur - vr;
            xi[b + k + half] = ui - vi;
            const nwr = wr * wlr - wi * wli;
            wi = wr * wli + wi * wlr;
            wr = nwr;
          }
        }
      }
      let totP = 1e-12;
      let totM = 1e-12;
      let mWeighted = 0;
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0;
      for (let k = 3; k < 256; k++) {
        const mag = Math.hypot(xr[k], xi[k]);
        const pwr = mag * mag;
        totP += pwr;
        totM += mag;
        mWeighted += mag * (k * 31.25);
        if (k < 10) b0 += pwr;
        else if (k < 26) b1 += pwr;
        else if (k < 65) b2 += pwr;
        else if (k < 145) b3 += pwr;
        else b4 += pwr;
      }
      bandE[0] += b0 / totP;
      bandE[1] += b1 / totP;
      bandE[2] += b2 / totP;
      bandE[3] += b3 / totP;
      bandE[4] += b4 / totP;
      centSum += mWeighted / totM;
      count++;
    }
    if (count === 0) return { centroidHz: 0, bandVec: [0, 0, 0, 0, 0] };
    return {
      centroidHz: Number((centSum / count).toFixed(1)),
      bandVec: bandE.map((x) => Number((x / count).toFixed(4))),
    };
  }

  const spStartSample = firstSp >= 0 ? firstSp * hop : 0;
  const spEndSample = lastSp >= 0 ? Math.min(n, (lastSp + 1) * hop) : n;
  const fullSpec = spectralProfile(spStartSample, spEndSample);

  // Tail hallucination check: significant pause >= 750ms near tail followed by spectrally divergent non-speech drone/burst (e.g. ovs_open_high)
  let tailBurstAfterGap = false;
  for (let pi = pauses.length - 1; pi >= 0; pi--) {
    const p = pauses[pi];
    const bodyDurMs = (p.start - firstSp) * 10;
    const afterStartF = p.start + Math.floor(p.durMs / 10);
    const afterDurMs = (lastSp - afterStartF + 1) * 10;
    if (bodyDurMs >= 900 && p.durMs >= 750 && afterDurMs >= 450 && afterDurMs <= 4500) {
      const bodySpec = spectralProfile(spStartSample, p.start * hop);
      const tailSpec = spectralProfile(afterStartF * hop, spEndSample);
      const dot = bodySpec.bandVec.reduce((acc, v, k) => acc + v * tailSpec.bandVec[k], 0);
      const n1 = Math.hypot(...bodySpec.bandVec);
      const n2 = Math.hypot(...tailSpec.bandVec);
      const cosSim = n1 > 0 && n2 > 0 ? dot / (n1 * n2) : 1;
      const tailLowFreqDrone = tailSpec.centroidHz > 0 && tailSpec.centroidHz < bodySpec.centroidHz * 0.55;
      if (cosSim < 0.72 || (p.durMs >= 1400 && cosSim < 0.85 && tailLowFreqDrone)) {
        tailBurstAfterGap = true;
      }
      break;
    }
  }

  // F0 median via 8kHz decimated autocorrelation on 40ms frames (step 45ms for speed)
  const f0Vals = [];
  const f8 = new Float32Array(320);
  for (let i = spStartSample; i + 640 <= spEndSample; i += 720) {
    let e = 0;
    for (let k = 0; k < 640; k++) {
      const v = samples[i + k];
      e += v * v;
    }
    if (e < silThresh * silThresh * 640 * 2.5) continue;
    let m8 = 0;
    for (let k = 0; k < 320; k++) {
      f8[k] = samples[i + k * 2];
      m8 += f8[k];
    }
    m8 /= 320;
    let e0 = 0;
    for (let k = 0; k < 320; k++) {
      f8[k] -= m8;
      e0 += f8[k] * f8[k];
    }
    if (e0 < 1e-6) continue;
    let bestR = 0;
    let bestLag = 0;
    const corrs = [];
    for (let lag = 23; lag < 115; lag++) {
      let num = 0, d1 = 0, d2 = 0;
      const lim = 320 - lag;
      for (let k = 0; k < lim; k++) {
        const a = f8[k];
        const b = f8[k + lag];
        num += a * b;
        d1 += a * a;
        d2 += b * b;
      }
      const r = d1 > 0 && d2 > 0 ? num / Math.sqrt(d1 * d2) : 0;
      corrs.push([lag, r]);
      if (r > bestR) {
        bestR = r;
        bestLag = lag;
      }
    }
    if (bestR >= 0.52) {
      let chosen = bestLag;
      for (let c = 1; c < corrs.length - 1; c++) {
        const [lagC, rC] = corrs[c];
        if (rC >= corrs[c - 1][1] && rC >= corrs[c + 1][1] && rC >= bestR * 0.9 && rC >= 0.55) {
          chosen = lagC;
          break;
        }
      }
      f0Vals.push(8000 / chosen);
    }
  }

  const f0Med = f0Vals.length ? Number(median(f0Vals).toFixed(1)) : 0;
  let halfF0ShiftPct = 0;
  if (f0Vals.length >= 8 && f0Med > 1) {
    const mid = Math.floor(f0Vals.length / 2);
    halfF0ShiftPct = Number((((median(f0Vals.slice(mid)) - median(f0Vals.slice(0, mid))) / f0Med) * 100).toFixed(1));
  }

  return {
    lufs,
    durSec: Number((n / 16000).toFixed(2)),
    maxPauseMs,
    f0Med,
    centroidHz: fullSpec.centroidHz,
    bandVec: fullSpec.bandVec,
    tailBurstAfterGap,
    halfF0ShiftPct,
  };
}

function main() {
  const profilesJson = JSON.parse(fs.readFileSync(PROFILES_PATH, 'utf8'));
  const vs = JSON.parse(fs.readFileSync(VOICE_SCRIPT_PATH, 'utf8'));
  const voxCfg = profilesJson.voxcpm2 ?? {};
  const profiles = profilesJson.profiles ?? {};
  const exceptions = voxCfg.qaExceptions ?? {};
  const anchorsDir = resolveAnchorsDir(profilesJson, ROOT);

  const lufsMin = Number(voxCfg.lufsMin ?? -19.2);
  const lufsMax = Number(voxCfg.lufsMax ?? -14.8);
  const maxPauseMsLimit = Math.round(Number(voxCfg.maxInternalPauseSec ?? 1.35) * 1000);
  const defaultMaxWer = Number(voxCfg.sttQaMaxWer ?? 0.12);

  const architectureIssues = [];
  const lineFindings = [];

  // 1. Single-Biological-Anchor & Committed Anchor Checks
  const activeSpeakers = new Set((vs.lines ?? []).map((l) => l.speaker));
  const activeEmotionPairs = new Set((vs.lines ?? []).map((l) => `${l.speaker}:${l.emotion}`));

  for (const [spk, prof] of Object.entries(profiles)) {
    if (prof.voiced === false) continue;
    const v = prof.voxcpm2 ?? {};
    const q = prof.qwen3 ?? {};
    if (!v.anchorFile) {
      architectureIssues.push({ severity: 'error', code: 'MISSING_ANCHOR_FILE', speaker: spk, detail: `${spk} missing voxcpm2.anchorFile` });
    }
    if (q.emotionAnchors && Object.keys(q.emotionAnchors).length > 0) {
      architectureIssues.push({
        severity: 'error',
        code: 'LEGACY_MULTI_SEED_EMOTION_ANCHORS',
        speaker: spk,
        detail: `${spk} still defines legacy qwen3.emotionAnchors (causes separate-seed speaker swaps); use voxcpm2.derivedEmotionPrompts`,
      });
    }
    for (const [emo, dp] of Object.entries(v.derivedEmotionPrompts ?? {})) {
      if (!dp?.promptFile || !String(dp.promptFile).startsWith('prompts/')) {
        architectureIssues.push({
          severity: 'error',
          code: 'INVALID_DERIVED_PROMPT_PATH',
          speaker: spk,
          detail: `${spk}.voxcpm2.derivedEmotionPrompts.${emo}.promptFile must live under "prompts/"`,
        });
      }
      if (dp?.promptFile === v.anchorFile) {
        architectureIssues.push({
          severity: 'error',
          code: 'DERIVED_PROMPT_COLLISION',
          speaker: spk,
          detail: `${spk}.${emo} derived promptFile collides with primary anchorFile`,
        });
      }
    }

    if (activeSpeakers.has(spk)) {
      const spec = resolveVoiceAnchorSpec(spk, 'warm', profilesJson, ROOT);
      const anchorExists = fs.existsSync(spec.anchorPath) && fs.statSync(spec.anchorPath).size > 4096;
      if (!anchorExists) {
        architectureIssues.push({
          severity: voxCfg.requireCommittedAnchors ? 'error' : 'warn',
          code: 'MISSING_COMMITTED_ANCHOR',
          speaker: spk,
          detail: `Active speaker "${spk}" missing committed biological anchor: ${path.relative(ROOT, spec.anchorPath)}`,
        });
      } else if (v.anchorSha256 && sha256File(spec.anchorPath) !== v.anchorSha256) {
        architectureIssues.push({
          severity: 'error',
          code: 'ANCHOR_SHA_MISMATCH',
          speaker: spk,
          detail: `Anchor SHA mismatch for ${spk} (${v.anchorFile}): disk=${sha256File(spec.anchorPath)} != config=${v.anchorSha256}`,
        });
      }
      for (const [emo, dp] of Object.entries(v.derivedEmotionPrompts ?? {})) {
        if (!activeEmotionPairs.has(`${spk}:${emo}`)) continue;
        const pPath = path.join(anchorsDir, dp.promptFile);
        const pExists = fs.existsSync(pPath) && fs.statSync(pPath).size > 4096;
        if (!pExists) {
          architectureIssues.push({
            severity: voxCfg.requireCommittedAnchors ? 'error' : 'warn',
            code: 'MISSING_DERIVED_PROMPT',
            speaker: spk,
            detail: `Active emotion "${spk}:${emo}" missing derived prompt WAV: ${path.relative(ROOT, pPath)}`,
          });
        } else if (dp.promptSha256 && sha256File(pPath) !== dp.promptSha256) {
          architectureIssues.push({
            severity: 'error',
            code: 'DERIVED_PROMPT_SHA_MISMATCH',
            speaker: spk,
            detail: `Derived prompt SHA mismatch for ${spk}:${emo}: disk=${sha256File(pPath)} != config=${dp.promptSha256}`,
          });
        }
      }
    }
  }

  // Biological identity parity across sibling_primary, sibling_secondary, archive_echo
  const bioGroup = ['sibling_primary', 'sibling_secondary', 'archive_echo'].filter((id) => profiles[id]);
  if (bioGroup.length > 1) {
    const refAnchor = profiles[bioGroup[0]].voxcpm2?.anchorFile;
    const refSeed = profiles[bioGroup[0]].voxcpm2?.seed;
    for (const id of bioGroup.slice(1)) {
      if (profiles[id].voxcpm2?.anchorFile !== refAnchor || profiles[id].voxcpm2?.seed !== refSeed) {
        architectureIssues.push({
          severity: 'error',
          code: 'BIOLOGICAL_PARITY_BROKEN',
          speaker: id,
          detail: `${id} biological anchor (${profiles[id].voxcpm2?.anchorFile}/${profiles[id].voxcpm2?.seed}) != sibling_primary (${refAnchor}/${refSeed})`,
        });
      }
    }
  }

  // Check MANIFEST coverage for assets/voice-anchors if directory exists
  if (fs.existsSync(anchorsDir) && fs.existsSync(MANIFEST_PATH)) {
    const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
    const paths = manifest.assets.map((a) => a.path);
    const hasAnchorManifest = paths.some((p) => p.startsWith('assets/voice-anchors/'));
    if (!hasAnchorManifest) {
      architectureIssues.push({
        severity: 'error',
        code: 'UNMANIFESTED_VOICE_ANCHORS',
        speaker: 'all',
        detail: 'assets/voice-anchors/* must be registered in assets/MANIFEST.json',
      });
    }
  }

  // Check for orphaned MP3 files in public/voices/ not referenced by voice_script.json
  const voicesDir = path.join(ROOT, 'public', 'voices');
  if (fs.existsSync(voicesDir)) {
    const referencedMp3s = new Set((vs.lines ?? []).map((l) => path.basename(l.audioFile ?? '')));
    const diskMp3s = fs.readdirSync(voicesDir).filter((f) => f.endsWith('.mp3')).sort();
    const orphans = diskMp3s.filter((f) => !referencedMp3s.has(f));
    if (orphans.length > 0) {
      architectureIssues.push({
        severity: 'error',
        code: 'ORPHAN_MP3',
        speaker: 'all',
        detail: `${orphans.length} orphaned MP3 file(s) in public/voices/ not in voice_script.json: ${orphans.slice(0, 6).join(', ')}${orphans.length > 6 ? ` (+${orphans.length - 6} more)` : ''}`,
      });
    }
  }

  // 2. Per-Line Audio DSP + Punctuation Alignment Audit
  const canDsp = !skipAudioDsp && Boolean(FFMPEG_BIN && FFPROBE_BIN);
  if (!canDsp && !skipAudioDsp && !idsOnly) {
    console.warn('[audit-voices] WARN: ffmpeg/ffprobe unavailable; skipping DSP metrics (checking STT & anchors only).');
  }

  const perLineMetrics = [];
  for (const line of vs.lines ?? []) {
    const mp3Path = path.join(ROOT, 'public', line.audioFile);
    const exists = fs.existsSync(mp3Path) && fs.statSync(mp3Path).size > 512;
    const isCutoff = Boolean(line.isCutoff || endsWithCutoffDash(line.text));
    const issues = [];
    const ex = exceptions[line.lineId] ?? null;
    const allowedCodes = new Set(ex?.allowCodes ?? []);

    if (!exists) {
      issues.push({ severity: 'error', code: 'MISSING_MP3', detail: `Missing audio file ${line.audioFile}` });
      lineFindings.push({ lineId: line.lineId, speaker: line.speaker, emotion: line.emotion, issues });
      continue;
    }

    // Recompute normalized WER directly when sttTranscript is persisted (avoids stale digit-format false positives)
    const wc = normalizeWordsForWer(line.spokenText).length;
    const maxWer = wc < 5 ? Math.max(defaultMaxWer, 0.20) : defaultMaxWer;
    const effectiveWer =
      typeof line.sttTranscript === 'string' && line.sttTranscript.trim()
        ? computeWer(line.spokenText, line.sttTranscript)
        : line.sttWer;
    if (typeof effectiveWer === 'number' && effectiveWer > maxWer && !allowedCodes.has('HIGH_WER')) {
      issues.push({
        severity: 'error',
        code: 'HIGH_WER',
        detail: `wer=${effectiveWer} > ${maxWer} (stt="${line.sttTranscript ?? ''}")`,
      });
    }

    // Parakeet Punctuation & Clause-Boundary Alignment
    if (typeof line.sttTranscript === 'string' && line.sttTranscript.trim()) {
      const pa = analyzePunctuationAlignment(line.spokenText, line.sttTranscript, { isCutoff });
      for (const iss of pa.issues) {
        if (iss.severity === 'info') continue;
        if (allowedCodes.has(iss.code)) continue;
        issues.push(iss);
      }
    }

    // Audio DSP checks
    let dsp = null;
    let probe = null;
    if (canDsp) {
      probe = probeMp3(mp3Path);
      if (probe.sampleRate !== 24000 || probe.bitRate > 72000 || probe.channels !== 1) {
        issues.push({
          severity: 'error',
          code: 'FORMAT_PARITY',
          detail: `Expected 24000Hz mono <=72kbps, got ${probe.sampleRate}Hz ${probe.channels}ch ${probe.bitRate}bps`,
        });
      }
      dsp = measureAudioLufsAndPcm(mp3Path);
      const cps = dsp.durSec > 0 ? Number((line.spokenText.length / dsp.durSec).toFixed(1)) : 0;

      if (dsp.lufs !== null && (dsp.lufs < lufsMin || dsp.lufs > lufsMax) && !allowedCodes.has('LUFS_OUT_OF_RANGE')) {
        issues.push({
          severity: dsp.lufs < lufsMin - 1.5 || dsp.lufs > lufsMax + 1.5 ? 'error' : 'warn',
          code: 'LUFS_OUT_OF_RANGE',
          detail: `Integrated loudness ${dsp.lufs} LUFS outside [${lufsMin}, ${lufsMax}]`,
        });
      }
      if (dsp.tailBurstAfterGap && !allowedCodes.has('TAIL_HALLUCINATION')) {
        issues.push({
          severity: 'error',
          code: 'TAIL_HALLUCINATION',
          detail: `Non-speech tail burst detected after >=600ms silence gap (maxPause=${dsp.maxPauseMs}ms)`,
        });
      }
      if (dsp.maxPauseMs > maxPauseMsLimit && !allowedCodes.has('LONG_PAUSE')) {
        issues.push({
          severity: dsp.maxPauseMs >= 1650 ? 'error' : 'warn',
          code: 'LONG_PAUSE',
          detail: `Internal silence gap ${dsp.maxPauseMs}ms exceeds ${maxPauseMsLimit}ms`,
        });
      }
      if (line.spokenText.length >= 32 && (cps < 8.8 || cps > 21.5) && !allowedCodes.has('EXTREME_PACING')) {
        issues.push({
          severity: 'warn',
          code: 'EXTREME_PACING',
          detail: `Speaking rate ${cps} chars/sec outside [8.8, 21.5]`,
        });
      }
      perLineMetrics.push({ line, dsp, probe, cps, issues, allowedCodes });
    } else {
      perLineMetrics.push({ line, dsp: null, probe: null, cps: 0, issues, allowedCodes });
    }
  }

  // 3. Cross-Speaker & Cross-Emotion Consistency Outlier Detection (catches speaker swaps!)
  if (canDsp) {
    const bySpeaker = new Map();
    for (const item of perLineMetrics) {
      if (!item.dsp) continue;
      const list = bySpeaker.get(item.line.speaker) ?? [];
      list.push(item);
      bySpeaker.set(item.line.speaker, list);
    }

    for (const [spk, items] of bySpeaker.entries()) {
      if (items.length < 4) continue;
      // Establish baseline from non-degraded emotions when available
      const baseItems = items.filter((x) => x.line.emotion !== 'clipped' && x.line.emotion !== 'fractured');
      const refSet = baseItems.length >= 3 ? baseItems : items;
      const refF0s = refSet.map((x) => x.dsp.f0Med).filter((v) => v > 40);
      const refCents = refSet.map((x) => x.dsp.centroidHz).filter((v) => v > 100);
      const medF0 = median(refF0s);
      const stdF0 = Math.max(pstdev(refF0s), 6.0);
      const medCent = median(refCents);
      const stdCent = Math.max(pstdev(refCents), 140.0);

      // Check emotion-group centroid shift (detects systemic separate-anchor speaker swap!)
      const byEmo = new Map();
      for (const it of items) {
        const l = byEmo.get(it.line.emotion) ?? [];
        l.push(it);
        byEmo.set(it.line.emotion, l);
      }
      for (const [emo, eItems] of byEmo.entries()) {
        if (eItems.length < 3 || (emo !== 'clipped' && emo !== 'fractured')) continue;
        const emoCent = median(eItems.map((x) => x.dsp.centroidHz).filter((v) => v > 100));
        const emoF0Std = pstdev(eItems.map((x) => x.dsp.f0Med).filter((v) => v > 40));
        const centRatio = medCent > 0 ? Math.abs(emoCent - medCent) / medCent : 0;
        if (centRatio >= 0.30) {
          architectureIssues.push({
            severity: 'error',
            code: 'EMOTION_SPEAKER_SWAP_DETECTED',
            speaker: spk,
            detail: `${spk} emotion="${emo}" median spectral centroid (${emoCent.toFixed(0)} Hz) diverges ${(centRatio * 100).toFixed(0)}% from baseline (${medCent.toFixed(0)} Hz) across ${eItems.length} clips — indicates separate-voice speaker swap!`,
          });
        } else if (emoF0Std > stdF0 * 2.4 && emoF0Std > 15) {
          architectureIssues.push({
            severity: 'warn',
            code: 'EMOTION_PITCH_INSTABILITY',
            speaker: spk,
            detail: `${spk} emotion="${emo}" F0 std (${emoF0Std.toFixed(1)} Hz) is ${(emoF0Std / stdF0).toFixed(1)}x wider than baseline (${stdF0.toFixed(1)} Hz)`,
          });
        }
      }

      // Per-clip extreme pitch/timbre outlier check
      for (const item of items) {
        const { dsp, allowedCodes } = item;
        if (medF0 > 40 && dsp.f0Med > 40) {
          const semitones = Math.abs(12 * Math.log2(dsp.f0Med / medF0));
          const zF0 = Math.abs(dsp.f0Med - medF0) / stdF0;
          if (semitones >= 3.8 && zF0 >= 2.8 && !allowedCodes.has('PITCH_OUTLIER')) {
            item.issues.push({
              severity: semitones >= 4.5 ? 'error' : 'warn',
              code: 'PITCH_OUTLIER',
              detail: `F0=${dsp.f0Med}Hz deviates ${semitones.toFixed(1)} semitones from ${spk} baseline ${medF0.toFixed(1)}Hz`,
            });
          }
        }
        if (medCent > 100 && dsp.centroidHz > 100) {
          const zCent = Math.abs(dsp.centroidHz - medCent) / stdCent;
          const centRatio = Math.abs(dsp.centroidHz - medCent) / medCent;
          if (zCent >= 3.4 && centRatio >= 0.42 && !allowedCodes.has('TIMBRE_OUTLIER')) {
            item.issues.push({
              severity: 'warn',
              code: 'TIMBRE_OUTLIER',
              detail: `Spectral centroid ${dsp.centroidHz}Hz (z=${zCent.toFixed(1)}) deviates sharply from ${spk} baseline ${medCent.toFixed(0)}Hz`,
            });
          }
        }
      }
    }
  }

  for (const item of perLineMetrics) {
    if (item.issues.length > 0) {
      lineFindings.push({
        lineId: item.line.lineId,
        speaker: item.line.speaker,
        emotion: item.line.emotion,
        issues: item.issues,
      });
    }
    if (backfill && item.dsp) {
      item.line.lufs = item.dsp.lufs;
      item.line.f0Med = item.dsp.f0Med;
      item.line.maxPauseMs = item.dsp.maxPauseMs;
      item.line.durSec = item.dsp.durSec;
      item.line.qaFlags = item.issues.map((i) => `${i.severity}:${i.code}`);
    }
  }

  if (backfill) {
    fs.writeFileSync(VOICE_SCRIPT_PATH, JSON.stringify(vs, null, 2));
  }

  const archErrors = architectureIssues.filter((i) => i.severity === 'error');
  const lineErrors = lineFindings.filter((f) => f.issues.some((i) => i.severity === 'error'));
  const lineWarns = lineFindings.filter((f) => !f.issues.some((i) => i.severity === 'error') && f.issues.length > 0);
  const totalErrors = archErrors.length + lineErrors.length;

  if (jsonOutPath) {
    fs.mkdirSync(path.dirname(jsonOutPath), { recursive: true });
    fs.writeFileSync(
      jsonOutPath,
      JSON.stringify(
        {
          generatedAt: new Date().toISOString(),
          totalLines: (vs.lines ?? []).length,
          strictMode,
          architectureIssues,
          lineFindings,
          summary: {
            archErrors: archErrors.length,
            lineErrors: lineErrors.length,
            lineWarnings: lineWarns.length,
            flaggedLineIds: lineFindings.map((f) => f.lineId),
          },
        },
        null,
        2
      )
    );
  }

  if (idsOnly) {
    console.log(lineFindings.map((f) => f.lineId).join(','));
    process.exit(strictMode && totalErrors > 0 ? 1 : 0);
  }

  console.log(`[audit-voices] Audited ${(vs.lines ?? []).length} voice line(s) (dsp=${canDsp ? 'on' : 'off'}, strict=${strictMode}).`);
  if (architectureIssues.length > 0) {
    console.log(`\nArchitecture / Anchor Findings (${architectureIssues.length}):`);
    for (const iss of architectureIssues) {
      console.log(`  [${iss.severity.toUpperCase()}] ${iss.code} (${iss.speaker}): ${iss.detail}`);
    }
  }
  if (lineFindings.length > 0) {
    console.log(`\nLine QA Findings (${lineErrors.length} error lines, ${lineWarns.length} warn-only lines):`);
    for (const f of lineFindings) {
      const maxSev = f.issues.some((i) => i.severity === 'error') ? 'ERROR' : 'WARN ';
      const desc = f.issues.map((i) => `${i.code}: ${i.detail}`).join(' | ');
      console.log(`  [${maxSev}] ${f.lineId.padEnd(26)} (${f.speaker}/${f.emotion.padEnd(9)}) -> ${desc}`);
    }
  }

  if (strictMode && totalErrors > 0) {
    console.error(`\n[audit-voices] FAILED (--strict): ${archErrors.length} architecture error(s), ${lineErrors.length} line error(s).`);
    process.exit(1);
  }
  console.log(`\n[audit-voices] ${totalErrors === 0 ? 'PASS' : `WARN (${totalErrors} error-level issue(s) — would block --strict/--release)`}.`);
}

main();
