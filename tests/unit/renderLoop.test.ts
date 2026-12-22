import { afterEach, describe, expect, it, vi } from 'vitest';
import { FrameQuality, FrameScheduler, RenderLoop, scaledDpr } from '../../src/engine/render/RenderLoop';
import { guideRings, softPoints } from '../../src/engine/minigames/render/backdropPrimitives';
import { ShaderLib } from 'three';
import { TargetShowcaseScene } from '../../src/engine/TargetShowcaseScene';
import { Minigame3DBridge } from '../../src/engine/minigames/render/Minigame3DBridge';

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('renderer lifecycle and adaptive resolution', () => {
  it('coalesces requests, respects deactivation, and defers newly active layers', () => {
    const schedule = vi.fn((_tick: FrameRequestCallback) => 7);
    const cancel = vi.fn();
    vi.stubGlobal('requestAnimationFrame', schedule);
    vi.stubGlobal('cancelAnimationFrame', cancel);
    const frames = new FrameScheduler();
    const next = vi.fn();
    const retired = vi.fn();
    const first = () => {
      frames.remove(retired);
      frames.add(next);
    };
    frames.add(first);
    frames.add(first);
    frames.add(retired);
    expect(schedule).toHaveBeenCalledTimes(1);
    schedule.mock.calls[0][0](10);
    expect(retired).not.toHaveBeenCalled();
    expect(next).not.toHaveBeenCalled();
    schedule.mock.calls[1][0](30);
    expect(next).toHaveBeenCalledExactlyOnceWith(30);
    frames.remove(first);
    frames.remove(next);
    expect(cancel).toHaveBeenCalledExactlyOnceWith(7);
  });

  it('keeps a second renderer alive if the first fails', () => {
    const schedule = vi.fn((_tick: FrameRequestCallback) => 1);
    vi.stubGlobal('requestAnimationFrame', schedule);
    const frames = new FrameScheduler();
    const draw = vi.fn();
    frames.add(() => { throw new Error('test failure'); });
    frames.add(draw);
    expect(() => schedule.mock.calls[0][0](100)).toThrow('test failure');
    expect(draw).toHaveBeenCalledOnce();
  });

  it('reduces resolution only after sustained pressure and recovers more slowly', () => {
    const quality = new FrameQuality();
    let now = 0;
    const run = (n: number, dt: number) => {
      for (let i = 0; i < n; i++) quality.sample(now += dt);
    };
    quality.sample(now);
    run(25, 40);
    expect(quality.scale).toBe(1);
    quality.sample(now += 5000);
    run(26, 40);
    expect(quality.scale).toBe(1);
    run(25, 40);
    expect(quality.scale).toBe(0.8);
    run(50, 40);
    expect(quality.scale).toBe(0.6);
    run(300, 1000 / 60);
    expect(quality.scale).toBe(0.6);
    run(450, 1000 / 60);
    expect(quality.scale).toBe(1);
    expect(quality.changes).toBe(4);
  });

  it('preserves logical dimensions and clamps canvas and GPU backing ratios', () => {
    vi.stubGlobal('devicePixelRatio', 3);
    expect(scaledDpr(2, 0.8)).toBeCloseTo(1.6);
    expect(scaledDpr(1.5, 0.6)).toBe(1);
    expect(scaledDpr(1, 0.6, 0.75)).toBe(0.75);
    vi.stubGlobal('devicePixelRatio', 0.8);
    expect(scaledDpr(2, 1)).toBe(0.8);
  });

  it('stops cleanly, skips the suspension interval and cancels the last pending request', () => {
    const schedule = vi.fn((_tick: FrameRequestCallback) => 2);
    const cancel = vi.fn();
    vi.stubGlobal('requestAnimationFrame', schedule);
    vi.stubGlobal('cancelAnimationFrame', cancel);
    const loop = new RenderLoop();
    const draw = vi.fn();
    loop.start(draw);
    schedule.mock.calls[0][0](0);
    loop.stop();
    loop.start(draw);
    schedule.mock.calls.at(-1)![0](10000);
    loop.stop();
    expect(draw).toHaveBeenCalledTimes(2);
    expect(cancel).toHaveBeenCalledTimes(2);
    expect(loop.stats().qualityChanges).toBe(0);
  });
});

describe('instrument backdrops', () => {
  it('uses the stock Three point pipeline with procedural falloff and no texture', () => {
    const material = softPoints({ size: 0.56 });
    const shader = { fragmentShader: ShaderLib.points.fragmentShader };
    material.onBeforeCompile(shader as never, {} as never);
    expect(shader.fragmentShader).toContain('gl_PointCoord');
    expect(shader.fragmentShader).toContain('diffuseColor.a *=');
    expect(material.map).toBeNull();
    material.dispose();
  });

  it.each(['orbital_plane', 'horizon_arc'] as const)('closes both %s rings independently in one batch', kind => {
    const rings = guideRings(kind, '#fff');
    const index = rings.geometry.getIndex()!;
    const size = rings.geometry.getAttribute('position').count / 2;
    expect(index.count).toBe(size * 4);
    expect(index.getX(size * 2 - 1)).toBe(0);
    expect(index.getX(size * 4 - 1)).toBe(size);
    expect(rings.geometry.getAttribute('color').getW(size)).toBeCloseTo(kind === 'orbital_plane' ? 0.14 / 0.24 : 1);
    rings.geometry.dispose();
    rings.material.dispose();
  });

  it('falls back to the full Canvas plate when the optional WebGL context is unavailable', () => {
    const context = vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
    const scene = new TargetShowcaseScene(document.createElement('div'));
    const bridge = new Minigame3DBridge(scene.getInstrumentBridge());
    bridge.enter({ mode: 'off' });
    expect(context).not.toHaveBeenCalled();
    bridge.enter({ mode: 'ambient_stars' });
    expect(context).toHaveBeenCalledOnce();
    expect(bridge.is3DVisible).toBe(false);
    expect(scene.getPerfInfo().active).toBe(false);
    bridge.exit();
    scene.dispose();
  });
});
