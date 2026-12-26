import { minigamesData, uiCopy } from '../../../content';

const entries = new Map(minigamesData.minigames.map(entry => [entry.id, entry]));

export function instrumentEntry(id: string) {
  return entries.get(id);
}

/**
 * Player-facing instrument text lives in ui_copy.json `instruments.<minigameId>`, so the prose lint
 * and critics see it. Games read it here; never write instruction prose inline in a game file.
 */
export type InstrumentCopyId = keyof typeof uiCopy.instruments;

export function instrumentCopy<K extends InstrumentCopyId>(id: K): (typeof uiCopy.instruments)[K] {
  return uiCopy.instruments[id];
}

/** Fills `{name}` placeholders; unknown names are left as written so a typo shows up on screen and in tests. */
export function fillCopy(template: string, vars: Readonly<Record<string, string | number>> = {}): string {
  return template.replace(/\{(\w+)\}/g, (whole, key: string) => (key in vars ? String(vars[key]) : whole));
}
