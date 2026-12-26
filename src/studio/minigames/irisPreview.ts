import type { MinigameCatalogEntry } from '../../engine/minigames/MinigameRegistry';
import type { MinigameResult } from '../../engine/minigames/types';
import { OpticalIrisStageView } from '../../ui/views/OpticalIrisStageView';
import type { MinigameStudioMeta } from './minigameStudioMeta';

/** Studio Entry/Exit Zeiss iris preview controller. */
export function createIrisPreview(root: HTMLElement, onVisibilityChange: () => void) {
  const entryBriefEl = root.querySelector<HTMLElement>('#reticle-brief')!;
  const exitFinaleEl = root.querySelector<HTMLElement>('#mg-capture-finale')!;
  const entryMount = root.querySelector<HTMLElement>('#reticle-brief-canvas-mount')!;
  const exitMount = root.querySelector<HTMLElement>('#mg-finale-canvas-mount')!;
  const setText = (sel: string, value: string) => { root.querySelector<HTMLElement>(sel)!.textContent = value; };

  let entryIris: OpticalIrisStageView | null = null;
  let exitIris: OpticalIrisStageView | null = null;

  const isOpen = () => !entryBriefEl.classList.contains('hidden') || !exitFinaleEl.classList.contains('hidden');
  const isExitOpen = () => !exitFinaleEl.classList.contains('hidden');

  function hide() {
    entryBriefEl.classList.add('hidden');
    exitFinaleEl.classList.add('hidden');
    entryIris?.hide();
    exitIris?.hide();
    onVisibilityChange();
  }

  function showEntry(entry: MinigameCatalogEntry, meta: MinigameStudioMeta | undefined, shift: number, humanity: number) {
    exitFinaleEl.classList.add('hidden');
    exitIris?.hide();
    entryBriefEl.classList.remove('hidden');
    setText('#reticle-brief-meta', `${entry.instrumentCode} · SHIFT ${meta?.shift ?? shift} · ${meta?.required ? 'REQUIRED' : 'OPTIONAL'}`);
    setText('#reticle-brief-title', meta?.targetTitle ?? entry.title);
    setText('#reticle-brief-why', entry.physicalPrinciple);
    setText('#reticle-brief-how', entry.subtitle);
    entryIris ??= new OpticalIrisStageView(entryBriefEl, entryMount);
    entryIris.show({ mode: 'entry', minigameId: entry.id, phase: 'locked', accentTone: humanity < 45 ? 'cold' : 'warm' });
    onVisibilityChange();
  }

  function showExit(
    entry: MinigameCatalogEntry,
    meta: MinigameStudioMeta | undefined,
    shift: number,
    humanity: number,
    res: MinigameResult | null,
  ) {
    entryBriefEl.classList.add('hidden');
    entryIris?.hide();
    exitFinaleEl.classList.remove('hidden');
    const grade = res?.grade === 'partial' ? 'partial' : 'clean';
    const outcomeEl = root.querySelector<HTMLElement>('#mg-finale-outcome')!;
    setText('#mg-finale-grade', `SHIFT ${meta?.shift ?? shift}`);
    outcomeEl.textContent = grade === 'clean' ? 'CLEAN LOCK' : 'ASSISTED LOCK';
    outcomeEl.dataset.grade = grade;
    setText('#mg-finale-gain', (meta?.targetTitle ?? entry.title).toUpperCase());
    setText('#mg-finale-snippet', res?.dossierSnippet ?? entry.physicalPrinciple);
    exitIris ??= new OpticalIrisStageView(exitFinaleEl, exitMount);
    exitIris.show({
      mode: 'exit',
      minigameId: entry.id,
      phase: 'exit',
      grade,
      accentTone: humanity < 45 ? 'cold' : 'warm',
      shiftPips: [
        { required: true, done: true, justEarned: true, grade },
        { required: true, done: false, justEarned: false },
        { required: false, done: false, justEarned: false },
      ],
    });
    onVisibilityChange();
  }

  function dispose() {
    entryIris?.dispose();
    exitIris?.dispose();
  }

  return { isOpen, isExitOpen, hide, showEntry, showExit, dispose };
}
