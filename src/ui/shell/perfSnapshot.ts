import type { ShellParts } from './composeShell';

/** Renderer stats for the active layer (dev overlay perf panel). */
export function getPerfSnapshotData(p: ShellParts) {
  const mode = p.store.getState().mode;
  const bootVisual = p.bootView.getVisualMode();
  const isMinigame = mode === 'waking_3d' && p.instrument.activeTargetId !== null;
  const info = isMinigame
    ? p.r.showcase.getPerfInfo?.()
    : mode === 'waking_3d'
      ? p.r.optics.getPerfInfo?.()
      : mode === 'dream_2d'
        ? p.r.dream.getPerfInfo?.()
        : mode === 'boot'
          ? bootVisual === 'breath' || bootVisual === 'prologue_assistant'
            ? p.r.dream.getPerfInfo?.()
            : p.r.optics.getPerfInfo?.()
          : undefined;
  return {
    mode,
    active: info?.active ?? false,
    calls: info?.calls ?? 0,
    triangles: info?.triangles ?? 0,
    geometries: info?.geometries ?? 0,
    textures: info?.textures ?? 0,
    dpr: info?.dpr ?? 1,
  };
}
