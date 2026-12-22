/**
 * Feature flags for taste experiments. Every flag starts off. The Director turns one on from the
 * `?dev=1` flags panel (stored per build in localStorage) or with a link: `?flags=wake-blur,other`.
 * A flag shows up as `data-flag-<id>` on <html>, so CSS-only experiments need no code paths.
 */
import { platform } from './PlatformAdapter';

export interface FeatureFlag {
  id: string;
  /** Short name in the flags panel. */
  label: string;
  /** What changes when it is on. Dev-facing, not player copy. */
  summary: string;
  /** Where to look to see it. */
  howToTest: string;
}

export const FEATURE_FLAGS: readonly FeatureFlag[] = [
  {
    id: 'lens-light',
    label: 'Cluster · Gravitational lensing',
    summary: 'Light stretches around the cluster and settles as each ring aligns.',
    howToTest: 'Open LNS-04 and turn the outer ring. Reopen after toggling.',
  },
  {
    id: 'nebula-depth',
    label: 'Carina · Dust and starlight',
    summary: 'Layers of dust separate as the waveforms approach resonance.',
    howToTest: 'Open WAV-01 and adjust the wave. Reopen after toggling.',
  },
  {
    id: 'iris',
    label: 'Wakeup · Mechanical iris',
    summary: 'Six shutter blades retract to reveal the live sky.',
    howToTest: 'Play through the last part of the Overseer briefing.',
  },
  {
    id: 'wake-blur',
    label: 'Prologue: wake into a blurred room',
    summary: 'When you wake in the prologue, the intake room starts dim and out of focus, then sharpens over about 3.5 s, like eyes adjusting.',
    howToTest: 'Turn it on, then RESET SAVE (or open a fresh tab) and press Space on the first screen and watch the room appear.',
  },
];

const STORAGE_KEY = 'feature-flags';

function urlFlags(search: string): string[] {
  const raw = new URLSearchParams(search).get('flags');
  return raw ? raw.split(',').map((s) => s.trim()).filter(Boolean) : [];
}

function storedFlags(): string[] {
  const v = platform.loadState<string[]>(STORAGE_KEY);
  return Array.isArray(v) ? v : [];
}

const known = new Set(FEATURE_FLAGS.map((f) => f.id));

/** Flags that are on: stored choices plus any named in `?flags=`. Unknown ids are ignored. */
export function enabledFlags(search: string = window.location.search): Set<string> {
  return new Set([...storedFlags(), ...urlFlags(search)].filter((id) => known.has(id)));
}

export function isFlagOn(id: string): boolean {
  return enabledFlags().has(id);
}

/** Mirrors the enabled flags onto <html> as `data-flag-<id>` attributes. */
export function applyFlagAttributes(root: HTMLElement = document.documentElement): void {
  const on = enabledFlags();
  for (const f of FEATURE_FLAGS) root.toggleAttribute(`data-flag-${f.id}`, on.has(f.id));
}

/** Stores a flag choice and re-applies the attributes. */
export function setFlag(id: string, enabled: boolean): void {
  const next = new Set(storedFlags().filter((f) => known.has(f)));
  if (enabled) next.add(id);
  else next.delete(id);
  platform.saveState(STORAGE_KEY, [...next]);
  applyFlagAttributes();
}
