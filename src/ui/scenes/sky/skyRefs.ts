/** DOM refs for the sky instrument: reticle, brief, zoom ladder, rulers. Queried once per shell render. */
export interface SkyRefs {
  target: HTMLElement | null;
  reticleBrief: HTMLElement | null;
  reticleBriefMeta: HTMLElement | null;
  reticleBriefTitle: HTMLElement | null;
  reticleBriefWhy: HTMLElement | null;
  reticleBriefSchematic: HTMLElement | null;
  reticleBriefGoal: HTMLElement | null;
  reticleBriefHow: HTMLElement | null;
  reticleBriefCountdown: HTMLElement | null;
  reticleAutoLabel: HTMLElement | null;
  holdAutoDiveBtn: HTMLButtonElement | null;
  zoomLabel: HTMLElement | null;
  stageLabel: HTMLElement | null;
  zoomFill: HTMLElement | null;
  zoomNeedle: HTMLElement | null;
  zoomTrack: HTMLElement | null;
  reticleEl: HTMLElement | null;
  reticleScaleEtch: SVGTextElement | null;
  lockRing: SVGCircleElement | null;
  raTicks: HTMLElement | null;
  decTicks: HTMLElement | null;
  inspectBtn: HTMLButtonElement | null;
}

export function querySkyRefs(root: ParentNode): SkyRefs {
  const q = <T extends Element = HTMLElement>(sel: string) => root.querySelector<T>(sel);
  const skyFill = q('#sky-zoom-fill');
  return {
    target: q('#reticle-target'),
    reticleBrief: q('#reticle-brief'),
    reticleBriefMeta: q('#reticle-brief-meta'),
    reticleBriefTitle: q('#reticle-brief-title'),
    reticleBriefWhy: q('#reticle-brief-why'),
    reticleBriefSchematic: q('#reticle-brief-schematic'),
    reticleBriefGoal: q('#reticle-brief-goal'),
    reticleBriefHow: q('#reticle-brief-how'),
    reticleBriefCountdown: q('#reticle-brief-countdown'),
    reticleAutoLabel: q('#reticle-auto-label'),
    holdAutoDiveBtn: q<HTMLButtonElement>('#btn-hold-auto-dive'),
    zoomLabel: q('#zoom-label'),
    stageLabel: q('#sky-zoom-stage-label'),
    zoomFill: skyFill,
    zoomNeedle: q('#sky-zoom-needle'),
    zoomTrack: skyFill?.parentElement ?? null,
    reticleEl: q('.reticle'),
    reticleScaleEtch: q<SVGTextElement>('#reticle-scale-etch'),
    lockRing: q<SVGCircleElement>('#reticle-lock-ring'),
    raTicks: q('#ra-ruler-ticks'),
    decTicks: q('#dec-ruler-ticks'),
    inspectBtn: q<HTMLButtonElement>('#btn-enter-inspect'),
  };
}
