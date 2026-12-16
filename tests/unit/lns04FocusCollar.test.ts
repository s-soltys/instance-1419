import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { TelescopeLensFocusGame } from '../../src/engine/minigames/games/TelescopeLensFocusGame';
import type { MinigameStateVector } from '../../src/engine/minigames/types';
import {
  createMockAudioEngine,
  createMockShowcaseScene,
  installJsdomCanvasAndObservers,
} from '../integration/domTestHelpers';

interface LensInternals {
  stage: 1 | 2 | 3 | 4;
  maxStages: 2 | 3 | 4;
  rings: Array<{ idx: number; angle: number; targetAngle: number; rInnerFrac: number; rOuterFrac: number }>;
  focalDepth: number;
  targetFocalDepth: number;
  dragMode: 'ring' | 'collar' | null;
  hoverZone: 'ring' | 'collar' | null;
  collarFlash: number;
  canvas: HTMLCanvasElement;
  onRender: (c2d: CanvasRenderingContext2D, w: number, h: number) => void;
  getPromptText: () => string;
}

const WARM_STATE: MinigameStateVector = {
  humanity: 82,
  maxHumanity: 90,
  opticalFidelity: 0.68,
  chaosDrift: 14,
  wavelengthNm: 560,
  primarySiblingH: 76,
  overseerSuspicion: 0,
  shift: 1,
  prunedPersonas: 0,
  anomalyRole: 'direct_anomaly',
  anomalyBleed: 0.35,
};

const COLD_STATE: MinigameStateVector = {
  ...WARM_STATE,
  humanity: 28,
  maxHumanity: 50,
  opticalFidelity: 0.94,
  chaosDrift: 64,
  shift: 5,
};

function makePointerEvent(type: string, x: number, y: number, pointerId = 1): Event {
  const ev = new Event(type, { bubbles: true, cancelable: true }) as unknown as Record<string, unknown>;
  ev.clientX = x;
  ev.clientY = y;
  ev.button = 0;
  ev.pointerId = pointerId;
  ev.pointerType = 'mouse';
  return ev as unknown as Event;
}

function makeWheelEvent(deltaY: number): WheelEvent {
  const ev = new Event('wheel', { bubbles: true, cancelable: true }) as unknown as Record<string, unknown>;
  ev.deltaY = deltaY;
  return ev as unknown as WheelEvent;
}

function mountLensGame(opts?: {
  width?: number;
  height?: number;
  state?: MinigameStateVector;
  iterationIndex?: number;
}) {
  const width = opts?.width ?? 1280;
  const height = opts?.height ?? 720;
  Object.defineProperty(window, 'innerWidth', { configurable: true, value: width });
  Object.defineProperty(window, 'innerHeight', { configurable: true, value: height });

  const mountEl = document.createElement('div');
  Object.defineProperty(mountEl, 'clientWidth', { configurable: true, value: width });
  Object.defineProperty(mountEl, 'clientHeight', { configurable: true, value: height });
  document.body.appendChild(mountEl);

  const audio = createMockAudioEngine();
  const showcase = createMockShowcaseScene();
  const game = new TelescopeLensFocusGame();

  game.mount({
    container: mountEl,
    targetId: 'cluster_j1419_a',
    targetName: 'CLUSTER J1419-A',
    minigameId: 'lens_focus',
    state: opts?.state ?? WARM_STATE,
    iterationIndex: opts?.iterationIndex ?? 0,
    showcase: showcase._bridge,
    audio: audio._instrumentHandle,
    onComplete: () => {},
  });

  const priv = game as unknown as LensInternals;
  const canvas = priv.canvas;
  Object.defineProperty(canvas, 'getBoundingClientRect', {
    configurable: true,
    value: () => ({
      left: 0,
      top: 0,
      right: width,
      bottom: height,
      width,
      height,
      x: 0,
      y: 0,
      toJSON: () => ({}),
    }),
  });

  return { game, priv, canvas, mountEl, audio, showcase };
}

describe('LNS-04 Concentric Outer Diopter Focus Collar & Scroll Wheel', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
    installJsdomCanvasAndObservers();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('outer collar pointer drag adjusts focalDepth in sync with collar angle without rotating the active shear ring', () => {
    const { game, priv, canvas, audio } = mountLensGame({ width: 1280, height: 720 });

    // Advance to Stage 2 where the concentric outer diopter focus collar is active
    game.getSolvabilityHarness().solveStage(1);
    expect(priv.stage).toBe(2);

    const layout = game.getLensLayout(1280, 720);
    const activeRing = priv.rings[1];
    const initialRingAngle = activeRing.angle;

    // 1. Hovering inside outer collar hit band highlights collar without dragging
    const hoverAng = game.focalToCollarAngle(0.25);
    const hoverR = (layout.collarHitInnerR + layout.collarHitOuterR) * 0.5;
    window.dispatchEvent(
      makePointerEvent(
        'pointermove',
        layout.cx + Math.cos(hoverAng) * hoverR,
        layout.cy + Math.sin(hoverAng) * hoverR
      )
    );
    expect(priv.hoverZone).toBe('collar');
    expect(canvas.style.cursor).toBe('grab');

    // 2. Pointerdown on collar at ~25% of arc captures collar drag
    canvas.dispatchEvent(
      makePointerEvent(
        'pointerdown',
        layout.cx + Math.cos(hoverAng) * hoverR,
        layout.cy + Math.sin(hoverAng) * hoverR
      )
    );
    expect(priv.dragMode).toBe('collar');
    expect(activeRing.angle).toBe(initialRingAngle);

    // 3. Drag tangentially to target focal angle — even if pointer drifts radially inward mid-drag,
    //    collar stays locked and active shear ring angle stays 100% untouched!
    const targetAng = game.focalToCollarAngle(priv.targetFocalDepth);
    const driftedInnerR = layout.maxR * 0.55;
    window.dispatchEvent(
      makePointerEvent(
        'pointermove',
        layout.cx + Math.cos(targetAng) * driftedInnerR,
        layout.cy + Math.sin(targetAng) * driftedInnerR
      )
    );

    expect(Math.abs(priv.focalDepth - priv.targetFocalDepth)).toBeLessThan(0.02);
    expect(activeRing.angle).toBe(initialRingAngle);
    expect(audio._instrumentHandle.playTumblerClick).toHaveBeenCalledWith(0.85, true);

    // 4. Pointerup cleanly releases drag mode
    window.dispatchEvent(
      makePointerEvent(
        'pointerup',
        layout.cx + Math.cos(targetAng) * driftedInnerR,
        layout.cy + Math.sin(targetAng) * driftedInnerR
      )
    );
    expect(priv.dragMode).toBeNull();

    game.destroy();
  });

  it('inner ring pointer drag rotates the active shear ring without modifying focalDepth', () => {
    const { game, priv, canvas } = mountLensGame({ width: 1280, height: 720 });

    game.getSolvabilityHarness().solveStage(1);
    expect(priv.stage).toBe(2);

    const layout = game.getLensLayout(1280, 720);
    const activeRing = priv.rings[1];
    const initialFocal = priv.focalDepth;
    const initialAngle = activeRing.angle;

    // Deadzone near center (< 18px) must ignore pointerdown
    canvas.dispatchEvent(makePointerEvent('pointerdown', layout.cx + 5, layout.cy + 5));
    expect(priv.dragMode).toBeNull();

    // Pointerdown inside inner ring zone (18px..1.02 * maxR)
    const innerR = layout.maxR * 0.62;
    const startAng = 0.2;
    const endAng = 0.85;
    canvas.dispatchEvent(
      makePointerEvent(
        'pointerdown',
        layout.cx + Math.cos(startAng) * innerR,
        layout.cy + Math.sin(startAng) * innerR
      )
    );
    expect(priv.dragMode).toBe('ring');

    // Drag circularly — even if pointer wanders radially outward into collar band mid-drag,
    // focalDepth must remain 100% unchanged!
    const driftedOuterR = layout.collarR;
    window.dispatchEvent(
      makePointerEvent(
        'pointermove',
        layout.cx + Math.cos(endAng) * driftedOuterR,
        layout.cy + Math.sin(endAng) * driftedOuterR
      )
    );

    expect(activeRing.angle).not.toBe(initialAngle);
    expect(priv.focalDepth).toBe(initialFocal);

    window.dispatchEvent(makePointerEvent('pointercancel', 0, 0));
    expect(priv.dragMode).toBeNull();

    game.destroy();
  });

  it('supports mouse wheel and keyboard ArrowUp/Down + W/S for focus, and ArrowLeft/Right + A/D for shear rings', () => {
    const { game, priv, canvas } = mountLensGame({ width: 1280, height: 720 });

    // Stage 1: wheel is a no-op (no focal collar yet)
    const stage1Focal = priv.focalDepth;
    canvas.dispatchEvent(makeWheelEvent(-120));
    expect(priv.focalDepth).toBe(stage1Focal);

    // Stage 2: wheel turns focalDepth cleanly & lights collar flash without rotating active ring
    game.getSolvabilityHarness().solveStage(1);
    expect(priv.stage).toBe(2);
    const activeRing = priv.rings[1];
    const startRingAng = activeRing.angle;

    // Set a known mid-range focal value to verify both directions
    priv.focalDepth = 0.5;
    const f0 = priv.focalDepth;

    canvas.dispatchEvent(makeWheelEvent(-120)); // scroll up -> +focal
    expect(priv.focalDepth).toBeGreaterThan(f0);
    expect(priv.collarFlash).toBeGreaterThan(0.5);
    expect(activeRing.angle).toBe(startRingAng);

    const fUp = priv.focalDepth;
    canvas.dispatchEvent(makeWheelEvent(120)); // scroll down -> -focal
    expect(priv.focalDepth).toBeLessThan(fUp);
    expect(activeRing.angle).toBe(startRingAng);

    // Keyboard ArrowUp / ArrowDown & W / S adjust focalDepth only
    const beforeUp = priv.focalDepth;
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp', cancelable: true }));
    expect(priv.focalDepth).toBeGreaterThan(beforeUp);
    expect(activeRing.angle).toBe(startRingAng);

    const beforeDown = priv.focalDepth;
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', cancelable: true }));
    expect(priv.focalDepth).toBeLessThan(beforeDown);
    expect(activeRing.angle).toBe(startRingAng);

    const beforeW = priv.focalDepth;
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'w', cancelable: true }));
    expect(priv.focalDepth).toBeGreaterThan(beforeW);
    expect(activeRing.angle).toBe(startRingAng);

    const beforeS = priv.focalDepth;
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 's', cancelable: true }));
    expect(priv.focalDepth).toBeLessThan(beforeS);
    expect(activeRing.angle).toBe(startRingAng);

    // Modifier chords (e.g. Ctrl+S / Meta+W) must NOT adjust focus
    const beforeChord = priv.focalDepth;
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 's', ctrlKey: true, cancelable: true }));
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'w', metaKey: true, cancelable: true }));
    expect(priv.focalDepth).toBe(beforeChord);

    // Keyboard ArrowLeft / ArrowRight & A / D rotate shear ring without changing focalDepth
    const focalFrozen = priv.focalDepth;
    const angBeforeKeys = activeRing.angle;
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', cancelable: true }));
    expect(activeRing.angle).not.toBe(angBeforeKeys);
    expect(priv.focalDepth).toBe(focalFrozen);

    const angAfterRight = activeRing.angle;
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'a', cancelable: true }));
    expect(activeRing.angle).not.toBe(angAfterRight);
    expect(priv.focalDepth).toBe(focalFrozen);

    game.destroy();
  });

  it('fits the entire concentric outer focus collar cleanly inside 844x390 mobile landscape and desktop viewports with zero HUD overlap', () => {
    const { game } = mountLensGame({ width: 844, height: 390 });

    // 1. Compact mobile landscape (844x390)
    const mob = game.getLensLayout(844, 390);
    expect(mob.compact).toBe(true);
    expect(mob.cx).toBeCloseTo(422, 1);
    // Collar tightly hugs the 3 shear rings (~1.06..1.24 * maxR)
    expect(mob.collarR / mob.maxR).toBeGreaterThanOrEqual(1.1);
    expect(mob.collarR / mob.maxR).toBeLessThanOrEqual(1.22);
    // Full visual outer collar (~1.28 * maxR) fits strictly inside top breadcrumb & bottom hint bar safe margins
    expect(mob.cy - mob.visualOuterR).toBeGreaterThanOrEqual(mob.topSafe);
    expect(mob.cy + mob.visualOuterR).toBeLessThanOrEqual(390 - mob.bottomSafe);
    // Clears top-left shearTag & right edge cleanly
    expect(mob.cx - mob.visualOuterR).toBeGreaterThan(220);
    expect(mob.cx + mob.visualOuterR).toBeLessThan(844 - 20);
    // Generous outer collar touch hit-band (1.02..1.38 * maxR -> >= 36px wide on mobile)
    expect(mob.collarHitOuterR - mob.collarHitInnerR).toBeGreaterThanOrEqual(36);
    expect(mob.ringHitOuterR).toBeCloseTo(mob.maxR * 1.02, 2);
    expect(mob.collarHitInnerR).toBeCloseTo(mob.maxR * 1.02, 2);
    expect(mob.collarHitOuterR).toBeCloseTo(mob.maxR * 1.38, 2);

    // 2. Desktop HD (1280x720) & Full HD (1920x1080)
    for (const [w, h] of [
      [1280, 720],
      [1920, 1080],
    ] as const) {
      const desk = game.getLensLayout(w, h);
      expect(desk.compact).toBe(false);
      expect(desk.cx).toBeCloseTo(w * 0.5, 1);
      expect(desk.cy - desk.visualOuterR).toBeGreaterThanOrEqual(desk.topSafe);
      expect(desk.cy + desk.visualOuterR).toBeLessThanOrEqual(h - desk.bottomSafe);
      expect(desk.cx - desk.visualOuterR).toBeGreaterThan(260);
      expect(desk.cx + desk.visualOuterR).toBeLessThan(w - 40);
    }

    game.destroy();
  });

  it('renders inline Δz bezel etch with 0 shadowBlur and updated collar/wheel hint copy across all 4 variants & Warm/Cold regimes', () => {
    for (let v = 0; v < 4; v++) {
      const state = v % 2 === 0 ? WARM_STATE : COLD_STATE;
      const { game, priv } = mountLensGame({ width: 1280, height: 720, state, iterationIndex: v });

      const texts: string[] = [];
      let maxShadowBlur = 0;
      const noop = () => {};
      const recCtx = {
        save: noop,
        restore: noop,
        translate: noop,
        scale: noop,
        rotate: noop,
        setTransform: noop,
        clearRect: noop,
        fillRect: noop,
        strokeRect: noop,
        beginPath: noop,
        closePath: noop,
        moveTo: noop,
        lineTo: noop,
        arc: noop,
        ellipse: noop,
        rect: noop,
        clip: noop,
        drawImage: noop,
        fill: noop,
        stroke: noop,
        setLineDash: noop,
        fillText: (txt: string) => {
          texts.push(String(txt));
        },
        measureText: (t: string) => ({ width: t.length * 6 }),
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
          return 0;
        },
        set shadowBlur(val: number) {
          maxShadowBlur = Math.max(maxShadowBlur, val);
        },
      } as unknown as CanvasRenderingContext2D;

      // Stage 1: no outer focus collar Δz bezel yet, 4 shells initialized
      expect(priv.rings.length).toBe(4);
      expect(priv.maxStages).toBe(4);
      priv.onRender(recCtx, 1280, 720);
      expect(texts.some((t) => /FOCAL PISTON/i.test(t))).toBe(false);

      // Stage 2: outer collar renders inline Δz etch and zero old slider/rack references
      texts.length = 0;
      game.getSolvabilityHarness().solveStage(1);
      priv.onRender(recCtx, 1280, 720);
      expect(texts.some((t) => /^Δz\s+[+-]?\d+\s*μm/.test(t))).toBe(true);
      expect(texts.some((t) => /FOCAL PISTON/i.test(t))).toBe(false);
      expect(maxShadowBlur).toBe(0);

      // On-screen prompt & Field Guide reference the outer focus ring/collar, never bottom slider or side rack
      const prompt2 = priv.getPromptText();
      expect(prompt2).toMatch(/FOCUS RING/i);
      expect(prompt2).not.toMatch(/FOCAL PISTON|FOCUS rack/i);

      // Stage 3: inner-mid shell + outer collar stay active with inline Δz etch
      texts.length = 0;
      game.getSolvabilityHarness().solveStage(2);
      expect(priv.stage).toBe(3);
      priv.onRender(recCtx, 1280, 720);
      expect(texts.some((t) => /^Δz\s+[+-]?\d+\s*μm/.test(t))).toBe(true);
      expect(maxShadowBlur).toBe(0);
      const prompt3 = priv.getPromptText();
      expect(prompt3).toMatch(/FOCUS RING/i);
      expect(prompt3).not.toMatch(/FOCAL PISTON|FOCUS rack/i);

      // Stage 4: core shell + outer collar stay active and complete cleanly
      texts.length = 0;
      game.getSolvabilityHarness().solveStage(3);
      expect(priv.stage).toBe(4);
      priv.onRender(recCtx, 1280, 720);
      expect(texts.some((t) => /^Δz\s+[+-]?\d+\s*μm/.test(t))).toBe(true);
      expect(maxShadowBlur).toBe(0);
      const prompt4 = priv.getPromptText();
      expect(prompt4).toMatch(/FOCUS RING/i);
      expect(prompt4).not.toMatch(/FOCAL PISTON|FOCUS rack/i);
      game.getSolvabilityHarness().solveStage(4);
      expect(game.getSolvabilityHarness().getDiagnostics().completed).toBe(true);

      const guide = game.getFieldGuide();
      expect(guide.controlsDesktop).toMatch(/focus ring/i);
      expect(guide.controlsTouch).toMatch(/focus ring/i);
      expect(guide.controlsDesktop).not.toMatch(/FOCAL PISTON|side FOCUS rack/i);
      expect(guide.controlsTouch).not.toMatch(/side FOCUS rack/i);

      // Round-trip angle helper accuracy across the entire collar arc
      for (const sample of [0, 0.25, 0.5, 0.75, 1]) {
        const ang = game.focalToCollarAngle(sample);
        expect(game.collarAngleToFocal(ang)).toBeCloseTo(sample, 4);
      }

      game.destroy();
    }
  });
  it('prompt says which half is done once the ring or the focus clicks in', () => {
    const { game, priv } = mountLensGame({ width: 1280, height: 720 });
    game.getSolvabilityHarness().solveStage(1);
    expect(priv.stage).toBe(2);
    const active = priv.rings[1];

    active.angle = active.targetAngle + 1.2;
    priv.focalDepth = priv.targetFocalDepth > 0.5 ? 0 : 1;
    expect(priv.getPromptText()).toMatch(/^LINE UP THE NEXT RING/);

    active.angle = active.targetAngle;
    expect(priv.getPromptText()).toMatch(/^RING LINED UP · NOW TWIST THE FOCUS RING/);

    active.angle = active.targetAngle + 1.2;
    priv.focalDepth = priv.targetFocalDepth;
    expect(priv.getPromptText()).toMatch(/^SHARP · NOW TURN THE RING/);

    active.angle = active.targetAngle;
    expect(priv.getPromptText()).toBe('LINED UP AND SHARP · HOLD STILL');
  });
});
