import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ConsoleRingBuffer } from '../../src/engine/feedback/consoleCapture';
import {
  buildAgentHandoffPrompt,
  buildFeedbackArtifacts,
} from '../../src/engine/feedback/feedbackExporter';
import { FeedbackStore } from '../../src/engine/feedback/FeedbackStore';
import type { FeedbackNoteRecord } from '../../src/engine/feedback/types';
import { buildZipBlob, crc32 } from '../../src/engine/feedback/zipBuilder';
import { SettingsStore } from '../../src/engine/SettingsStore';
import { FeedbackOverlay } from '../../src/ui/views/FeedbackOverlay';

function makeSampleNote(overrides?: Partial<FeedbackNoteRecord>): FeedbackNoteRecord {
  const shotBytes = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  return {
    id: 'note-1',
    sessionId: '2026-12-03_22-00-00',
    createdAtIso: '2026-12-03T22:01:00.000Z',
    updatedAtIso: '2026-12-03T22:01:00.000Z',
    comment: 'This assistant line feels too abrupt.',
    categories: ['prose', 'pacing'],
    pin: { xPct: 42.5, yPct: 68.0 },
    screenshotBlob: new Blob([shotBytes], { type: 'image/png' }),
    screenshotMime: 'image/png',
    screenshotWidth: 1280,
    screenshotHeight: 720,
    context: {
      capturedAtIso: '2026-12-03T22:01:00.000Z',
      url: 'http://localhost:5173/?feedback=1',
      viewport: { width: 1280, height: 720, dpr: 1 },
      screenSummary: 'Shift 1 · Prologue (assistant)',
      gameState: {
        mode: 'boot',
        shift: 1,
        introStage: 'prologue',
        humanity: 70,
        maxHumanity: 90,
        chaosDrift: 14,
        wavelengthNm: 560,
        activeDreamPersonaId: 'phantom_spouse',
      },
      activeSurfaces: {
        settingsOpen: false,
        codexOpen: false,
        signalComposerOpen: false,
        commsOpen: false,
        overseerOpen: false,
        futureOpen: false,
        minigameActive: false,
      },
      dialogue: {
        channel: 'prologue',
        knot: 'intro_prologue_assistant',
        tableau: 'lean',
        activeVoiceLineId: 'pro_line_02',
        activeVoiceSpeaker: 'phantom_upload_witness',
        visibleEntryCount: 2,
        recentEntries: [
          {
            lineId: 'pro_line_02',
            speaker: 'phantom_upload_witness',
            emotion: 'gentle',
            text: 'Take a breath before we check your bearings.',
          },
        ],
        currentChoices: [
          { index: 0, kind: 'ask', weight: 'explore', text: 'Where is everyone else?' },
          { index: 1, kind: 'reply', weight: 'consequential', text: 'Let us begin.' },
        ],
      },
      optics: null,
      minigame: null,
      audio: {
        activeMusicCueLabel: 'Observatory Bed',
        muted: false,
        voiceEnabled: true,
        dialoguePacing: 'contemplative',
      },
      perf: {
        mode: 'boot',
        active: true,
        calls: 2,
        triangles: 2,
        geometries: 1,
        textures: 2,
        dpr: 1,
      },
      recentConsole: [
        {
          tsIso: '2026-12-03T22:00:59.000Z',
          level: 'error',
          message: 'Sample shader warning',
        },
      ],
      recentTelemetryEvents: [],
    },
    ...overrides,
  };
}

describe('zipBuilder (PKZIP STORE)', () => {
  it('computes standard IEEE CRC-32 and builds valid PKZIP archives with UTF-8 text and binary files', async () => {
    const checkVal = crc32(new TextEncoder().encode('123456789'));
    expect(checkVal).toBe(0xcbf43926);

    const pngHeader = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    const zipBlob = buildZipBlob([
      { path: 'FEEDBACK.md', data: 'Hello — Instance 1419!' },
      { path: 'screenshots/01-test.png', data: pngHeader },
    ]);

    const bytes = new Uint8Array(await zipBlob.arrayBuffer());
    const view = new DataView(bytes.buffer);

    // First local header signature: PK\x03\x04
    expect(view.getUint32(0, true)).toBe(0x04034b50);
    // EOCD signature at tail: PK\x05\x06
    const eocdOffset = bytes.length - 22;
    expect(view.getUint32(eocdOffset, true)).toBe(0x06054b50);
    expect(view.getUint16(eocdOffset + 8, true)).toBe(2); // total entries
    expect(view.getUint16(eocdOffset + 10, true)).toBe(2);

    // Verify first central directory header signature
    const cdOffset = view.getUint32(eocdOffset + 16, true);
    expect(view.getUint32(cdOffset, true)).toBe(0x02014b50);

    // Verify uncompressed payload bytes appear verbatim inside local entries
    const textBytes = new TextEncoder().encode('Hello — Instance 1419!');
    const firstNameLen = view.getUint16(26, true);
    const firstPayload = bytes.slice(30 + firstNameLen, 30 + firstNameLen + textBytes.length);
    expect(Array.from(firstPayload)).toEqual(Array.from(textBytes));

    const secondStart = 30 + firstNameLen + textBytes.length;
    expect(view.getUint32(secondStart, true)).toBe(0x04034b50);
    const secondNameLen = view.getUint16(secondStart + 26, true);
    const secondPayload = bytes.slice(
      secondStart + 30 + secondNameLen,
      secondStart + 30 + secondNameLen + pngHeader.length
    );
    expect(Array.from(secondPayload)).toEqual(Array.from(pngHeader));
  });
});

describe('FeedbackStore (localStorage fallback in jsdom)', () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
  });

  it('saves, lists chronologically, updates, deletes, and clears notes with session rotation', async () => {
    const store = new FeedbackStore();
    const initialSession = store.getSessionId();
    expect(initialSession).toMatch(/^\d{4}-\d{2}-\d{2}_\d{2}-\d{2}-\d{2}$/);

    await store.saveNote(
      makeSampleNote({
        id: 'n2',
        createdAtIso: '2026-12-03T22:02:00.000Z',
        comment: 'Second note',
        screenshotBlob: null,
      })
    );
    await store.saveNote(
      makeSampleNote({
        id: 'n1',
        createdAtIso: '2026-12-03T22:01:00.000Z',
        comment: 'First note',
        screenshotBlob: null,
      })
    );

    const listed = await store.listNotes();
    expect(listed.map((n) => n.id)).toEqual(['n1', 'n2']);
    expect(await store.getCount()).toBe(2);

    const updated = await store.updateNote('n1', { comment: 'First note edited' });
    expect(updated?.comment).toBe('First note edited');

    await store.deleteNote('n2');
    const afterDelete = await store.listNotes();
    expect(afterDelete.map((n) => n.id)).toEqual(['n1']);
    expect(afterDelete[0].comment).toBe('First note edited');

    await store.clearAll();
    expect(await store.getCount()).toBe(0);
    expect(await store.listNotes()).toEqual([]);
  });
});

describe('feedbackExporter', () => {
  it('builds agent-ready FEEDBACK.md, lean feedback.json without blobs, and screenshot list', async () => {
    const note = makeSampleNote();
    const artifacts = await buildFeedbackArtifacts([note], {
      sessionId: '2026-12-03_22-00-00',
      appVersion: '0.4.0',
      telemetrySummary: { schemaVersion: 2, eventCount: 3 },
    });

    expect(artifacts.screenshots).toHaveLength(1);
    expect(artifacts.screenshots[0].relativePath).toMatch(/^screenshots\/01-shift-1-prologue-assistant\.png$/);

    expect(artifacts.markdown).toContain('Instance-1419 Playtest Feedback Session');
    expect(artifacts.markdown).toContain('> This assistant line feels too abrupt.');
    expect(artifacts.markdown).toContain('knot=intro_prologue_assistant');
    expect(artifacts.markdown).toContain('lastLineId=pro_line_02');
    expect(artifacts.markdown).toContain('Pinned Spot:** `x=42.5%, y=68%`');
    expect(artifacts.markdown).toContain('[0] (ask) Where is everyone else?');
    expect(artifacts.markdown).toContain('Sample shader warning');

    const parsedJson = JSON.parse(artifacts.jsonText);
    expect(parsedJson.noteCount).toBe(1);
    expect(parsedJson.notes[0].screenshotFile).toBe(artifacts.screenshots[0].relativePath);
    expect('screenshotBlob' in parsedJson.notes[0]).toBe(false);

    const prompt = buildAgentHandoffPrompt('.feedback-sessions/test/FEEDBACK.md', 1);
    expect(prompt).toContain('.feedback-sessions/test/FEEDBACK.md');
  });
});

describe('ConsoleRingBuffer', () => {
  let ring: ConsoleRingBuffer | null = null;

  afterEach(() => {
    ring?.dispose();
    ring = null;
  });

  it('captures console.warn and console.error while forwarding and capping entries', () => {
    const origError = console.error;
    const origWarn = console.warn;
    const spyErr = vi.fn();
    const spyWarn = vi.fn();
    console.error = spyErr;
    console.warn = spyWarn;

    try {
      ring = new ConsoleRingBuffer();
      ring.install();
      for (let i = 0; i < 35; i++) {
        console.warn(`warn-${i}`);
      }
      console.error(new Error('boom-err'));

      expect(spyWarn).toHaveBeenCalledTimes(35);
      expect(spyErr).toHaveBeenCalledTimes(1);

      const recent = ring.getRecent(30);
      expect(recent).toHaveLength(30);
      expect(recent[0].message).toBe('warn-6');
      expect(recent[recent.length - 1].level).toBe('error');
      expect(recent[recent.length - 1].message).toContain('Error: boom-err');
    } finally {
      ring?.dispose();
      ring = null;
      console.error = origError;
      console.warn = origWarn;
    }
  });
});

describe('SettingsStore feedbackMode preference', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('defaults feedbackMode to false and persists changes across instances', () => {
    const s1 = new SettingsStore();
    expect(s1.getSettings().feedbackMode).toBe(false);

    s1.patch({ feedbackMode: true });
    const s2 = new SettingsStore();
    expect(s2.getSettings().feedbackMode).toBe(true);
  });
});

describe('FeedbackOverlay audio suppression lifecycle (#4a)', () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
    document.body.innerHTML = '';
  });

  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('calls getContext before onBeforeOpen, silences before screenshot resolves, and restores on close', async () => {
    const order: string[] = [];
    let resolveShot!: (val: null) => void;
    const shotPromise = new Promise<null>((resolve) => {
      resolveShot = resolve;
    });

    const settingsStore = new SettingsStore();
    const overlay = new FeedbackOverlay({
      settingsStore,
      getContext: () => {
        order.push('getContext');
        return makeSampleNote().context;
      },
      onBeforeOpen: () => {
        order.push('onBeforeOpen');
      },
      captureScreenshot: () => {
        order.push('captureScreenshot:start');
        return shotPromise;
      },
      getTelemetrySummary: () => ({}),
      onOpenChange: (open) => {
        order.push(`onOpenChange:${open}`);
      },
    });

    const opening = overlay.openCapture('capture');
    // Immediately (before screenshot resolves): getContext captured active VO, then onBeforeOpen silenced it
    expect(order).toEqual(['getContext', 'onBeforeOpen', 'captureScreenshot:start']);

    resolveShot(null);
    await opening;
    expect(overlay.isOpen()).toBe(true);
    expect(order).toEqual([
      'getContext',
      'onBeforeOpen',
      'captureScreenshot:start',
      'onOpenChange:true',
    ]);

    document.querySelector<HTMLButtonElement>('#fb-close-btn')!.click();
    expect(overlay.isOpen()).toBe(false);
    expect(order).toEqual([
      'getContext',
      'onBeforeOpen',
      'captureScreenshot:start',
      'onOpenChange:true',
      'onOpenChange:false',
    ]);
  });

  it('restores audio via onOpenChange(false) if screenshot capture throws before opening', async () => {
    const onBeforeOpen = vi.fn();
    const onOpenChange = vi.fn();
    const overlay = new FeedbackOverlay({
      settingsStore: new SettingsStore(),
      getContext: () => makeSampleNote().context,
      onBeforeOpen,
      captureScreenshot: () => Promise.reject(new Error('capture failed')),
      getTelemetrySummary: () => ({}),
      onOpenChange,
    });

    await expect(overlay.openCapture('capture')).rejects.toThrow('capture failed');
    expect(onBeforeOpen).toHaveBeenCalledTimes(1);
    expect(onOpenChange).toHaveBeenLastCalledWith(false);
    expect(overlay.isOpen()).toBe(false);
  });

  it('round-trips directorReview metadata and notifies subscribers on FeedbackStore mutations', async () => {
    localStorage.clear();
    sessionStorage.clear();
    const store = new FeedbackStore();
    const events = vi.fn();
    const unsub = store.subscribe(events);

    await store.saveNote(
      makeSampleNote({
        id: 'dir-1',
        comment: 'Align probes to sphere dots.',
        directorReview: {
          kind: 'decision',
          sceneId: 'overseer_shell',
          areaId: 'overseer',
          areaTitle: '2 · Overseer Briefing',
          sceneLabel: '03 · Survey Baseline',
          sectionKey: 'overseer_briefing_anim_shell',
          lookLabel: 'Proposal A · Slow-Spinning Constellation Reveal',
          proposalId: 'original',
          settingsDiff: [{ label: 'Motion speed', value: '1.2×', code: 'cosmicSpeed' }],
          warmthPct: 90,
          pruneAlternatives: true,
        },
      }),
    );
    await store.saveNote(
      makeSampleNote({
        id: 'vp-1',
        comment: 'Cool shader but save for another instrument.',
        screenshotBlob: null,
        directorReview: {
          kind: 'vault_park',
          sceneId: 'mg_wave_shaper',
          areaId: 'minigames',
          areaTitle: '7 · Minigames (21)',
          sceneLabel: 'WAV-01 · Carina Wave Tuner',
          sectionKey: 'minigame_wave_shaper',
          lookLabel: 'B · Concept',
          settingsDiff: [],
          vaultItemId: 'mg_concept:wave_shaper:b',
          vaultItemLabel: 'WAV-01 B · 3D Concept',
          sourceSceneId: 'mg_wave_shaper',
        },
      }),
    );

    expect(events).toHaveBeenCalledTimes(2);
    const list = await store.listNotes();
    expect(list).toHaveLength(2);
    expect(list[0].directorReview?.kind).toBe('decision');
    expect(list[1].directorReview?.kind).toBe('vault_park');

    const artifacts = await buildFeedbackArtifacts(list, {
      sessionId: store.getSessionId(),
      appVersion: '0.4.0',
    });
    expect(artifacts.markdown).toContain('[DECISION]');
    expect(artifacts.markdown).toContain('[VAULT_PARK]');
    expect(artifacts.markdown).toContain('Prune Alternatives:** yes');
    expect(artifacts.markdown).toContain('Unassign From:** `mg_wave_shaper`');
    expect(JSON.parse(artifacts.jsonText).notes[1].directorReview.vaultItemId).toBe('mg_concept:wave_shaper:b');
    unsub();
  });
});
