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
    id: 'wake-blur',
    label: 'Prologue: wake into a blurred room',
    summary: 'When you wake in the prologue, the intake room starts dim and out of focus, then sharpens over about 3.5 s, like eyes adjusting.',
    howToTest: 'Turn it on, then RESET SAVE (or open a fresh tab) and press Space on the first screen and watch the room appear.',
  },
  {
    id: 'wake-eyelids',
    label: 'Prologue: wake through opening eyelids',
    summary: 'When you wake in the prologue, the intake room appears through eyelids: they open a crack, fall shut once, then open fully over about 4 s. Can be combined with wake-blur. Off: the room fades straight in.',
    howToTest: 'Turn it on, then RESET SAVE (or open a fresh tab) and press Space on the first screen and watch the room appear.',
  },
  {
    id: 'overseer-focus',
    label: 'Shift 2: Overseer notices your focus',
    summary: 'After your second required Shift 2 scan, the Overseer says one line over the sky noticing how sharp you have been, before Dream 2. Off: the Overseer only speaks at the dream interrupt.',
    howToTest: 'Turn it on, press Shift 2 in the QA harness, then decode Horsehead B-Field Veil and HUDF Photon Window (the harness can auto-solve an instrument). About 10 s after the second one, the line appears top-left as OVERSEER.',
  },
  {
    id: 'sleep-dim',
    label: 'Sky: sleep button waits in grey',
    summary: 'While required targets are still open, the SLEEP button is grey and quiet instead of amber. When the last required target is logged it fades to amber, so the moment you may sleep stands out. Off: the button is amber the whole time.',
    howToTest: 'Turn it on, press Shift 2 in the QA harness and close it. The button bottom-right reads SLEEP · 0 OF 2 TARGETS in grey. Decode Horsehead B-Field Veil and HUDF Photon Window (the harness can auto-solve). Back on the sky, the button is amber and reads SLEEP · ENTER DREAM.',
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
