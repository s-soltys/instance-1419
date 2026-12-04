import fs from 'node:fs';
import path from 'node:path';
import { resolveAnchorsDir, stripInlineMarkup, walkInkFiles } from './voice-extract.mjs';
import { analyzePunctuationAlignment, computeWer, endsWithCutoffDash } from './voice-qa-rules.mjs';

const ROOT = path.resolve(process.cwd());
const DIALOGUE_DIR = path.join(ROOT, 'src', 'content', 'dialogue');
const MAIN_INK_PATH = path.join(DIALOGUE_DIR, 'main.ink');
const CHARACTERS_PATH = path.join(ROOT, 'src', 'content', 'characters.json');
const SHIFTS_PATH = path.join(ROOT, 'src', 'content', 'shifts.json');
const ANOMALIES_PATH = path.join(ROOT, 'src', 'content', 'anomalies.json');
const VOICE_PROFILES_PATH = path.join(ROOT, 'src', 'content', 'voice_profiles.json');
const VOICE_SCRIPT_PATH = path.join(DIALOGUE_DIR, 'compiled', 'voice_script.json');
const OUT_PATH = path.join(ROOT, 'artifacts', 'playscript.md');
const HTML_OUT_PATH = path.join(ROOT, 'artifacts', 'shift_review.html');

const characters = JSON.parse(fs.readFileSync(CHARACTERS_PATH, 'utf8')).characters ?? {};
const shiftsJson = fs.existsSync(SHIFTS_PATH) ? JSON.parse(fs.readFileSync(SHIFTS_PATH, 'utf8')) : { shifts: [] };
const anomaliesJson = fs.existsSync(ANOMALIES_PATH) ? JSON.parse(fs.readFileSync(ANOMALIES_PATH, 'utf8')) : { anomalies: [] };
const voiceProfilesDoc = fs.existsSync(VOICE_PROFILES_PATH)
  ? JSON.parse(fs.readFileSync(VOICE_PROFILES_PATH, 'utf8'))
  : { profiles: {} };
const voiceProfiles = voiceProfilesDoc.profiles ?? {};
const ANCHORS_DIR = resolveAnchorsDir(voiceProfilesDoc, ROOT);
const voiceScriptJson = fs.existsSync(VOICE_SCRIPT_PATH)
  ? JSON.parse(fs.readFileSync(VOICE_SCRIPT_PATH, 'utf8'))
  : { lines: [] };

const voiceRecById = new Map((voiceScriptJson.lines ?? []).map((l) => [l.lineId, l]));
const anomaliesById = new Map((anomaliesJson.anomalies ?? []).map((a) => [a.id, a]));

function orderInkFiles() {
  const discovered = walkInkFiles(DIALOGUE_DIR, { includeStructural: false });
  const byRel = new Map(
    discovered.map((abs) => [path.relative(DIALOGUE_DIR, abs).replace(/\\/g, '/'), abs])
  );
  const ordered = [];
  const seen = new Set();

  if (fs.existsSync(MAIN_INK_PATH)) {
    const mainRaw = fs.readFileSync(MAIN_INK_PATH, 'utf8');
    for (const m of mainRaw.matchAll(/^\s*INCLUDE\s+(.+)\s*$/gm)) {
      const rel = m[1].trim().replace(/\\/g, '/');
      if (byRel.has(rel) && !seen.has(rel)) {
        ordered.push({ rel, abs: byRel.get(rel) });
        seen.add(rel);
      }
    }
  }

  for (const [rel, abs] of byRel.entries()) {
    if (!seen.has(rel)) {
      ordered.push({ rel, abs });
    }
  }
  return ordered;
}

function speakerLabel(id) {
  return characters[id]?.displayName ?? id.toUpperCase();
}

function speakerColor(id) {
  return characters[id]?.accentColor ?? '#9fb3c8';
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function extractTagValue(tagText, key) {
  const rx = new RegExp(`#\\s*${key}:([^#\\n]+)`);
  const m = tagText.match(rx);
  return m ? m[1].trim() : null;
}

function inferShiftTag(relPath) {
  if (relPath.includes('spike_shift1')) return 'Shift 1';
  const m = relPath.match(/shift(\d+)/i);
  return m ? `Shift ${m[1]}` : 'Shared';
}

function parseDialogueFile(relPath, absPath) {
  const raw = fs.readFileSync(absPath, 'utf8');
  const lines = raw.split(/\r?\n/);

  const md = [`## File: \`${relPath}\``, ''];
  const knots = [];
  let currentKnot = { name: 'root', items: [] };
  let currentSpeaker = 'narrator';
  let currentEmotion = 'neutral';
  let currentExplicitId = null;
  let inFunction = false;
  let lineCount = 0;
  let wordCount = 0;
  let askCount = 0;
  let voicedCount = 0;
  let missingMp3Count = 0;
  const speakerLines = new Map();
  const scopeStack = [];
  let branchDepth = 0;

  const ensureKnot = (name) => {
    if (currentKnot.name !== name) {
      if (currentKnot.items.length > 0 || currentKnot.name !== 'root') {
        knots.push(currentKnot);
      }
      currentKnot = { name, items: [] };
    }
  };

  for (const rawLine of lines) {
    const t = rawLine.trim();
    if (!t || t.startsWith('//')) continue;

    if (t.startsWith('===')) {
      const m = t.match(/^===\s*(function\s+)?([a-zA-Z0-9_]+)/);
      if (m) {
        inFunction = Boolean(m[1]);
        if (!inFunction) {
          md.push('', `### \`${m[2]}\``, '');
          ensureKnot(m[2]);
          currentSpeaker = 'narrator';
          currentEmotion = 'neutral';
          currentExplicitId = null;
          scopeStack.length = 0;
          branchDepth = 0;
        }
      }
      continue;
    }
    if (inFunction) continue;

    if (t.startsWith('VAR ') || t.startsWith('EXTERNAL ') || t.startsWith('INCLUDE ') || t.startsWith('~')) {
      continue;
    }

    if (t === '{') {
      scopeStack.push({ speaker: currentSpeaker, emotion: currentEmotion });
      branchDepth++;
      currentExplicitId = null;
      currentKnot.items.push({ type: 'branch_open', depth: branchDepth, text: '{' });
      continue;
    }

    if (t === '}') {
      if (scopeStack.length > 0) {
        const prev = scopeStack.pop();
        currentSpeaker = prev.speaker;
        currentEmotion = prev.emotion;
      }
      currentKnot.items.push({ type: 'branch_close', depth: branchDepth, text: '}' });
      branchDepth = Math.max(0, branchDepth - 1);
      currentExplicitId = null;
      continue;
    }

    if (t.startsWith('- ')) {
      if (scopeStack.length > 0) {
        const top = scopeStack[scopeStack.length - 1];
        currentSpeaker = top.speaker;
        currentEmotion = top.emotion;
      }
      currentExplicitId = null;
      const condText = t.slice(2).replace(/:$/, '').trim();
      currentKnot.items.push({ type: 'branch_header', depth: branchDepth, text: condText });
      continue;
    }

    if (t.startsWith('->')) {
      const target = t.replace(/^->\s*/, '').trim();
      md.push(`_→ ${target}_`);
      currentKnot.items.push({ type: 'divert', depth: branchDepth, target });
      currentExplicitId = null;
      continue;
    }

    if (t.startsWith('#')) {
      const spk = t.match(/# *speaker:([a-zA-Z0-9_-]+)/);
      if (spk) currentSpeaker = spk[1];
      const emo = t.match(/# *emotion:([a-zA-Z0-9_-]+)/);
      if (emo) currentEmotion = emo[1];
      const idM = t.match(/# *id:([a-zA-Z0-9_-]+)/);
      if (idM) currentExplicitId = idM[1];
      const noteBits = [];
      for (const tagKey of ['visual', 'tableau', 'bg', 'anim', 'audio', 'codex', 'beat', 'audit', 'auto_interrupt', 'resume_dream', 'h_wave']) {
        const val = extractTagValue(t, tagKey);
        if (val) noteBits.push(`${tagKey}:${val}`);
      }
      const pause = t.match(/# *pause:(\d+)/);
      if (pause) noteBits.push(`pause:${pause[1]}ms`);
      if (noteBits.length > 0) {
        md.push(`> *Stage:* ${noteBits.join(' · ')}`);
        currentKnot.items.push({ type: 'stage', depth: branchDepth, notes: noteBits });
      }
      continue;
    }

    if (t.startsWith('*') || t.startsWith('+')) {
      const condMatch = t.match(/^[\*\+]+\s*\{([^}]+)\}/);
      const condition = condMatch ? condMatch[1].trim() : null;
      const choiceClean = stripInlineMarkup(t.replace(/#.*$/, ''))
        .replace(/^[\*\+]+\s*(\{[^}]*\})?\s*/, '')
        .trim();
      const kind = t.match(/# *kind:([a-zA-Z0-9_-]+)/)?.[1] ?? 'choice';
      const weight = t.match(/# *weight:([a-zA-Z0-9_-]+)/)?.[1] ?? null;
      const hint = extractTagValue(t, 'hint');
      const affinity = t.match(/# *affinity:([a-zA-Z0-9_-]+)/)?.[1] ?? null;
      if (kind === 'ask') askCount++;
      md.push(`- **[${kind.toUpperCase()}]** ${choiceClean}`);
      currentKnot.items.push({
        type: 'choice',
        depth: branchDepth,
        sticky: t.startsWith('+'),
        condition,
        text: choiceClean,
        kind,
        weight,
        hint,
        affinity,
      });
      currentExplicitId = null;
      continue;
    }

    let lineSpk = currentSpeaker;
    let lineEmo = currentEmotion;
    let lineId = currentExplicitId;
    let body = t;
    const tagIdx = t.indexOf(' #');
    if (tagIdx !== -1) {
      const tags = t.slice(tagIdx);
      lineSpk = tags.match(/# *speaker:([a-zA-Z0-9_-]+)/)?.[1] ?? lineSpk;
      lineEmo = tags.match(/# *emotion:([a-zA-Z0-9_-]+)/)?.[1] ?? lineEmo;
      lineId = tags.match(/# *id:([a-zA-Z0-9_-]+)/)?.[1] ?? lineId;
      currentSpeaker = lineSpk;
      currentEmotion = lineEmo;
      body = t.slice(0, tagIdx).trim();
    }
    currentExplicitId = null;

    const cleanBody = stripInlineMarkup(body).trim();
    if (!cleanBody) continue;
    lineCount++;
    wordCount += (cleanBody.match(/\b[a-zA-Z0-9'’-]+\b/g) ?? []).length;
    speakerLines.set(lineSpk, (speakerLines.get(lineSpk) ?? 0) + 1);
    md.push(`**${speakerLabel(lineSpk)}** *(${lineEmo})*: ${cleanBody}  `);

    const prof = voiceProfiles[lineSpk];
    const isVoicedSpeaker = prof ? prof.voiced !== false : lineSpk !== 'narrator' && !lineSpk.startsWith('psyche_');
    const mp3Rel = lineId ? `voices/${lineId}.mp3` : null;
    const mp3Disk = mp3Rel ? path.join(ROOT, 'public', mp3Rel) : null;
    const hasMp3 = Boolean(mp3Disk && fs.existsSync(mp3Disk) && fs.statSync(mp3Disk).size > 512);
    const voiceRec = lineId ? voiceRecById.get(lineId) : null;
    const isCutoff = endsWithCutoffDash(cleanBody);
    const sttWer =
      voiceRec?.spokenText && typeof voiceRec?.sttTranscript === 'string'
        ? computeWer(voiceRec.spokenText, voiceRec.sttTranscript)
        : typeof voiceRec?.sttWer === 'number'
          ? voiceRec.sttWer
          : null;
    const punctQa =
      voiceRec?.spokenText && typeof voiceRec?.sttTranscript === 'string'
        ? analyzePunctuationAlignment(voiceRec.spokenText, voiceRec.sttTranscript, { isCutoff })
        : { issues: [], severity: 'ok', penalty: 0 };
    const qaBadges = [];
    for (const iss of punctQa.issues) {
      if (iss.severity === 'error' || iss.severity === 'warn') {
        qaBadges.push({ severity: iss.severity, label: iss.code.replace(/_/g, ' '), title: iss.detail });
      }
    }
    for (const flag of voiceRec?.qaFlags ?? []) {
      const [sev, ...rest] = String(flag).includes(':') ? String(flag).split(':') : ['warn', String(flag)];
      const code = rest.join(':');
      if (!qaBadges.some((b) => b.label === code.replace(/_/g, ' '))) {
        qaBadges.push({
          severity: sev === 'error' ? 'error' : 'warn',
          label: code.replace(/_/g, ' '),
          title: flag,
        });
      }
    }
    const lufs = typeof voiceRec?.lufs === 'number' ? voiceRec.lufs : null;
    const timbreSim = typeof voiceRec?.timbreSim === 'number' ? voiceRec.timbreSim : null;
    const isFlaggedAudio =
      Boolean(isVoicedSpeaker && hasMp3) &&
      (qaBadges.length > 0 ||
        (typeof sttWer === 'number' && sttWer > 0.12) ||
        (lufs !== null && (lufs < -19.2 || lufs > -14.8)));
    if (isVoicedSpeaker) {
      voicedCount++;
      if (!hasMp3) missingMp3Count++;
    }

    currentKnot.items.push({
      type: 'line',
      depth: branchDepth,
      speaker: lineSpk,
      emotion: lineEmo,
      lineId,
      text: cleanBody,
      isVoicedSpeaker,
      hasMp3,
      mp3Src: hasMp3 ? `../public/${mp3Rel}` : null,
      sttWer,
      lufs,
      timbreSim,
      qaBadges,
      isFlaggedAudio,
    });
  }

  if (currentKnot.items.length > 0 || currentKnot.name !== 'root') {
    knots.push(currentKnot);
  }

  return {
    relPath,
    shiftLabel: inferShiftTag(relPath),
    lines: md.join('\n'),
    knots,
    lineCount,
    wordCount,
    askCount,
    voicedCount,
    missingMp3Count,
    speakerLines,
  };
}

function renderShiftTargetCardsHtml() {
  const shifts = [...(shiftsJson.shifts ?? [])].sort((a, b) => a.shift - b.shift);
  return shifts
    .map((sh) => {
      const req = new Set(sh.requiredTargets ?? []);
      const targets = (sh.targetAnomalies ?? [])
        .map((id) => anomaliesById.get(id))
        .filter(Boolean);
      const targetCards = targets
        .map((a) => {
          const isReq = req.has(a.id);
          const brief = a.preScanBrief ?? {};
          const echo = a.postScanEcho ?? {};
          const echoColor = speakerColor(echo.psycheVoice ?? 'psyche_warmth');
          return `
            <div class="target-card" style="--accent:${escapeHtml(a.accentHex ?? '#7ab6d6')}">
              <div class="target-head">
                <span class="pill ${isReq ? 'pill-req' : 'pill-opt'}">${isReq ? 'REQUIRED' : 'OPTIONAL'}</span>
                <span class="pill pill-meta">${escapeHtml(a.scaleClass)} · ${escapeHtml(a.minigameId)}</span>
                <span class="pill pill-meta">Spoiler Floor: S${escapeHtml(a.spoilerFloorShift)}</span>
              </div>
              <div class="target-title">${escapeHtml(a.label)} <span class="muted">(${escapeHtml(a.distanceLabel ?? '')})</span></div>
              <div class="target-sub">${escapeHtml(a.subtitle ?? '')}</div>
              <div class="target-grid">
                <div class="target-block">
                  <div class="block-label">Pre-Scan Brief</div>
                  <div><strong>Objective:</strong> ${escapeHtml(brief.objective ?? '—')}</div>
                  <div><strong>Action:</strong> ${escapeHtml(brief.instrumentAction ?? '—')}</div>
                  <div><strong>Why Now:</strong> ${escapeHtml(brief.whyNow ?? '—')}</div>
                </div>
                <div class="target-block">
                  <div class="block-label">Post-Scan Echo</div>
                  <div><strong>Dossier:</strong> ${escapeHtml(echo.dossierFinding ?? '—')}</div>
                  <div><strong style="color:${escapeHtml(echoColor)}">${escapeHtml(speakerLabel(echo.psycheVoice ?? 'psyche_warmth'))}:</strong> <em>${escapeHtml(echo.psycheLine ?? '—')}</em></div>
                </div>
              </div>
            </div>`;
        })
        .join('\n');

      return `
        <details class="shift-panel" ${sh.status === 'implemented' ? 'open' : ''}>
          <summary class="shift-summary">
            <span class="shift-badge ${sh.status === 'implemented' ? 'status-impl' : 'status-plan'}">SHIFT ${sh.shift} · ${escapeHtml(sh.status.toUpperCase())}</span>
            <span class="shift-title">${escapeHtml(sh.title)}</span>
            <span class="shift-hooks muted">${escapeHtml(sh.narrativeHooks?.openingKnot ?? '')} → ${escapeHtml(sh.narrativeHooks?.dreamKnot ?? '')}</span>
          </summary>
          <p class="shift-mandate">${escapeHtml(sh.shiftMandate ?? '')}</p>
          <div class="target-grid-wrap">${targetCards}</div>
        </details>`;
    })
    .join('\n');
}

function renderVoiceAnchorsHtml() {
  const cards = [];
  for (const [spkId, prof] of Object.entries(voiceProfiles)) {
    if (prof?.voiced === false) continue;
    const v = prof?.voxcpm2;
    if (!v?.anchorFile) continue;
    const anchorDisk = path.join(ANCHORS_DIR, v.anchorFile);
    const hasAnchor = fs.existsSync(anchorDisk) && fs.statSync(anchorDisk).size > 4096;
    const relFromArtifacts = path.relative(path.dirname(HTML_OUT_PATH), anchorDisk).replace(/\\/g, '/');
    const derivedEntries = Object.entries(v.derivedEmotionPrompts ?? {});
    const derivedHtml = derivedEntries
      .map(([emo, dp]) => {
        const dpDisk = path.join(ANCHORS_DIR, dp.promptFile);
        const hasDp = fs.existsSync(dpDisk) && fs.statSync(dpDisk).size > 4096;
        const dpRel = path.relative(path.dirname(HTML_OUT_PATH), dpDisk).replace(/\\/g, '/');
        return `<div class="anchor-sub">
          <span class="pill pill-meta">derived · ${escapeHtml(emo)}</span>
          ${hasDp ? `<audio controls preload="none" src="${escapeHtml(dpRel)}"></audio>` : `<span class="vo-badge vo-pending">prompt pending</span>`}
        </div>`;
      })
      .join('');
    cards.push(`
      <div class="anchor-card" style="border-top-color:${escapeHtml(speakerColor(spkId))}">
        <div class="anchor-title" style="color:${escapeHtml(speakerColor(spkId))}">${escapeHtml(speakerLabel(spkId))} <code>(${escapeHtml(spkId)})</code></div>
        <div class="muted" style="font-size:11px;margin-bottom:6px">${escapeHtml(v.anchorFile)}${v.anchorSha256 ? ` · sha:${escapeHtml(v.anchorSha256.slice(0, 8))}` : ''}</div>
        ${hasAnchor ? `<audio controls preload="none" src="${escapeHtml(relFromArtifacts)}"></audio>` : `<span class="vo-badge vo-pending">anchor not imported</span>`}
        ${derivedHtml}
      </div>
    `);
  }
  return `
    <details class="shift-panel">
      <summary class="shift-summary">
        <span class="shift-badge status-impl">CAST VOICE ANCHORS</span>
        <span class="shift-title">Locked Biological Anchors &amp; Derived Emotion Prompts (${cards.length} voiced roles)</span>
      </summary>
      <div class="anchor-grid">${cards.join('\n')}</div>
    </details>`;
}

function renderHtmlReview(sections, totals) {
  const allSpeakers = Array.from(
    new Set(sections.flatMap((s) => [...s.speakerLines.keys()]))
  ).sort();
  const speakerOptions = allSpeakers
    .map((id) => `<option value="${escapeHtml(id)}">${escapeHtml(speakerLabel(id))} (${escapeHtml(id)})</option>`)
    .join('\n');
  const fileOptions = sections
    .map((s) => `<option value="${escapeHtml(s.relPath)}">${escapeHtml(s.shiftLabel)} · ${escapeHtml(s.relPath)}</option>`)
    .join('\n');

  const estReadMin = Math.max(1, Math.round(totals.totalWords / 145));

  const sectionsHtml = sections
    .map((sec) => {
      const knotsHtml = sec.knots
        .map((knot) => {
          const itemsHtml = knot.items
            .map((item) => {
              const indent = Math.min(item.depth ?? 0, 4) * 16;
              if (item.type === 'branch_open') {
                return `<div class="ink-branch-brace" style="margin-left:${indent}px">{</div>`;
              }
              if (item.type === 'branch_close') {
                return `<div class="ink-branch-brace" style="margin-left:${indent}px">}</div>`;
              }
              if (item.type === 'branch_header') {
                const isElse = item.text.toLowerCase() === 'else';
                return `<div class="ink-branch-header ${isElse ? 'is-else' : ''}" style="margin-left:${indent}px"><span class="branch-kw">${isElse ? 'ELSE' : 'IF'}</span> <code>${escapeHtml(item.text)}</code></div>`;
              }
              if (item.type === 'divert') {
                return `<div class="ink-divert" style="margin-left:${indent}px">→ <span>${escapeHtml(item.target)}</span></div>`;
              }
              if (item.type === 'stage') {
                return `<div class="ink-stage" style="margin-left:${indent}px">${escapeHtml(item.notes.join(' · '))}</div>`;
              }
              if (item.type === 'choice') {
                const isAsk = item.kind === 'ask';
                const kindCls = `kind-${item.kind}`;
                return `
                  <div class="choice-card ${isAsk ? 'choice-ask-hub' : ''}" data-item-type="choice" data-is-ask="${isAsk ? '1' : '0'}" style="margin-left:${indent}px">
                    <div class="choice-badges">
                      <span class="pill ${escapeHtml(kindCls)}">${isAsk ? '◇ ASK' : escapeHtml(item.kind.toUpperCase())}</span>
                      ${item.weight ? `<span class="pill weight-${escapeHtml(item.weight)}">${escapeHtml(item.weight)}</span>` : ''}
                      ${item.condition ? `<code class="cond-chip">{${escapeHtml(item.condition)}}</code>` : ''}
                      ${item.hint ? `<span class="hint-chip">${escapeHtml(item.hint)}</span>` : ''}
                    </div>
                    <div class="choice-text">${escapeHtml(item.text)}</div>
                  </div>`;
              }
              if (item.type === 'line') {
                const color = speakerColor(item.speaker);
                const unvoicedPending = item.isVoicedSpeaker && !item.hasMp3;
                let audioHtml = '';
                if (!item.isVoicedSpeaker) {
                  audioHtml = `<span class="vo-badge vo-internal">unvoiced · internal</span>`;
                } else if (item.hasMp3) {
                  const werBadge =
                    typeof item.sttWer === 'number'
                      ? `<span class="vo-badge ${item.sttWer <= 0.05 ? 'wer-ok' : item.sttWer <= 0.12 ? 'wer-warn' : 'wer-bad'}">WER ${(item.sttWer * 100).toFixed(1)}%</span>`
                      : '';
                  const lufsBadge =
                    typeof item.lufs === 'number'
                      ? `<span class="vo-badge ${item.lufs >= -19.2 && item.lufs <= -14.8 ? 'wer-ok' : 'wer-bad'}">${item.lufs.toFixed(1)} LUFS</span>`
                      : '';
                  const timbreBadge =
                    typeof item.timbreSim === 'number'
                      ? `<span class="vo-badge ${item.timbreSim >= 0.88 ? 'wer-ok' : 'wer-bad'}">SIM ${(item.timbreSim * 100).toFixed(0)}%</span>`
                      : '';
                  const qaFlagHtml = (item.qaBadges ?? [])
                    .map(
                      (b) =>
                        `<span class="vo-badge ${b.severity === 'error' ? 'wer-bad' : 'wer-warn'}" title="${escapeHtml(b.title)}">${escapeHtml(b.label)}</span>`
                    )
                    .join('');
                  audioHtml = `<div class="audio-row"><audio controls preload="none" src="${escapeHtml(item.mp3Src)}"></audio>${werBadge}${lufsBadge}${timbreBadge}${qaFlagHtml}</div>`;
                } else {
                  audioHtml = `<span class="vo-badge vo-pending">unvoiced / pending</span>`;
                }
                return `
                  <div class="line-card ${item.isFlaggedAudio ? 'line-flagged' : ''}" data-item-type="line" data-speaker="${escapeHtml(item.speaker)}" data-unvoiced="${unvoicedPending ? '1' : '0'}" data-flagged="${item.isFlaggedAudio ? '1' : '0'}" style="margin-left:${indent}px; border-left-color:${escapeHtml(color)}">
                    <div class="line-meta">
                      <span class="speaker-name" style="color:${escapeHtml(color)}">${escapeHtml(speakerLabel(item.speaker))}</span>
                      <span class="emotion-pill">${escapeHtml(item.emotion)}</span>
                      ${item.lineId ? `<code class="id-chip">#${escapeHtml(item.lineId)}</code>` : ''}
                    </div>
                    <div class="line-body">${escapeHtml(item.text)}</div>
                    ${audioHtml}
                  </div>`;
              }
              return '';
            })
            .join('\n');

          return `
            <section class="knot-card" data-knot="${escapeHtml(knot.name)}">
              <h3 class="knot-title">=== ${escapeHtml(knot.name)} ===</h3>
              <div class="knot-body">${itemsHtml}</div>
            </section>`;
        })
        .join('\n');

      return `
        <section class="file-section" data-file="${escapeHtml(sec.relPath)}" data-shift="${escapeHtml(sec.shiftLabel)}">
          <div class="file-header">
            <h2>${escapeHtml(sec.shiftLabel)} · <code>${escapeHtml(sec.relPath)}</code></h2>
            <span class="file-stats">${sec.lineCount} lines · ${sec.wordCount} words · ${sec.askCount} ◇ ASK</span>
          </div>
          ${knotsHtml}
        </section>`;
    })
    .join('\n');

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Instance-1419 · Shift Review Pack</title>
  <style>
    :root {
      color-scheme: dark;
      --bg: #080c12;
      --panel: rgba(16, 23, 34, 0.86);
      --panel-2: rgba(20, 30, 44, 0.92);
      --border: rgba(216, 236, 250, 0.14);
      --text: #e8eef4;
      --muted: #8ea3b8;
      --zeiss: #7ab6d6;
      --amber: #e6b37e;
      --mint: #6fd6b6;
      --danger: #e07a6c;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: -apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", Roboto, sans-serif;
      background: radial-gradient(circle at 20% 0%, #111b2a 0%, var(--bg) 58%);
      color: var(--text);
      line-height: 1.5;
    }
    code { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.85em; }
    .topbar {
      position: sticky; top: 0; z-index: 50;
      backdrop-filter: blur(14px);
      background: rgba(8, 12, 18, 0.92);
      border-bottom: 1px solid var(--border);
      padding: 14px 24px;
    }
    .topbar-inner { max-width: 1200px; margin: 0 auto; display: flex; flex-wrap: wrap; gap: 12px; align-items: center; justify-content: space-between; }
    .brand h1 { margin: 0; font-size: 16px; letter-spacing: 0.12em; text-transform: uppercase; color: #d8ecfa; }
    .stats-bar { font-size: 12px; color: var(--muted); display: flex; flex-wrap: wrap; gap: 12px; }
    .filters { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
    select, label.toggle {
      background: var(--panel-2); color: var(--text); border: 1px solid var(--border);
      border-radius: 6px; padding: 6px 10px; font-size: 12px;
    }
    label.toggle { display: inline-flex; align-items: center; gap: 6px; cursor: pointer; user-select: none; }
    main { max-width: 1200px; margin: 0 auto; padding: 24px; }
    .section-heading { font-size: 13px; letter-spacing: 0.12em; text-transform: uppercase; color: var(--zeiss); margin: 8px 0 12px; }
    .shift-panel {
      background: var(--panel); border: 1px solid var(--border); border-radius: 10px;
      margin-bottom: 12px; padding: 12px 16px;
    }
    .shift-summary { cursor: pointer; display: flex; flex-wrap: wrap; gap: 10px; align-items: center; list-style: none; }
    .shift-title { font-weight: 600; font-size: 14px; }
    .shift-mandate { color: #c7d5e4; font-size: 13px; margin: 10px 0 12px; }
    .target-grid-wrap { display: grid; grid-template-columns: repeat(auto-fit, minmax(340px, 1fr)); gap: 12px; }
    .target-card {
      background: rgba(9, 14, 21, 0.8); border: 1px solid var(--border); border-top: 2px solid var(--accent);
      border-radius: 8px; padding: 12px; font-size: 12px;
    }
    .target-head { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 6px; }
    .target-title { font-size: 14px; font-weight: 600; color: #f2f6fa; }
    .target-sub { color: var(--muted); margin-bottom: 8px; }
    .target-grid { display: grid; gap: 8px; }
    .target-block { background: rgba(255,255,255,0.03); border-radius: 6px; padding: 8px; }
    .block-label { font-size: 10px; text-transform: uppercase; letter-spacing: 0.08em; color: var(--zeiss); margin-bottom: 4px; }
    .file-section { margin-top: 28px; }
    .file-header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline; border-bottom: 1px solid var(--border); padding-bottom: 8px; margin-bottom: 16px; }
    .file-header h2 { margin: 0; font-size: 16px; color: #d8ecfa; }
    .file-stats { font-size: 12px; color: var(--muted); }
    .knot-card { background: var(--panel); border: 1px solid var(--border); border-radius: 10px; padding: 14px 16px; margin-bottom: 16px; }
    .knot-title { margin: 0 0 12px; font-size: 13px; font-family: ui-monospace, monospace; color: var(--amber); letter-spacing: 0.04em; }
    .knot-body { display: flex; flex-direction: column; gap: 8px; }
    .line-card {
      background: rgba(11, 17, 25, 0.85); border: 1px solid rgba(255,255,255,0.06);
      border-left: 3px solid var(--zeiss); border-radius: 6px; padding: 10px 12px;
    }
    .line-flagged { border-color: rgba(224,122,108,0.45); background: rgba(34, 18, 22, 0.55); }
    .anchor-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 10px; margin-top: 12px; }
    .anchor-card { background: rgba(9, 14, 21, 0.85); border: 1px solid var(--border); border-top: 2px solid var(--zeiss); border-radius: 8px; padding: 10px; }
    .anchor-title { font-size: 12px; font-weight: 700; margin-bottom: 2px; }
    .anchor-sub { margin-top: 6px; display: flex; flex-direction: column; gap: 4px; }
    .line-meta { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-bottom: 4px; }
    .speaker-name { font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; }
    .emotion-pill, .id-chip, .cond-chip, .hint-chip {
      font-size: 11px; padding: 1px 6px; border-radius: 4px; background: rgba(255,255,255,0.06); color: var(--muted);
    }
    .cond-chip { color: #b996e8; background: rgba(185,150,232,0.12); }
    .hint-chip { color: #e6b37e; background: rgba(230,179,126,0.12); }
    .line-body { font-size: 14px; color: #eef3f8; }
    .audio-row { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-top: 8px; }
    audio { height: 28px; max-width: 280px; }
    .vo-badge { display: inline-block; margin-top: 6px; font-size: 11px; padding: 2px 8px; border-radius: 999px; }
    .audio-row .vo-badge { margin-top: 0; }
    .vo-internal { background: rgba(142,163,184,0.12); color: var(--muted); }
    .vo-pending { background: rgba(224,122,108,0.16); color: #f2a498; border: 1px solid rgba(224,122,108,0.35); }
    .wer-ok { background: rgba(111,214,182,0.14); color: var(--mint); }
    .wer-warn { background: rgba(230,179,126,0.16); color: var(--amber); }
    .wer-bad { background: rgba(224,122,108,0.18); color: var(--danger); }
    .choice-card {
      background: rgba(19, 29, 43, 0.9); border: 1px solid var(--border); border-radius: 6px; padding: 9px 12px;
    }
    .choice-ask-hub {
      border-color: rgba(122, 182, 214, 0.5);
      border-left: 3px solid var(--zeiss);
      background: rgba(20, 39, 58, 0.85);
    }
    .choice-badges { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; margin-bottom: 4px; }
    .choice-text { font-size: 13px; color: #dce8f4; }
    .pill { font-size: 10px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; padding: 2px 7px; border-radius: 4px; }
    .status-impl { background: rgba(111,214,182,0.16); color: var(--mint); }
    .status-plan { background: rgba(142,163,184,0.14); color: var(--muted); }
    .pill-req { background: rgba(230,179,126,0.18); color: var(--amber); }
    .pill-opt { background: rgba(122,182,214,0.16); color: var(--zeiss); }
    .pill-meta { background: rgba(255,255,255,0.06); color: var(--muted); }
    .kind-ask { background: rgba(122,182,214,0.24); color: #aee0fc; }
    .kind-reply { background: rgba(185,150,232,0.2); color: #d4bff5; }
    .kind-action { background: rgba(111,214,182,0.2); color: #9be8cf; }
    .kind-prune { background: rgba(224,122,108,0.25); color: #ffb3a7; }
    .weight-explore { background: rgba(122,182,214,0.1); color: var(--zeiss); }
    .weight-consequential { background: rgba(230,179,126,0.14); color: var(--amber); }
    .weight-permanent { background: rgba(224,122,108,0.18); color: var(--danger); }
    .ink-branch-header { font-size: 12px; color: #c7b1ec; padding: 3px 8px; background: rgba(185,150,232,0.08); border-left: 2px solid #b996e8; border-radius: 4px; }
    .ink-branch-header.is-else { color: var(--muted); border-left-color: var(--muted); background: rgba(255,255,255,0.03); }
    .branch-kw { font-weight: 700; font-size: 10px; letter-spacing: 0.08em; margin-right: 6px; }
    .ink-branch-brace { font-family: ui-monospace, monospace; font-size: 12px; color: var(--muted); }
    .ink-divert { font-size: 12px; color: var(--mint); font-family: ui-monospace, monospace; }
    .ink-stage { font-size: 11px; color: var(--muted); font-style: italic; }
    .muted { color: var(--muted); }
    .hidden { display: none !important; }
  </style>
</head>
<body>
  <header class="topbar">
    <div class="topbar-inner">
      <div class="brand">
        <h1>Instance-1419 · Shift Review Pack</h1>
        <div class="stats-bar">
          <span>Files: <strong>${sections.length}</strong></span>
          <span>Spoken Lines: <strong>${totals.totalLines}</strong></span>
          <span>Spoken Words: <strong>${totals.totalWords.toLocaleString()}</strong></span>
          <span>Est. Read Time (@145 wpm): <strong>${estReadMin} min</strong></span>
          <span>◇ ASK Hubs: <strong>${totals.totalAsk}</strong></span>
          <span>Voiced MP3s: <strong>${totals.totalVoiced - totals.totalMissingMp3}/${totals.totalVoiced}</strong></span>
          <span id="visible-count"></span>
        </div>
      </div>
      <div class="filters">
        <select id="filter-file">
          <option value="">All Files / Shifts</option>
          ${fileOptions}
        </select>
        <select id="filter-speaker">
          <option value="">All Speakers</option>
          ${speakerOptions}
        </select>
        <label class="toggle"><input type="checkbox" id="filter-ask" /> ◇ ASK only</label>
        <label class="toggle"><input type="checkbox" id="filter-unvoiced" /> Unvoiced / Pending only</label>
        <label class="toggle"><input type="checkbox" id="filter-flagged" /> Flagged Audio only</label>
      </div>
    </div>
  </header>
  <main>
    <div class="section-heading">Shifts &amp; Target Cohesion Cards (shifts.json + anomalies.json)</div>
    ${renderShiftTargetCardsHtml()}
    <div class="section-heading" style="margin-top:22px">Cast Voice Anchors (Single-Anchor Identity Lock)</div>
    ${renderVoiceAnchorsHtml()}
    <div class="section-heading" style="margin-top:28px">Compiled Dialogue &amp; Branch Script</div>
    ${sectionsHtml}
  </main>
  <script>
    (function () {
      const fileSel = document.getElementById('filter-file');
      const spkSel = document.getElementById('filter-speaker');
      const askCb = document.getElementById('filter-ask');
      const unvCb = document.getElementById('filter-unvoiced');
      const flagCb = document.getElementById('filter-flagged');
      const visEl = document.getElementById('visible-count');

      function applyFilters() {
        const fileVal = fileSel.value;
        const spkVal = spkSel.value;
        const askOnly = askCb.checked;
        const unvOnly = unvCb.checked;
        const flagOnly = flagCb.checked;
        let visibleItems = 0;

        const hasItemFilter = askOnly || unvOnly || flagOnly || Boolean(spkVal);
        document.querySelectorAll('.file-section').forEach((sec) => {
          const fileMatch = !fileVal || sec.dataset.file === fileVal;
          if (!fileMatch) {
            sec.classList.add('hidden');
            return;
          }
          let secHasMatch = false;
          sec.querySelectorAll('.knot-card').forEach((knot) => {
            let knotHasMatch = false;
            knot.querySelectorAll('.ink-branch-header, .ink-branch-brace, .ink-divert, .ink-stage').forEach((el) => {
              el.classList.toggle('hidden', hasItemFilter);
            });
            knot.querySelectorAll('[data-item-type]').forEach((item) => {
              const type = item.dataset.itemType;
              let show = true;
              if (askOnly && !(type === 'choice' && item.dataset.isAsk === '1')) show = false;
              if (unvOnly && !(type === 'line' && item.dataset.unvoiced === '1')) show = false;
              if (flagOnly && !(type === 'line' && item.dataset.flagged === '1')) show = false;
              if (spkVal && !(type === 'line' && item.dataset.speaker === spkVal)) show = false;
              item.classList.toggle('hidden', !show);
              if (show) {
                knotHasMatch = true;
                secHasMatch = true;
                visibleItems++;
              }
            });
            knot.classList.toggle('hidden', !knotHasMatch && hasItemFilter);
          });
          sec.classList.toggle('hidden', !secHasMatch && hasItemFilter);
        });
        visEl.textContent = (fileVal || spkVal || askOnly || unvOnly || flagOnly)
          ? 'Showing ' + visibleItems + ' matching item(s)'
          : '';
      }

      [fileSel, spkSel, askCb, unvCb, flagCb].forEach((el) => el.addEventListener('change', applyFilters));
    })();
  </script>
</body>
</html>`;
}

const files = orderInkFiles();
const sections = files.map((f) => parseDialogueFile(f.rel, f.abs));
const totalWords = sections.reduce((acc, s) => acc + s.wordCount, 0);
const totalLines = sections.reduce((acc, s) => acc + s.lineCount, 0);
const totalAsk = sections.reduce((acc, s) => acc + s.askCount, 0);
const totalVoiced = sections.reduce((acc, s) => acc + s.voicedCount, 0);
const totalMissingMp3 = sections.reduce((acc, s) => acc + s.missingMp3Count, 0);

const out = [
  '# INSTANCE-1419 — COMPLETE PLAYSCRIPT EXPORT',
  '',
  `Generated: ${new Date().toISOString()}`,
  `Files: ${sections.length} · Spoken Lines: ${totalLines} · Spoken Words: ${totalWords}`,
  '',
  '## Table of Contents',
  ...sections.map((s) => `- \`${s.relPath}\` — ${s.lineCount} lines, ${s.wordCount} words`),
  '',
  '---',
  '',
  ...sections.map((s) => s.lines),
  '',
].join('\n');

fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
fs.writeFileSync(OUT_PATH, out, 'utf8');

const htmlOut = renderHtmlReview(sections, {
  totalWords,
  totalLines,
  totalAsk,
  totalVoiced,
  totalMissingMp3,
});
fs.writeFileSync(HTML_OUT_PATH, htmlOut, 'utf8');

console.log(
  `[export-playscript] Wrote ${path.relative(ROOT, OUT_PATH)} & ${path.relative(ROOT, HTML_OUT_PATH)} (${totalLines} lines, ${totalWords} words, ${totalAsk} ◇ ASK across ${sections.length} file(s)).`
);
