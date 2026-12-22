import { describe, it, expect, vi } from 'vitest';
import { Mesh, ShaderMaterial, Vector2 } from 'three';
import { InstrumentOptics, plateCrop } from '../../src/engine/minigames/render/InstrumentOptics';
import { drawLensPlate } from '../../src/engine/minigames/render/lensPlate';
import { getCosmicPlateImage } from '../../src/engine/minigames/render/BackdropCachePipeline';

vi.mock('../../src/engine/minigames/render/BackdropCachePipeline', () => ({
  getCosmicPlateImage: vi.fn(() => ({ naturalWidth: 1003, naturalHeight: 1024 })),
}));

function material(effect: InstrumentOptics) {
  return (effect.group.children[0] as Mesh<never, ShaderMaterial>).material;
}

describe('instrument optics', () => {
  it.each([[1003 / 1024, 1], [1.8, 1], [1.65, 844 / 390]])('preserves plate proportions %f at aspect %f', (source, viewport) => {
    const crop = plateCrop(source, viewport, new Vector2());
    expect(crop.x * source / crop.y).toBeCloseTo(viewport);
    expect(Math.max(crop.x, crop.y)).toBe(1);
  });

  it('uses the Canvas fallback until the correct plate is ready and removes residuals from solved rings', () => {
    const optics = new InstrumentOptics('lens', 'smacs', Math.random);
    const frame = {
      width: 844, height: 390, cx: 422, cy: 195, radius: 110, stage: 2, focusError: .1,
      rings: [.98, .77, .56, .36].map(rOuterFrac => ({
        angle: Math.PI * 2 - .3, targetAngle: 0, rInnerFrac: rOuterFrac - .18, rOuterFrac,
      })),
    };
    vi.mocked(getCosmicPlateImage).mockReturnValueOnce(null);
    expect(optics.align(frame)).toBe(false);
    expect(optics.align(frame)).toBe(true);
    const { bounds, shells } = material(optics).uniforms;
    expect(bounds.value.toArray()).toEqual([0, 0, 220 / 844, 220 / 390]);
    expect(shells.value[0].y).toBe(0);
    expect(shells.value[1].y).toBeCloseTo(-.3);
    expect(shells.value[1].z).toBeCloseTo(.1);
    expect(shells.value[2].z).toBe(0);
    const ctx = { clearRect: vi.fn(), fillRect: vi.fn() };
    drawLensPlate(ctx as unknown as CanvasRenderingContext2D, null, 422, 195, 110, 0, 1, true);
    expect(ctx.clearRect).toHaveBeenCalledOnce();
    expect(ctx.fillRect).not.toHaveBeenCalled();
    optics.dispose();
  });

  it('smooths the dust response, cools the light and releases the GPU resources on exit', () => {
    const nebula = new InstrumentOptics('nebula', 'carina', () => .5);
    nebula.dustPeel = 1;
    nebula.animate(.05, 16 / 9, .4, .1, true, 1);
    const { peel, cold, plate } = material(nebula).uniforms;
    expect(peel.value).toBeGreaterThan(0);
    expect(peel.value).toBeLessThan(1);
    expect(cold.value).toBe(1);
    const release = vi.spyOn(plate.value, 'dispose');
    const dispose = nebula.group.children.map(o => vi.spyOn((o as Mesh).geometry, 'dispose'));
    nebula.dispose();
    expect(release).toHaveBeenCalledOnce();
    expect(dispose).toHaveLength(2);
    for (const fn of dispose) expect(fn).toHaveBeenCalledOnce();
  });
});
