import './reviewGallery.css';
import type { MinigameCatalogEntry } from '../../engine/minigames/MinigameRegistry';
import type { MinigameStudioMeta } from './minigameStudioMeta';
import { reviewNotes } from './reviewNotes';
import type { InstrumentCopyId } from '../../engine/minigames/core/instrumentCopy';

const reference = import.meta.glob<string>('../../../docs/reviews/instruments/*/*.webp', {
  eager: true, import: 'default', query: '?url',
});

/** Static reference frames let reviewers inspect the old build without starting an old runtime. */
export function bindReviewGallery(
  root: HTMLElement,
  catalog: MinigameCatalogEntry[],
  meta: Map<string, MinigameStudioMeta>,
  hold: () => void,
  play: (id: string, last: boolean) => void,
) {
  const games = [...catalog].sort((a, b) => {
    const ma = meta.get(a.id)!;
    const mb = meta.get(b.id)!;
    return ma.shift - mb.shift || Number(mb.required) - Number(ma.required);
  });
  const dialog = document.createElement('dialog');
  dialog.className = 'mgs-review';
  dialog.tabIndex = -1;
  dialog.setAttribute('aria-label', 'Instrument review');
  dialog.innerHTML = `
    <header>
      <span class="mgr-name">Instrument review</span>
      <span class="mgr-count"></span>
      <button data-prev aria-label="Previous instrument">←</button>
      <select aria-label="Instrument to review"></select>
      <button data-next aria-label="Next instrument">→</button>
      <button data-close>Close <kbd>Esc</kbd></button>
    </header>
    <div class="mgr-body">
      <div class="mgr-photo">
        <img alt="Revised opening frame" />
        <img alt="Original opening frame" class="mgr-before" />
        <span class="mgr-tag mgr-tag-before">Before</span>
        <span class="mgr-tag mgr-tag-after">After</span>
        <div class="mgr-handle" aria-hidden="true"></div>
        <input aria-label="Reveal original frame" type="range" min="0" max="100" value="35"/>
      </div>
      <div class="mgr-toggle">
        <button data-at="100">Before</button><button data-at="50">Split</button><button data-at="0">After</button>
      </div>
      <section>
        <small></small>
        <h2></h2>
        <p></p><p></p>
        <h3>Try it</h3><p></p>
        <div><button data-play>Play from start</button><button data-last>V4 · Last pass</button></div>
      </section>
    </div>
    <footer></footer>`;
  root.appendChild(dialog);
  const el = <T extends HTMLElement = HTMLElement>(q: string) => dialog.querySelector<T>(q)!;
  const select = el<HTMLSelectElement>('select');
  const range = el<HTMLInputElement>('input');
  const paragraphs = dialog.querySelectorAll('p');
  const images = dialog.querySelectorAll('img');
  const frame = (id: string, version: string) => reference['../../../docs/reviews/instruments/' + version + '/' + id + '.webp'];
  const thumbnails = games.map((game, i) => {
    select.add(new Option(game.title, game.id));
    const btn = document.createElement('button');
    btn.title = game.title;
    btn.setAttribute('aria-label', game.title);
    const img = new Image();
    img.alt = '';
    img.src = frame(game.id, 'after');
    btn.append(img);
    btn.onclick = () => render(i);
    el('footer').append(btn);
    return btn;
  });
  let index = 0;
  function render(i: number) {
    index = (i + games.length) % games.length;
    const game = games[index];
    select.selectedIndex = index;
    el('.mgr-count').textContent = String(index + 1).padStart(2, '0') + ' / ' + games.length;
    el('small').textContent = 'Shift ' + meta.get(game.id)?.shift + '   /   ' + game.instrumentCode;
    el('h2').textContent = game.title;
    const notes = reviewNotes[game.id as InstrumentCopyId];
    paragraphs.forEach((p, j) => { p.textContent = notes[j]; });
    images[0].src = frame(game.id, 'after');
    images[1].src = frame(game.id, 'before');
    el('.mgr-body').scrollTop = 0;
    el('section').scrollTop = 0;
    thumbnails.forEach((btn, j) => btn.setAttribute('aria-current', String(index === j)));
    thumbnails[index].scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }
  function reveal(n: number) {
    range.value = String(n);
    dialog.style.setProperty('--review-split', n + '%');
    el('.mgr-handle').hidden = n === 0 || n === 100;
    el('.mgr-tag-before').hidden = n === 0;
    el('.mgr-tag-after').hidden = n === 100;
    dialog.querySelectorAll<HTMLButtonElement>('[data-at]').forEach(b =>
      b.setAttribute('aria-pressed', String(n === Number(b.dataset.at))));
  }
  range.oninput = () => reveal(range.valueAsNumber);
  dialog.querySelectorAll<HTMLButtonElement>('[data-at]').forEach(b => b.onclick = () => reveal(Number(b.dataset.at)));
  select.onchange = () => render(select.selectedIndex);
  el('[data-next]').onclick = () => render(index + 1);
  el('[data-prev]').onclick = () => render(index - 1);
  el('[data-close]').onclick = () => dialog.close();
  el('[data-play]').onclick = () => { dialog.close(); play(games[index].id, false); };
  el('[data-last]').onclick = () => { dialog.close(); play(games[index].id, true); };
  dialog.onkeydown = e => {
    e.stopPropagation();
    if (e.target === range || e.target === select) return;
    if (e.key === 'ArrowLeft') render(index - 1);
    if (e.key === 'ArrowRight') render(index + 1);
  };
  dialog.onclick = e => {
    if (e.target === dialog) { dialog.close(); return; }
    if (e.detail && (e.target as Element).closest('[data-prev], [data-next], [data-at], footer button')) {
      dialog.focus({ preventScroll: true });
    }
  };
  dialog.onclose = () => {
    hold();
    window.setTimeout(() => {
      if (!dialog.open && document.activeElement instanceof HTMLButtonElement && document.activeElement.id === 'mgs-review-btn') {
        document.activeElement.blur();
      }
    }, 0);
  };
  return {
    active: () => dialog.open,
    close: () => { if (dialog.open) dialog.close(); },
    open(id: string) {
      dialog.showModal();
      dialog.focus({ preventScroll: true });
      hold();
      render(Math.max(0, games.findIndex(g => g.id === id)));
      reveal(35);
    },
  };
}
