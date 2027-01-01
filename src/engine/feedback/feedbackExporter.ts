import type { FeedbackNoteRecord } from './types';
import { buildZipBlob, type ZipInputFile } from './zipBuilder';

export interface FeedbackExportMeta {
  sessionId: string;
  appVersion: string;
  telemetrySummary?: Record<string, unknown>;
}

export interface FeedbackScreenshotAsset {
  filename: string;
  relativePath: string;
  blob: Blob;
}

export interface FeedbackArtifacts {
  sessionId: string;
  markdown: string;
  jsonText: string;
  screenshots: FeedbackScreenshotAsset[];
}

function slugifySummary(raw: string): string {
  const slug = raw
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40);
  return slug || 'note';
}

function extFromMime(mime: string | null): string {
  if (!mime) return 'png';
  if (mime.includes('webp')) return 'webp';
  if (mime.includes('jpeg') || mime.includes('jpg')) return 'jpg';
  return 'png';
}

function formatCategories(cats: string[]): string {
  if (!cats.length) return 'GENERAL';
  return cats.map((c) => c.toUpperCase()).join(', ');
}

function snippet(raw: string, maxLen = 90): string {
  const clean = raw.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  return `${clean.slice(0, maxLen - 1)}…`;
}

export async function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Failed to encode blob as data URL'));
      }
    };
    reader.onerror = () => reject(reader.error ?? new Error('FileReader error'));
    reader.readAsDataURL(blob);
  });
}

export async function buildFeedbackArtifacts(
  notes: FeedbackNoteRecord[],
  meta: FeedbackExportMeta
): Promise<FeedbackArtifacts> {
  const exportedAtIso = new Date().toISOString();
  const ordered = [...notes].sort((a, b) => a.createdAtIso.localeCompare(b.createdAtIso));

  const screenshots: FeedbackScreenshotAsset[] = [];
  const screenshotRelByNoteId = new Map<string, string | null>();

  ordered.forEach((note, idx) => {
    if (note.screenshotBlob && note.screenshotBlob.size > 0) {
      const num = String(idx + 1).padStart(2, '0');
      const slug = slugifySummary(note.context.screenSummary);
      const ext = extFromMime(note.screenshotMime || note.screenshotBlob.type);
      const filename = `${num}-${slug}.${ext}`;
      const relativePath = `screenshots/${filename}`;
      screenshots.push({ filename, relativePath, blob: note.screenshotBlob });
      screenshotRelByNoteId.set(note.id, relativePath);
    } else {
      screenshotRelByNoteId.set(note.id, null);
    }
  });

  const categoryCounts: Record<string, number> = {};
  for (const n of ordered) {
    const cats = n.categories.length > 0 ? n.categories : ['other'];
    for (const c of cats) {
      categoryCounts[c] = (categoryCounts[c] ?? 0) + 1;
    }
  }
  const breakdownStr =
    Object.entries(categoryCounts)
      .map(([k, v]) => `${k}: ${v}`)
      .join(', ') || 'none';

  const mdLines: string[] = [
    `# Instance-1419 Playtest Feedback Session (\`${meta.sessionId}\`)`,
    '',
    `- **Exported:** ${exportedAtIso}`,
    `- **Notes:** ${ordered.length}`,
    `- **Categories:** ${breakdownStr}`,
    `- **App Version:** ${meta.appVersion}`,
    '',
    '## Quick Triage Checklist',
    '',
  ];

  ordered.forEach((n, idx) => {
    const num = idx + 1;
    const dr = n.directorReview;
    const catLabel = dr ? `${dr.kind.toUpperCase()}` : formatCategories(n.categories);
    const knotLabel = n.context.dialogue?.knot ? ` · \`${n.context.dialogue.knot}\`` : '';
    const titleLabel = dr ? `${dr.sceneLabel} — ${dr.vaultItemLabel ?? dr.lookLabel}` : `${n.context.screenSummary}${knotLabel}`;
    mdLines.push(`- [ ] **#${num}** [${catLabel}] ${titleLabel} — "${snippet(n.comment)}"`);
  });

  mdLines.push('', '---', '');

  ordered.forEach((n, idx) => {
    const num = idx + 1;
    const ctx = n.context;
    const gs = ctx.gameState;
    const shotRel = screenshotRelByNoteId.get(n.id) ?? null;
    const catLabel = formatCategories(n.categories);

    mdLines.push(`## #${num} — [${catLabel}] ${ctx.screenSummary}`);
    mdLines.push('');
    mdLines.push(`> ${n.comment.replace(/\n/g, '\n> ')}`);
    mdLines.push('');
    mdLines.push(`- **Captured:** ${n.createdAtIso}`);

    if (n.directorReview) {
      const dr = n.directorReview;
      mdLines.push(`- **Review Type:** \`${dr.kind}\``);
      mdLines.push(`- **Scene:** \`${dr.sceneId}\` (${dr.sceneLabel})`);
      mdLines.push(`- **Look:** ${dr.lookLabel}${dr.proposalId ? ` (\`${dr.proposalId}\`)` : ''}`);
      for (const diff of dr.settingsDiff) {
        mdLines.push(`- **${diff.label}:** ${diff.value}${diff.code ? ` (\`${diff.code}\`)` : ''}`);
      }
      if (dr.pruneAlternatives) {
        mdLines.push(`- **Prune Alternatives:** yes`);
      }
      if (dr.vaultItemId) {
        mdLines.push(`- **Vault Item:** \`${dr.vaultItemId}\` (${dr.vaultItemLabel ?? dr.vaultItemId})`);
      }
      if (dr.sourceSceneId) {
        mdLines.push(`- **Unassign From:** \`${dr.sourceSceneId}\``);
      }
      if (dr.targetSceneId) {
        mdLines.push(`- **Assign To:** \`${dr.targetSceneId}\``);
      }
    }

    if (shotRel) {
      mdLines.push(`- **Screenshot:** \`${shotRel}\` (${n.screenshotWidth}×${n.screenshotHeight})`);
      if (n.pin) {
        mdLines.push(`- **Pinned Spot:** \`x=${n.pin.xPct}%, y=${n.pin.yPct}%\``);
      }
      mdLines.push('');
      mdLines.push(`![Note #${num}](${shotRel})`);
      mdLines.push('');
    }

    const anchors: string[] = [
      `mode=${String(gs.mode ?? 'unknown')}`,
      `shift=${String(gs.shift ?? '?')}`,
      `introStage=${String(gs.introStage ?? '?')}`,
      `H=${String(gs.humanity ?? '?')}/${String(gs.maxHumanity ?? '?')}%`,
      `chaos=${String(gs.chaosDrift ?? '?')}%`,
      `wave=${String(gs.wavelengthNm ?? '?')}nm`,
      `persona=${String(gs.activeDreamPersonaId ?? '')}`,
    ];
    if (ctx.dialogue?.knot) {
      anchors.push(`knot=${ctx.dialogue.knot}`);
    }
    if (ctx.dialogue?.tableau) {
      anchors.push(`tableau=${ctx.dialogue.tableau}`);
    }
    const lastEntryWithId = [...(ctx.dialogue?.recentEntries ?? [])].reverse().find((e) => e.lineId);
    if (lastEntryWithId?.lineId) {
      anchors.push(`lastLineId=${lastEntryWithId.lineId}`);
    }
    if (ctx.dialogue?.activeVoiceLineId) {
      anchors.push(`activeVoiceLineId=${ctx.dialogue.activeVoiceLineId}`);
    }
    if (ctx.optics?.focusedTargetId) {
      anchors.push(`focusedTarget=${ctx.optics.focusedTargetId}`);
    }
    if (ctx.minigame) {
      anchors.push(`minigame=${ctx.minigame.id}(${ctx.minigame.instrumentCode}:${ctx.minigame.stageLabel})`);
    }
    anchors.push(`viewport=${ctx.viewport.width}x${ctx.viewport.height}@${ctx.viewport.dpr}x`);

    mdLines.push(`- **Code Anchors:** ${anchors.map((a) => `\`${a}\``).join(' · ')}`);

    if (ctx.optics) {
      mdLines.push(
        `- **Optics:** RA ${ctx.optics.raDeg.toFixed(1)}° · Dec ${ctx.optics.decDeg.toFixed(1)}° · FOV ${ctx.optics.fovDeg.toFixed(1)}° (${ctx.optics.zoomStage}) · Align ${(ctx.optics.alignmentScore * 100).toFixed(0)}% · WaveMatch ${(ctx.optics.wavelengthMatch * 100).toFixed(0)}% · Lock ${(ctx.optics.lockProgress * 100).toFixed(0)}%`
      );
    }

    if (ctx.dialogue) {
      mdLines.push('');
      mdLines.push(`**Visible Dialogue (${ctx.dialogue.channel} · knot \`${ctx.dialogue.knot}\`)**`);
      if (ctx.dialogue.recentEntries.length > 0) {
        mdLines.push('```text');
        for (const entry of ctx.dialogue.recentEntries) {
          const idTag = entry.lineId ? ` #id:${entry.lineId}` : '';
          const rolePrefix = entry.isPlayerChoice ? 'PLAYER' : entry.speaker;
          mdLines.push(`[${rolePrefix}${idTag}] ${entry.text}`);
        }
        mdLines.push('```');
      }
      if (ctx.dialogue.currentChoices.length > 0) {
        mdLines.push('**Available Choices:**');
        for (const c of ctx.dialogue.currentChoices) {
          const tag = c.kind ? ` (${c.kind})` : '';
          mdLines.push(`- [${c.index}]${tag} ${c.text}`);
        }
      }
    }

    if (ctx.recentConsole.length > 0) {
      mdLines.push('');
      mdLines.push('**Recent Console Warnings / Errors:**');
      for (const err of ctx.recentConsole) {
        mdLines.push(`- \`[${err.level}]\` ${err.message}`);
      }
    }

    mdLines.push('');
    mdLines.push('---', '');
  });

  mdLines.push(
    '> Full serialized `StateStore` snapshots, audio/perf telemetry, and `TelemetryLogger` event streams are stored in sibling `feedback.json`.'
  );

  const jsonPayload = {
    schemaVersion: 1,
    sessionId: meta.sessionId,
    exportedAtIso,
    appVersion: meta.appVersion,
    noteCount: ordered.length,
    telemetrySummary: meta.telemetrySummary ?? null,
    notes: ordered.map((n) => ({
      id: n.id,
      sessionId: n.sessionId,
      createdAtIso: n.createdAtIso,
      updatedAtIso: n.updatedAtIso,
      comment: n.comment,
      categories: n.categories,
      pin: n.pin,
      screenshotFile: screenshotRelByNoteId.get(n.id) ?? null,
      screenshotWidth: n.screenshotWidth,
      screenshotHeight: n.screenshotHeight,
      context: n.context,
      directorReview: n.directorReview ?? null,
    })),
  };

  return {
    sessionId: meta.sessionId,
    markdown: `${mdLines.join('\n')}\n`,
    jsonText: `${JSON.stringify(jsonPayload, null, 2)}\n`,
    screenshots,
  };
}

export async function buildFeedbackZip(
  notes: FeedbackNoteRecord[],
  meta: FeedbackExportMeta
): Promise<{ filename: string; blob: Blob }> {
  const artifacts = await buildFeedbackArtifacts(notes, meta);
  const files: ZipInputFile[] = [
    { path: 'FEEDBACK.md', data: artifacts.markdown },
    { path: 'feedback.json', data: artifacts.jsonText },
  ];

  for (const shot of artifacts.screenshots) {
    const buf = new Uint8Array(await shot.blob.arrayBuffer());
    files.push({ path: shot.relativePath, data: buf });
  }

  return {
    filename: `instance-1419-feedback-${artifacts.sessionId}.zip`,
    blob: buildZipBlob(files),
  };
}

export function buildAgentHandoffPrompt(relativeMarkdownPath: string, noteCount: number): string {
  return `Review my playtest feedback (${noteCount} note${noteCount === 1 ? '' : 's'}) in ${relativeMarkdownPath} and the sibling feedback.json + screenshots/ folder, identify root causes in code/dialogue/shaders, and propose or implement fixes.`;
}
