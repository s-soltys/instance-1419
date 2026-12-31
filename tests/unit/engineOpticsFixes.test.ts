import { Compiler } from 'inkjs/full';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AudioEngine } from '../../src/engine/AudioEngine';
import { DialogueRunner } from '../../src/engine/DialogueRunner';
import { ConstellationRecallGame } from '../../src/engine/minigames/games/ConstellationRecallGame';
import { type AnomalySpec, OpticsScene } from '../../src/engine/OpticsScene';
import { ANOMALY_FRAGMENT } from '../../src/engine/shaders/opticsShaders';
import { StateStore } from '../../src/engine/StateStore';
import { type IVoiceProvider, VoiceEngine } from '../../src/engine/voice/VoiceEngine';
import { WakeupBriefingCanvas } from '../../src/ui/views/WakeupBriefingCanvas';
import {
  createMockAudioEngine,
  createMockShowcaseScene,
  installJsdomCanvasAndObservers,
} from '../integration/domTestHelpers';

interface RecordedCanvasCtx {
  ctx: CanvasRenderingContext2D;
  texts: string[];
  arcs: Array<{ x: number; y: number; r: number }>;
  polylines: Array<Array<{ x: number; y: number }>>;
  shadowBlurs: number[];
  reset(): void;
}

function createRecordingCanvasCtx(): RecordedCanvasCtx {
  const texts: string[] = [];
  const arcs: Array<{ x: number; y: number; r: number }> = [];
  const polylines: Array<Array<{ x: number; y: number }>> = [];
  const shadowBlurs: number[] = [];
  let currentPath: Array<{ x: number; y: number }> = [];
  let _shadowBlur = 0;

  const noop = () => {};
  const gradStub = { addColorStop: noop };

  const raw = {
    save: noop,
    restore: noop,
    translate: noop,
    scale: noop,
    rotate: noop,
    setTransform: noop,
    clearRect: noop,
    fillRect: noop,
    strokeRect: noop,
    beginPath: () => {
      currentPath = [];
    },
    closePath: noop,
    moveTo: (x: number, y: number) => {
      currentPath.push({ x, y });
    },
    lineTo: (x: number, y: number) => {
      currentPath.push({ x, y });
    },
    arc: (x: number, y: number, r: number) => {
      arcs.push({ x, y, r });
    },
    ellipse: noop,
    rect: noop,
    clip: noop,
    drawImage: noop,
    createImageData: (w: number, h: number) => ({
      width: w,
      height: h,
      data: new Uint8ClampedArray(Math.max(1, w * h * 4)),
    }),
    putImageData: noop,
    roundRect: noop,
    fill: noop,
    stroke: () => {
      if (currentPath.length >= 2) {
        polylines.push(currentPath);
      }
      currentPath = [];
    },
    fillText: (text: string) => {
      texts.push(String(text));
    },
    setLineDash: noop,
    measureText: (t: string) => ({ width: t.length * 6 }),
    createRadialGradient: () => gradStub,
    createLinearGradient: () => gradStub,
    fillStyle: '',
    strokeStyle: '',
    lineWidth: 1,
    lineCap: 'butt',
    lineJoin: 'miter',
    font: '',
    textAlign: 'left',
    textBaseline: 'alphabetic',
    globalAlpha: 1,
    globalCompositeOperation: 'source-over',
    shadowColor: '',
    get shadowBlur() {
      return _shadowBlur;
    },
    set shadowBlur(v: number) {
      _shadowBlur = v;
      shadowBlurs.push(v);
    },
  };

  return {
    ctx: raw as unknown as CanvasRenderingContext2D,
    texts,
    arcs,
    polylines,
    shadowBlurs,
    reset() {
      texts.length = 0;
      arcs.length = 0;
      polylines.length = 0;
      shadowBlurs.length = 0;
      currentPath = [];
    },
  };
}

function installFakeAudioContext() {
  const createdOscs: Array<{ stop: ReturnType<typeof vi.fn>; disconnect: ReturnType<typeof vi.fn> }> = [];
  const createdBufSrcs: Array<{ stop: ReturnType<typeof vi.fn>; disconnect: ReturnType<typeof vi.fn> }> = [];
  const createdGains: Array<{
    gain: {
      value: number;
      setValueAtTime: ReturnType<typeof vi.fn>;
      linearRampToValueAtTime: ReturnType<typeof vi.fn>;
      exponentialRampToValueAtTime: ReturnType<typeof vi.fn>;
      setTargetAtTime: ReturnType<typeof vi.fn>;
      cancelScheduledValues: ReturnType<typeof vi.fn>;
    };
    connect: ReturnType<typeof vi.fn>;
    disconnect: ReturnType<typeof vi.fn>;
  }> = [];

  const makeParam = (initial = 0) => {
    const param = {
      value: initial,
      setValueAtTime: vi.fn((v: number) => {
        param.value = v;
      }),
      linearRampToValueAtTime: vi.fn((v: number) => {
        param.value = v;
      }),
      exponentialRampToValueAtTime: vi.fn((v: number) => {
        param.value = v;
      }),
      setTargetAtTime: vi.fn((v: number) => {
        param.value = v;
      }),
      cancelScheduledValues: vi.fn(),
    };
    return param;
  };

  let lastCtx: {
    state: AudioContextState;
    currentTime: number;
    sampleRate: number;
    resume: ReturnType<typeof vi.fn>;
    suspend: ReturnType<typeof vi.fn>;
  } | null = null;

  class FakeAudioContext {
    state: AudioContextState = 'running';
    currentTime = 1.0;
    sampleRate = 48000;
    destination = {};
    resume = vi.fn(async () => {
      this.state = 'running';
    });
    suspend = vi.fn(async () => {
      this.state = 'suspended';
    });

    constructor() {
      // eslint-disable-next-line @typescript-eslint/no-this-alias
      lastCtx = this;
    }

    createGain() {
      const g = {
        gain: makeParam(1),
        connect: vi.fn(),
        disconnect: vi.fn(),
      };
      createdGains.push(g);
      return g;
    }

    createOscillator() {
      const osc = {
        type: 'sine',
        frequency: makeParam(440),
        connect: vi.fn(),
        disconnect: vi.fn(),
        start: vi.fn(),
        stop: vi.fn(),
      };
      createdOscs.push(osc);
      return osc;
    }

    createBiquadFilter() {
      return {
        type: 'lowpass',
        frequency: makeParam(350),
        Q: makeParam(1),
        connect: vi.fn(),
        disconnect: vi.fn(),
      };
    }

    createDynamicsCompressor() {
      return {
        threshold: makeParam(-14),
        ratio: makeParam(4),
        attack: makeParam(0.01),
        release: makeParam(0.25),
        connect: vi.fn(),
        disconnect: vi.fn(),
      };
    }

    createConvolver() {
      return {
        buffer: null,
        connect: vi.fn(),
        disconnect: vi.fn(),
      };
    }

    createStereoPanner() {
      return {
        pan: makeParam(0),
        connect: vi.fn(),
        disconnect: vi.fn(),
      };
    }

    createBuffer(_ch: number, len: number, _rate: number) {
      const data = new Float32Array(Math.min(len, 1024));
      return {
        length: data.length,
        getChannelData: () => data,
      };
    }

    createBufferSource() {
      const src = {
        buffer: null,
        loop: false,
        connect: vi.fn(),
        disconnect: vi.fn(),
        start: vi.fn(),
        stop: vi.fn(),
      };
      createdBufSrcs.push(src);
      return src;
    }
  }

  const prev = (window as unknown as { AudioContext?: unknown }).AudioContext;
  (window as unknown as { AudioContext?: unknown }).AudioContext = FakeAudioContext;

  return {
    getCtx: () => lastCtx,
    createdGains,
    createdOscs,
    createdBufSrcs,
    restore: () => {
      (window as unknown as { AudioContext?: unknown }).AudioContext = prev;
    },
  };
}

describe('Engine, Canvas, Audio & Minigame core fixes (#3, #4a, #4b, #5, #7, #9, #13)', () => {
  beforeEach(() => {
    localStorage.clear();
    document.body.innerHTML = '';
    installJsdomCanvasAndObservers();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
    document.body.innerHTML = '';
  });

  it('#3/#4b/#5 WakeupBriefingCanvas: 15s gradual transfer ramp, 5.2s handoff static, 32-node wireframe shell net, smooth blind clock & idempotent setPhase', () => {
    const rec = createRecordingCanvasCtx();
    Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', {
      configurable: true,
      value: () => rec.ctx,
    });

    const host = document.createElement('div');
    document.body.appendChild(host);
    const canvas = new WakeupBriefingCanvas(host);
    const priv = canvas as unknown as {
      width: number;
      height: number;
      elapsedSec: number;
      phaseElapsed: number;
      transitionT: number;
      render: () => void;
    };
    const cy = priv.height * 0.5;

    // #3a: anim_handoff_static shows all 4 standby lines cleanly well within 5.2s
    canvas.setPhase('anim_handoff_static');
    priv.transitionT = 1;
    priv.elapsedSec = 4.3;
    priv.phaseElapsed = 4.3;
    rec.reset();
    priv.render();
    expect(rec.texts.some((t) => t.startsWith('01 //'))).toBe(true);
    expect(rec.texts.some((t) => t.startsWith('04 //'))).toBe(true);

    // #3b: anim_transfer gradual 15s acquisition (flatline micro-flutter -> amplitude ramp -> full wave)
    canvas.setTransferDurationSec(15);
    canvas.setPhase('anim_transfer');
    priv.transitionT = 1;

    const sampleMaxWaveDeflection = (tSec: number): { maxDy: number; hasCompLabel: boolean } => {
      priv.elapsedSec = tSec;
      priv.phaseElapsed = tSec;
      rec.reset();
      priv.render();
      const wavePath = rec.polylines.find((p) => p.length === 97);
      expect(wavePath).toBeDefined();
      let maxDy = 0;
      for (const pt of wavePath!) {
        maxDy = Math.max(maxDy, Math.abs(pt.y - cy));
      }
      return {
        maxDy,
        hasCompLabel: rec.texts.includes('[NAMES COMPRESSED]'),
      };
    };

    const early = sampleMaxWaveDeflection(1.8);
    const mid = sampleMaxWaveDeflection(8.2);
    const locked = sampleMaxWaveDeflection(13.8);

    expect(early.maxDy).toBeLessThan(8);
    expect(early.hasCompLabel).toBe(false);
    expect(mid.maxDy).toBeGreaterThan(early.maxDy * 2.5);
    expect(locked.maxDy).toBeGreaterThan(mid.maxDy);
    expect(locked.hasCompLabel).toBe(false);
    expect(rec.shadowBlurs.every((v) => v === 0)).toBe(true);

    // #4b: anim_shell renders orthographic wireframe sphere net (32 nodes + geodesic edges) and nearest-neighbor copy
    canvas.setPhase('anim_shell');
    priv.transitionT = 1;
    priv.elapsedSec = 2.5;
    priv.phaseElapsed = 2.5;
    rec.reset();
    priv.render();

    expect(rec.texts).toContain('10.0 LY SURVEY NET · NEAREST NEIGHBOR 1420');
    expect(rec.texts).toContain('PROBE 1419 (YOU)');
    expect(rec.texts).toContain('PROBE 1420 (NEAREST NEIGHBOR)');
    expect(rec.texts).toContain('14 LIGHT-MIN BASELINE');
    // 30 background probe dots + Sol-Cen + 1419 + 1420 + shell rings > 34 arc calls
    expect(rec.arcs.length).toBeGreaterThanOrEqual(34);
    expect(rec.shadowBlurs.every((v) => v === 0)).toBe(true);

    // #5a: setPhase idempotence — repeated tag while transitionT < 0.99 must NOT restart phaseElapsed
    canvas.setPhase('anim_blind_clock');
    priv.transitionT = 0.4;
    priv.phaseElapsed = 0.4;
    canvas.setPhase('anim_blind_clock');
    expect(priv.phaseElapsed).toBeCloseTo(0.4, 5);
    expect(priv.transitionT).toBeCloseTo(0.4, 5);

    // #5b: drawBlindClock connectome wave has 96 segments, smooth edge taper to cy, and zero wrap cutover
    priv.transitionT = 1;
    priv.phaseElapsed = 2.0;
    const captureBlindWave = (tSec: number): Array<{ x: number; y: number }> => {
      priv.elapsedSec = tSec;
      rec.reset();
      priv.render();
      const wave = rec.polylines.find((p) => p.length === 97);
      expect(wave).toBeDefined();
      return wave!;
    };

    const wrapT = 1.75 / 0.42;
    const beforeWrap = captureBlindWave(wrapT - 0.002);
    const afterWrap = captureBlindWave(wrapT + 0.002);

    // Ends taper cleanly onto the meridian
    expect(Math.abs(beforeWrap[0].y - cy)).toBeLessThan(0.001);
    expect(Math.abs(beforeWrap[beforeWrap.length - 1].y - cy)).toBeLessThan(0.001);

    // Strictly continuous across the pulse domain wrap boundary
    let maxJump = 0;
    for (let i = 0; i < beforeWrap.length; i++) {
      maxJump = Math.max(maxJump, Math.abs(afterWrap[i].y - beforeWrap[i].y));
    }
    expect(maxJump).toBeLessThan(1.5);

    canvas.dispose();
  });

  it('#3/#4a AudioEngine: orthogonal modal audio suppression + 15s transfer_acquire cue with safe cleanup', () => {
    vi.useFakeTimers();
    const fake = installFakeAudioContext();
    try {
      const audio = new AudioEngine();
      audio.unlock();
      const masterGain = fake.createdGains[0];
      expect(masterGain).toBeDefined();

      // Play transfer_acquire and confirm oscillators + cleanup on re-trigger / overseer_chime
      const oscCountBefore = fake.createdOscs.length;
      audio.playCue('transfer_acquire');
      expect(fake.createdOscs.length).toBeGreaterThan(oscCountBefore + 3);
      const firstBatchOsc = fake.createdOscs[oscCountBefore];

      audio.playCue('overseer_chime');
      expect(firstBatchOsc.stop).toHaveBeenCalled();

      // Orthogonal modal suppression silences masterGain without modifying user settings
      const beforeSettings = audio.getSettings();
      expect(beforeSettings.muted).toBe(false);

      audio.setModalAudioSuppression('muted');
      expect(audio.getModalAudioSuppression()).toBe('muted');
      expect(audio.getSettings().muted).toBe(false);
      expect(audio.getSettings().master).toBe(beforeSettings.master);
      expect(masterGain.gain.setTargetAtTime).toHaveBeenLastCalledWith(0, expect.any(Number), 0.02);

      // Re-applying user SettingsStore mix while modal is open must NOT unmute masterGain
      audio.setMix({ master: 0.88 });
      expect(audio.getSettings().master).toBe(0.88);
      expect(masterGain.gain.setTargetAtTime).toHaveBeenLastCalledWith(0, expect.any(Number), 0.05);

      // visibilitychange hidden -> visible while suppressed must NOT resume suspended context
      const ctx = fake.getCtx()!;
      Object.defineProperty(document, 'hidden', { configurable: true, value: true });
      document.dispatchEvent(new Event('visibilitychange'));
      expect(ctx.suspend).toHaveBeenCalled();
      ctx.resume.mockClear();

      Object.defineProperty(document, 'hidden', { configurable: true, value: false });
      document.dispatchEvent(new Event('visibilitychange'));
      expect(ctx.resume).not.toHaveBeenCalled();

      // Restoring suppression smoothly restores user's updated master gain and resumes context
      audio.setModalAudioSuppression('none');
      expect(audio.getModalAudioSuppression()).toBe('none');
      expect(masterGain.gain.setTargetAtTime).toHaveBeenLastCalledWith(0.88, expect.any(Number), 0.06);
      expect(ctx.resume).toHaveBeenCalled();
    } finally {
      Object.defineProperty(document, 'hidden', { configurable: true, value: false });
      fake.restore();
    }
  });

  it('#4a VoiceEngine: orthogonal setSuppressed stops active clip, blocks new speech, preserves voiceEnabled & pauses interrupt waiters', async () => {
    const audioMock = createMockAudioEngine();
    const voice = new VoiceEngine(audioMock as unknown as AudioEngine);
    voice.setEnabled(true);

    let resolveSpeak: ((ok: boolean) => void) | null = null;
    const providerStop = vi.fn(() => {
      if (resolveSpeak) {
        const r = resolveSpeak;
        resolveSpeak = null;
        r(false);
      }
    });
    const providerSpeak = vi.fn(
      (_req, onStart?: (dur: number) => void) =>
        new Promise<boolean>((resolve) => {
          resolveSpeak = resolve;
          onStart?.(4.0);
        })
    );
    const provider: IVoiceProvider = {
      id: 'test-provider',
      speak: providerSpeak,
      stop: providerStop,
      getAmplitude: () => 0.5,
    };
    voice.registerRemoteProvider(provider);

    voice.speakQueue([{ text: 'Hold still for a second.', speaker: 'overseer', lineId: 'ov_1' }]);
    await Promise.resolve();
    expect(voice.getActiveSpeaker()).toBe('overseer');
    expect(voice.getActiveLineId()).toBe('ov_1');
    providerStop.mockClear();

    // Attach an interrupt waiter (as scheduleOverseerInterrupt does)
    let interruptFired = false;
    const waiterPromise = voice.waitForQueueNearEnd(0, 4800).then(() => {
      interruptFired = true;
    });

    // Suppress: stops active clip immediately, preserves user voiceEnabled, and does NOT trip interrupt
    voice.setSuppressed(true);
    expect(voice.isSuppressed()).toBe(true);
    expect(voice.isEnabled()).toBe(true);
    expect(providerStop).toHaveBeenCalledTimes(1);
    expect(voice.getActiveSpeaker()).toBeNull();
    expect(voice.getActiveLineId()).toBeNull();

    await Promise.resolve();
    await Promise.resolve();
    expect(interruptFired).toBe(false);

    // Calling setEnabled(true) (SettingsStore re-apply) or attempting new speech while suppressed is ignored
    voice.setEnabled(true);
    expect(voice.isSuppressed()).toBe(true);
    const onComplete = vi.fn();
    voice.speakQueue([{ text: 'Should be dropped.', speaker: 'overseer', lineId: 'ov_2' }], {
      onQueueComplete: onComplete,
    });
    voice.speakSingle('Also dropped.', 'overseer', undefined, 'ov_3');
    const entryPlayed = await voice.speakEntry({ text: 'Entry dropped.', speaker: 'overseer', lineId: 'ov_4' });
    expect(entryPlayed).toBe(false);
    expect(onComplete).toHaveBeenCalledWith(false);
    expect(providerSpeak).toHaveBeenCalledTimes(1);
    expect(interruptFired).toBe(false);

    // Lifting suppression releases the paused interrupt waiter and allows speech again
    voice.setSuppressed(false);
    expect(voice.isSuppressed()).toBe(false);
    await waiterPromise;
    expect(interruptFired).toBe(true);

    voice.speakQueue([{ text: 'Back online.', speaker: 'overseer', lineId: 'ov_5' }]);
    await Promise.resolve();
    expect(providerSpeak).toHaveBeenCalledTimes(2);
    voice.stop();
  });

  it('#7 ConstellationRecallGame + BaseCosmicMinigame: zero cursor star/backdrop/particle parallax across all stages and clean copy', () => {
    const rec = createRecordingCanvasCtx();
    Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', {
      configurable: true,
      value: () => rec.ctx,
    });

    const mountEl = document.createElement('div');
    document.body.appendChild(mountEl);

    const game = new ConstellationRecallGame();
    game.mount({
      container: mountEl,
      targetId: 'sol_centauri_bearing',
      targetName: 'SOL–CENTAURI BEARING',
      minigameId: 'constellation_recall',
      state: {
        humanity: 72,
        opticalFidelity: 0.7,
        chaosDrift: 12,
        shift: 1,
        anomalyRole: 'direct_anomaly',
      },
      iterationIndex: 3, // Sol-Centauri V4 (previously had highest parallaxBoost = 1.25)
      showcase: createMockShowcaseScene()._bridge,
      audio: createMockAudioEngine()._instrumentHandle,
      onComplete: () => {},
    });

    const priv = game as unknown as {
      pointerNormX: number;
      pointerNormY: number;
      nodes: Array<unknown>;
      posCacheX: Float32Array;
      posCacheY: Float32Array;
      particles: { render: (c2d: CanvasRenderingContext2D, opts?: { parallaxX?: number; parallaxY?: number }) => void };
      onUpdate: (dt: number) => void;
      onRender: (c2d: CanvasRenderingContext2D, w: number, h: number) => void;
      setupStage: (s: 1 | 2 | 3) => void;
    };

    const particleRenderSpy = vi.spyOn(priv.particles, 'render');

    for (const stage of [1, 2, 3] as const) {
      priv.setupStage(stage);

      priv.pointerNormX = -1;
      priv.pointerNormY = -1;
      for (let k = 0; k < 20; k++) priv.onUpdate(0.05);
      rec.reset();
      priv.onRender(rec.ctx, 1280, 720);
      const leftX = Array.from(priv.posCacheX.slice(0, priv.nodes.length));
      const leftY = Array.from(priv.posCacheY.slice(0, priv.nodes.length));

      priv.pointerNormX = 1;
      priv.pointerNormY = 1;
      for (let k = 0; k < 20; k++) priv.onUpdate(0.05);
      rec.reset();
      particleRenderSpy.mockClear();
      priv.onRender(rec.ctx, 1280, 720);
      const rightX = Array.from(priv.posCacheX.slice(0, priv.nodes.length));
      const rightY = Array.from(priv.posCacheY.slice(0, priv.nodes.length));

      // Stars stay completely motionless regardless of extreme cursor swings
      expect(rightX).toEqual(leftX);
      expect(rightY).toEqual(leftY);

      // BaseCosmicMinigame respects opts.parallaxX/Y = 0 for particles.render (does not leak pointerNormX=1)
      expect(particleRenderSpy).toHaveBeenCalledWith(
        rec.ctx,
        expect.objectContaining({ parallaxX: 0, parallaxY: 0 })
      );

      // No stale PARALLAX ACTIVE header text
      expect(rec.texts.join(' ')).not.toContain('PARALLAX ACTIVE');
    }

    const guide = game.getFieldGuide();
    expect(guide.controlsDesktop.toLowerCase()).not.toContain('parallax');

    game.destroy();
  });

  it('#9 OpticsScene + opticsShaders: keeps lockProgress at 0 for completed targets and fades 3D decRing at high zoom', () => {
    expect(ANOMALY_FRAGMENT).toContain('decZoomFade');
    expect(ANOMALY_FRAGMENT).toContain('1.0 - smoothstep(');
    expect(ANOMALY_FRAGMENT).not.toContain('(0.22 + 0.42 * uZoomFactor)');

    const container = document.createElement('div');
    const onScanComplete = vi.fn();
    const scene = new OpticsScene(container, () => {}, onScanComplete);
    const spec = scene.getAnomalySpecs()[0];
    const priv = scene as unknown as {
      fovDeg: number;
      lockProgress: number;
      lastLockedId: string;
      updateLockState: (
        bestSpec: AnomalySpec | null,
        bestAlign: number,
        bestWaveMatch: number,
        dt: number
      ) => void;
    };

    // Uncompleted target locks cleanly and invokes onScanComplete
    priv.fovDeg = spec.recommendedFovMax;
    for (let i = 0; i < 100; i++) {
      priv.updateLockState(spec, 0.95, 0.95, 0.05);
    }
    expect(priv.lockProgress).toBe(1);
    expect(onScanComplete).toHaveBeenCalledTimes(1);

    // Once marked decoded, lockProgress resets immediately to 0 and never increments or re-triggers scan
    onScanComplete.mockClear();
    scene.setDecodedTargetIds(new Set([spec.id]), spec.id);
    expect(priv.lockProgress).toBe(0);
    for (let i = 0; i < 100; i++) {
      priv.updateLockState(spec, 0.98, 0.98, 0.05);
    }
    expect(priv.lockProgress).toBe(0);
    expect(onScanComplete).not.toHaveBeenCalled();

    scene.dispose();
  });

  it('#13 DialogueRunner: parses # enter_dream:1 / true / bare and # flag: tags onto entries, snapshot, and StateStore', () => {
    const store = new StateStore();
    const inkSrc = `
EXTERNAL prune_humanity(delta, persona_id)
EXTERNAL shift_chaos(delta)
EXTERNAL record_suspicion(delta)
EXTERNAL set_audit_outcome(outcome)

VAR humanity = 90
VAR max_humanity = 90
VAR chaos_drift = 0
VAR anomaly_progress = 0
VAR primary_sibling_h = 70
VAR overseer_suspicion = 0
VAR subjective_months = 24
VAR spouse_pruned = false
VAR last_audit_outcome = "none"
VAR dream_rooms_visited = 0
VAR active_dream_persona = "phantom_spouse"
VAR visited_spouse = false
VAR visited_younger_self = false

=== sleep_test ===
# speaker:sibling_primary # flag:shift1_sleep_explained # enter_dream:1
"Close the shutter and rest. I will hold the baseline."
-> DONE

=== sleep_true_test ===
# speaker:sibling_primary # enter_dream:true
"See you on the other side of the check."
-> DONE

=== sleep_bare_test ===
# speaker:sibling_primary # enter_dream
"Rest now."
-> DONE

=== cloud_return_test ===
~ prune_humanity(18, "")
# speaker:phantom_younger_self # return_cloud:1
"Step back outside when you're ready."
{visited_spouse and visited_younger_self:
  "Both rooms logged: {dream_rooms_visited} ({active_dream_persona})."
}
-> DONE
`;
    const compiled = new Compiler(inkSrc).Compile();
    const storyJson = JSON.parse(compiled.ToJson() ?? '') as Record<string, unknown>;

    const runner = new DialogueRunner(store, () => {}, storyJson);
    const snap1 = runner.startKnot('sleep_test');
    expect(snap1.enterDream).toBe(true);
    expect(snap1.entries[0]?.enterDream).toBe(true);
    expect(store.getState().storyFlags.shift1_sleep_explained).toBe(true);

    const snap2 = runner.startKnot('sleep_true_test');
    expect(snap2.enterDream).toBe(true);
    expect(snap2.entries[0]?.enterDream).toBe(true);

    const snap3 = runner.startKnot('sleep_bare_test');
    expect(snap3.enterDream).toBe(true);
    expect(snap3.entries[0]?.enterDream).toBe(true);

    store.recordDreamRoomVisit('phantom_spouse');
    store.recordDreamRoomVisit('phantom_younger_self');
    const snapCloud = runner.startKnot('cloud_return_test');
    expect(snapCloud.returnToCloud).toBe(true);
    expect(store.getState().humanity).toBe(72);
    expect(store.getState().maxHumanity).toBe(72);
    expect(store.getState().prunedPersonas).toContain('phantom_younger_self');
    expect(snapCloud.entries.some((e) => e.text.includes('Both rooms logged: 2 (phantom_younger_self).'))).toBe(true);
    store.dispose();
  });
});
