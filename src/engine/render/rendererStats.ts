import type { WebGLRenderer } from 'three';
import type { RenderLoop } from './RenderLoop';

export function rendererStats(renderer: WebGLRenderer | null, frames: RenderLoop, active: boolean, dpr: number) {
  const info = renderer?.info;
  return {
    active,
    calls: info?.render.calls ?? 0,
    triangles: info?.render.triangles ?? 0,
    geometries: info?.memory.geometries ?? 0,
    textures: info?.memory.textures ?? 0,
    dpr,
    ...frames.stats(),
  };
}

export type RendererPerfInfo = ReturnType<typeof rendererStats>;
