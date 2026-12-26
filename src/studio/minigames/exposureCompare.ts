import type { TargetShowcaseScene } from '../../engine/TargetShowcaseScene';

/** A single frozen composite, so comparison never runs a second simulation or sound bus. */
export function bindComparison(root: HTMLElement, showcase: TargetShowcaseScene) {
  const wipe = root.querySelector<HTMLElement>('#mgs-wipe')!;
  const divider = root.querySelector<HTMLElement>('#mgs-divider')!;
  const caption = root.querySelector<HTMLElement>('#mgs-reference')!;
  const button = root.querySelector<HTMLButtonElement>('#mgs-compare')!;
  const canvas = wipe.querySelector('canvas')!;
  let ratio = 50;
  function setRatio(value: number) {
    ratio = Math.min(99, Math.max(1, value));
    wipe.style.setProperty('--split', ratio + '%');
    divider.setAttribute('aria-valuenow', String(Math.round(ratio)));
  }
  function position(e: PointerEvent) {
    const rect = wipe.getBoundingClientRect();
    setRatio((e.clientX - rect.x) * 100 / Math.max(1, rect.width));
  }
  divider.addEventListener('pointerdown', e => {
    divider.setPointerCapture(e.pointerId);
    position(e);
  });
  divider.addEventListener('pointermove', e => {
    if (divider.hasPointerCapture(e.pointerId)) position(e);
  });
  divider.addEventListener('keydown', e => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    e.stopPropagation();
    setRatio(ratio + (e.key === 'ArrowLeft' ? -2 : 2));
  });

  function show(visible: boolean) {
    wipe.hidden = !visible;
    button.setAttribute('aria-pressed', String(visible));
    button.textContent = visible ? 'End split' : 'Compare';
    if (!visible) canvas.width = canvas.height = 1;
  }
  return {
    active: () => !wipe.hidden,
    close: () => show(false),
    capture(label: string) {
      const field = root.querySelector<HTMLCanvasElement>('#minigame-mount canvas');
      if (!field) return false;
      const ctx = canvas.getContext('2d');
      if (!ctx) return false;
      canvas.width = field.width;
      canvas.height = field.height;
      const background = showcase.renderForCapture();
      if (background) ctx.drawImage(background, 0, 0, canvas.width, canvas.height);
      ctx.drawImage(field, 0, 0);
      caption.textContent = label;
      show(true);
      setRatio(50);
      return true;
    },
  };
}
