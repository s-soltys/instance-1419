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
  const instrument = isMinigame ? p.minigameHost.getActiveMinigame()?.getRenderStats?.() : null;
  const stats = instrument ?? info;
  return {
    mode,
    active: instrument ? !p.timers.isPaused() : info?.active ?? false,
    calls: info?.calls ?? 0,
    triangles: info?.triangles ?? 0,
    geometries: info?.geometries ?? 0,
    textures: info?.textures ?? 0,
    dpr: stats?.dpr ?? 1,
    frameMs: stats?.frameMs ?? 0,
    resolutionScale: stats?.resolutionScale ?? 1,
    qualityChanges: stats?.qualityChanges ?? 0,
  };
}
