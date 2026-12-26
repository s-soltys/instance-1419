import type { MinigameCatalogEntry } from '../../engine/minigames/MinigameRegistry';
import type { FieldLook } from '../../engine/minigames/types';
import { platform } from '../../platform/PlatformAdapter';
import { instrumentMark } from '../../ui/kit/instrumentMarks';
import { VERB_LABELS, type MinigameStudioMeta, type StudioReviewMap, type StudioReviewEntry } from './minigameStudioMeta';

const REVIEWS_KEY = 'instance1419.minigame_studio.reviews.v1';
export type GroupMode = 'shift' | 'verb';
type Selection = { id: string; variant: number; look: FieldLook };

function reviewKey({ id, variant, look }: Selection) {
  // Existing studio notes follow the default exposure.
  return variant === 0 && look === 'observatory' ? id : [id, variant, look].join('/');
}

export function bindCatalog(
  root: HTMLElement,
  catalog: MinigameCatalogEntry[],
  meta: Map<string, MinigameStudioMeta>,
  selection: () => Selection,
  onSelect: (id: string) => void,
  initialMode: GroupMode,
  syncUrl: () => void,
) {
  const list = root.querySelector<HTMLElement>('#mgs-list')!;
  const search = root.querySelector<HTMLInputElement>('#mgs-search')!;
  const count = root.querySelector<HTMLElement>('#mgs-count')!;
  const ratingCount = root.querySelector<HTMLElement>('#mgs-ratings')!;
  const note = root.querySelector<HTMLInputElement>('#mgs-note-input')!;
  const ratingButtons = root.querySelectorAll<HTMLButtonElement>('[data-rate]');
  const groupButtons = root.querySelectorAll<HTMLButtonElement>('[data-group]');
  const reviews = platform.loadState<StudioReviewMap>(REVIEWS_KEY) ?? {};
  const currentKey = () => reviewKey(selection());
  const keyFor = (id: string) => reviewKey({ ...selection(), id });
  let mode = initialMode;
  let order: string[] = [];

  function render(reveal = false) {
    const phrase = search.value.trim().toLowerCase();
    const groups = new Map<string, MinigameCatalogEntry[]>();
    const sorted = catalog.filter(item => {
      const m = meta.get(item.id);
      return [item.title, item.instrumentCode, item.id, m?.targetTitle, m?.verb]
        .some(value => value?.toLowerCase().includes(phrase));
    }).sort((a, b) => {
      const ma = meta.get(a.id);
      const mb = meta.get(b.id);
      return (ma?.shift ?? 9) - (mb?.shift ?? 9) || Number(mb?.required) - Number(ma?.required);
    });
    for (const item of sorted) {
      const m = meta.get(item.id);
      const name = mode === 'shift' ? 'Shift 0' + m?.shift : VERB_LABELS[m?.verb ?? 'align'];
      if (!groups.has(name)) groups.set(name, []);
      groups.get(name)!.push(item);
    }
    order = [];
    count.textContent = String(sorted.length);
    list.replaceChildren();
    for (const [heading, rows] of groups) {
      const label = document.createElement('h2');
      label.textContent = heading;
      list.append(label);
      for (const item of rows) {
        const m = meta.get(item.id);
        const rating = reviews[keyFor(item.id)]?.rating;
        const row = document.createElement('button');
        row.type = 'button';
        row.className = 'mgs-item';
        row.dataset.mgId = item.id;
        row.setAttribute('aria-current', String(item.id === selection().id));
        row.innerHTML = instrumentMark(item.id) + '<span><small></small><span></span></span>';
        row.querySelector('small')!.textContent = item.instrumentCode + '  ·  ' +
          (mode === 'verb' ? 'S' + m?.shift + '  ·  ' : '') + (m?.required ? 'Required' : 'Optional');
        row.querySelector('span span')!.textContent = item.title;
        row.title = m?.targetTitle ?? item.title;
        if (rating) row.dataset.rating = rating;
        list.append(row);
        order.push(item.id);
      }
    }
    if (!sorted.length) list.textContent = 'No matching instruments';
    ratingCount.textContent = catalog.filter(i => reviews[keyFor(i.id)]?.rating).length + ' / ' + catalog.length + ' rated';
    groupButtons.forEach(b => b.setAttribute('aria-pressed', String(mode === b.dataset.group)));
    const cur = reviews[currentKey()];
    ratingButtons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.rate === cur?.rating)));
    note.value = cur?.note ?? '';
    if (reveal) list.querySelector('[aria-current=true]')?.scrollIntoView({ block: 'nearest' });
  }

  function store(entry: StudioReviewEntry) {
    if (entry.note || entry.rating) reviews[currentKey()] = entry;
    else delete reviews[currentKey()];
    platform.saveState(REVIEWS_KEY, reviews);
  }

  list.addEventListener('click', event => {
    const row = (event.target as Element).closest<HTMLElement>('[data-mg-id]');
    if (row?.dataset.mgId) onSelect(row.dataset.mgId);
  });
  groupButtons.forEach(b => b.onclick = () => {
    mode = b.dataset.group === 'verb' ? 'verb' : 'shift';
    render(true);
    syncUrl();
  });
  search.oninput = () => render();
  search.onkeydown = e => {
    if (e.key === 'Enter' && order.length) {
      onSelect(order[0]);
      search.blur();
    }
  };
  ratingButtons.forEach(b => b.onclick = () => {
    const current = reviews[currentKey()] ?? {};
    const rating = b.dataset.rate as StudioReviewEntry['rating'];
    store({ ...current, rating: current.rating === rating ? undefined : rating });
    render();
  });
  note.oninput = () => store({ ...reviews[currentKey()], note: note.value });
  root.querySelector<HTMLButtonElement>('#mgs-export')!.onclick = () => {
    const rows = Object.entries(reviews).map(([key, review]) => {
      const [id, v = '0', look = 'observatory'] = key.split('/');
      const instrument = catalog.find(i => i.id === id);
      return { id, title: instrument?.title, variant: Number(v) + 1, look, ...review };
    });
    const blob = new Blob([JSON.stringify(rows, null, 2)], { type: 'application/json' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'instrument-reviews.json';
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(link.href), 5000);
  };
  return {
    render,
    group: () => mode,
    cycle(step: number) {
      if (!order.length) return;
      const i = order.indexOf(selection().id);
      onSelect(order[i < 0 ? 0 : (i + step + order.length) % order.length]);
    },
  };
}
