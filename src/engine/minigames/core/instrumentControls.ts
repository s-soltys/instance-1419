import { isFormField } from '../../../shared/formField';

export interface PointerLocalEvent {
  x: number;
  y: number;
  w: number;
  h: number;
  nx: number;
  ny: number;
  button: number;
  pointerId: number;
  pointerType: string;
  original: PointerEvent;
}

interface InstrumentControls {
  enabled(): boolean;
  canPinch(): boolean;
  down(event: PointerLocalEvent): void;
  move(event: PointerLocalEvent): void;
  up(event: PointerLocalEvent): void;
  cancel(event: PointerLocalEvent): void;
  wheel(event: WheelEvent): boolean;
  keyDown(event: KeyboardEvent): void;
  keyUp(event: KeyboardEvent): void;
  resize(): void;
}

/** One owner per drag. Only an explicit pinch gesture may admit another touch. */
export function bindInstrumentControls(canvas: HTMLCanvasElement, control: InstrumentControls) {
  const pointers = new Map<number, PointerEvent>();
  const keys = new Map<string, KeyboardEvent>();
  let rect = canvas.getBoundingClientRect();
  const refresh = () => { rect = canvas.getBoundingClientRect(); };
  const local = (event: PointerEvent): PointerLocalEvent => {
    const rw = rect.width || canvas.clientWidth || window.innerWidth || 1;
    const rh = rect.height || canvas.clientHeight || window.innerHeight || 1;
    const w = canvas.clientWidth || rw;
    const h = canvas.clientHeight || rh;
    const x = ((event.clientX - rect.left) / rw) * w;
    const y = ((event.clientY - rect.top) / rh) * h;
    return {
      x, y, w, h,
      nx: Math.max(-1, Math.min(1, x / w * 2 - 1)),
      ny: Math.max(-1, Math.min(1, y / h * 2 - 1)),
      pointerId: event.pointerId, pointerType: event.pointerType || 'mouse',
      button: event.button, original: event,
    };
  };

  function down(e: PointerEvent) {
    if (!control.enabled()) return;
    if (pointers.has(e.pointerId)) cancel(e);
    if (pointers.size && !(pointers.size === 1 && control.canPinch() &&
        e.pointerType === 'touch' && pointers.values().next().value?.pointerType === 'touch')) return;
    refresh();
    pointers.set(e.pointerId, e);
    try { canvas.setPointerCapture?.(e.pointerId); } catch { /* detached canvas */ }
    control.down(local(e));
  }

  function move(e: PointerEvent) {
    if (!control.enabled()) return;
    if (pointers.has(e.pointerId)) pointers.set(e.pointerId, e);
    else if (pointers.size || e.pointerType === 'touch' || (e.target !== canvas && e.target !== window)) return;
    control.move(local(e));
  }

  function release(e: PointerEvent, cancelled: boolean) {
    if (!pointers.delete(e.pointerId)) return;
    if (canvas.hasPointerCapture?.(e.pointerId)) canvas.releasePointerCapture(e.pointerId);
    if (cancelled || !control.enabled()) control.cancel(local(e));
    else control.up(local(e));
  }
  const up = (e: PointerEvent) => release(e, false);
  const cancel = (e: PointerEvent) => release(e, true);
  function wheel(e: WheelEvent) {
    if (control.enabled() && control.wheel(e)) e.preventDefault();
  }
  function keyDown(e: KeyboardEvent) {
    if (!control.enabled() || isFormField(e.target) || e.defaultPrevented || e.isComposing) return;
    keys.set(e.code || e.key, e);
    control.keyDown(e);
  }
  function keyUp(e: KeyboardEvent) {
    if (keys.delete(e.code || e.key)) control.keyUp(e);
  }
  function reset() {
    for (const e of pointers.values()) cancel(e);
    for (const e of keys.values()) control.keyUp(e);
    keys.clear();
  }

  const controller = new AbortController();
  const { signal } = controller;
  canvas.addEventListener('pointerdown', down, { signal });
  canvas.addEventListener('lostpointercapture', cancel, { signal });
  canvas.addEventListener('wheel', wheel, { passive: false, signal });
  window.addEventListener('pointermove', move, { signal });
  window.addEventListener('pointerup', up, { signal });
  window.addEventListener('pointercancel', cancel, { signal });
  window.addEventListener('keydown', keyDown, { signal });
  window.addEventListener('keyup', keyUp, { signal });
  window.addEventListener('blur', reset, { signal });
  window.addEventListener('resize', control.resize, { signal });
  return { refresh, reset, destroy: () => { controller.abort(); reset(); } };
}
