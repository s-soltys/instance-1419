import type { MinigameCatalogEntry } from '../../engine/minigames/MinigameRegistry';
import type { MinigameResult } from '../../engine/minigames/types';
import { OpticalIrisStageView } from '../../ui/views/OpticalIrisStageView';
import type { MinigameStudioMeta } from './minigameStudioMeta';

const IRIS_STYLES = [
  { id: 'zeiss', label: '0 · Zeiss Shutter' },
  { id: 'cyanotype', label: 'A · Cyanotype Flash' },
  { id: 'prism', label: 'B · Prismatic Halo' },
  { id: 'oneiric', label: 'C · Oneiric Dream Veil' },
] as const;

/** Studio Entry/Exit Zeiss iris preview controller with 4 visual treatment proposals. */
export function createIrisPreview(root: HTMLElement, onVisibilityChange: () => void) {
  const entryBriefEl = root.querySelector<HTMLElement>('#reticle-brief')!;
  const exitFinaleEl = root.querySelector<HTMLElement>('#mg-capture-finale')!;
  const entryMount = root.querySelector<HTMLElement>('#reticle-brief-canvas-mount')!;
  const exitMount = root.querySelector<HTMLElement>('#mg-finale-canvas-mount')!;
  const setText = (sel: string, value: string) => { root.querySelector<HTMLElement>(sel)!.textContent = value; };

  let irisStyle: (typeof IRIS_STYLES)[number]['id'] = 'zeiss';
  const styleBars: HTMLElement[] = [];
  const syncStyle = () => {
    entryBriefEl.dataset.irisStyle = irisStyle;
    exitFinaleEl.dataset.irisStyle = irisStyle;
    for (const bar of styleBars) {
      bar.querySelectorAll<HTMLButtonElement>('[data-iris-opt]').forEach((b) => {
        b.setAttribute('aria-pressed', String(b.dataset.irisOpt === irisStyle));
      });
    }
  };
  for (const host of [entryBriefEl, exitFinaleEl]) {
    const bar = document.createElement('div');
    bar.className = 'mgs-iris-style-bar';
    bar.innerHTML = `<span class="mgs-view-group-label">IRIS STYLE</span>${IRIS_STYLES.map(
      (s) => `<button type="button" class="mgs-choice-btn" data-iris-opt="${s.id}" aria-pressed="${s.id === irisStyle}">${s.label}</button>`
    ).join('')}`;
    bar.querySelectorAll<HTMLButtonElement>('[data-iris-opt]').forEach((btn) => {
      btn.onclick = (e) => { e.stopPropagation(); irisStyle = btn.dataset.irisOpt as typeof irisStyle; syncStyle(); };
    });
    host.appendChild(bar);
    styleBars.push(bar);
  }
  syncStyle();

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
