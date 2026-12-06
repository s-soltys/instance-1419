/** Element refs the shell and HUD read every frame, queried once after the shell mounts. */
export interface ShellRefs {
  stage: HTMLElement | null;
  warmthPill: HTMLElement | null;
  warmthFill: HTMLElement | null;
  warmthQual: HTMLElement | null;
  horizonArcHud: HTMLElement | null;
  horizonArcFill: SVGCircleElement | null;
  surveyDots: HTMLElement | null;
  driftFlag: HTMLElement | null;
  codexUnreadDot: HTMLElement | null;
  archiveCodexHint: HTMLButtonElement | null;
  skyPsycheWhisper: HTMLElement | null;
  skyPsycheVoice: HTMLElement | null;
  skyPsycheLine: HTMLElement | null;
  vernierNeedle: HTMLElement | null;
  waveLabel: HTMLElement | null;
  vernierTrack: HTMLElement | null;
  dreamRibbon: HTMLElement | null;
  dreamCaption: HTMLElement | null;
  humanityReg: HTMLElement | null;
  regBandLabel: HTMLElement | null;
  regFill: HTMLElement | null;
  commsPanel: HTMLElement | null;
  overseerPanel: HTMLElement | null;
  overseerHeaderGlyph: HTMLElement | null;
  bootScreen: HTMLElement | null;
  opticsLayer: HTMLElement | null;
  minigameLayer: HTMLElement | null;
  dreamLayer: HTMLElement | null;
}

export function queryShellRefs(root: HTMLElement): ShellRefs {
  const q = <T extends Element = HTMLElement>(sel: string) => root.querySelector<T>(sel);
  return {
    stage: q('.stage'),
    warmthPill: q('#hud-warmth-pill'),
    warmthFill: q('#hud-warmth-fill'),
    warmthQual: q('#hud-warmth-qual'),
    horizonArcHud: q('#hud-horizon-arc'),
    horizonArcFill: q<SVGCircleElement>('#hud-horizon-arc-fill'),
    surveyDots: q('#hud-survey-dots'),
    driftFlag: q('#hud-drift-flag'),
    codexUnreadDot: q('#codex-unread-dot'),
    archiveCodexHint: q<HTMLButtonElement>('#btn-archive-codex-hint'),
    skyPsycheWhisper: q('#sky-psyche-whisper'),
    skyPsycheVoice: q('#sky-psyche-voice'),
    skyPsycheLine: q('#sky-psyche-line'),
    vernierNeedle: q('#vernier-needle'),
    waveLabel: q('#wave-label'),
    vernierTrack: q('#vernier-track'),
    dreamRibbon: q('#dream-ribbon'),
    dreamCaption: q('#dream-caption'),
    humanityReg: q('#humanity-register'),
    regBandLabel: q('#register-band-label'),
    regFill: q('#register-fill'),
    commsPanel: q('#comms-panel'),
    overseerPanel: q('#overseer-panel'),
    overseerHeaderGlyph: q('#overseer-header-glyph'),
    bootScreen: q('#boot-screen'),
    opticsLayer: q('#optics-layer'),
    minigameLayer: q('#minigame-layer'),
    dreamLayer: q('#dream-layer'),
  };
}
