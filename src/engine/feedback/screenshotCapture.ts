import type { FeedbackScreenshotResult } from './types';

interface ParentCanvasSnapshot {
  childIdx: number;
  dataUrl: string;
}

function isElementVisiblyRendered(el: HTMLElement): boolean {
  if (el.classList.contains('hidden')) return false;
  let cur: HTMLElement | null = el;
  while (cur) {
    const style = window.getComputedStyle(cur);
    if (style.display === 'none' || style.visibility === 'hidden' || Number(style.opacity) === 0) {
      return false;
    }
    cur = cur.parentElement;
  }
  const rect = el.getBoundingClientRect();
  return rect.width > 0 && rect.height > 0;
}

/**
 * Computes the child index among element children that survive modern-screenshot's
 * `appendChildNode` (which skips `<style>` and `<script>` elements).
 */
function getClonedChildIndex(parent: Element, target: Element): number {
  let idx = 0;
  for (let i = 0; i < parent.children.length; i++) {
    const child = parent.children[i];
    if (child === target) return idx;
    const tag = child.tagName.toLowerCase();
    if (tag === 'style' || tag === 'script') continue;
    idx++;
  }
  return -1;
}

function replaceClonedCanvases(
  clonedRoot: Node,
  parentSnapshots: Map<string, ParentCanvasSnapshot[]>
): void {
  if (!(clonedRoot instanceof Element)) return;
  const parents: Element[] = [];
  if (clonedRoot.hasAttribute('data-fb-shot-parent')) {
    parents.push(clonedRoot);
  }
  clonedRoot.querySelectorAll('[data-fb-shot-parent]').forEach((el) => parents.push(el));

  for (const clonedParent of parents) {
    const parentKey = clonedParent.getAttribute('data-fb-shot-parent');
    clonedParent.removeAttribute('data-fb-shot-parent');
    if (!parentKey) continue;
    const items = parentSnapshots.get(parentKey);
    if (!items) continue;

    for (const { childIdx, dataUrl } of items) {
      const target = clonedParent.children[childIdx];
      if (!target) continue;

      if (target instanceof HTMLImageElement) {
        target.src = dataUrl;
        target.style.objectFit = 'fill';
      } else if (target instanceof HTMLCanvasElement && target.parentNode) {
        const img = target.ownerDocument.createElement('img');
        img.src = dataUrl;
        img.className = target.className;
        img.setAttribute('style', target.getAttribute('style') ?? '');
        img.style.display = 'block';
        img.style.width = target.style.width || '100%';
        img.style.height = target.style.height || '100%';
        img.style.objectFit = 'fill';
        if (target.width > 0) img.width = target.width;
        if (target.height > 0) img.height = target.height;
        target.parentNode.replaceChild(img, target);
      }
    }
  }
}

async function fallbackLargestCanvasBlob(
  largestCanvas: HTMLCanvasElement | null,
  dataUrl: string | undefined
): Promise<FeedbackScreenshotResult | null> {
  if (!largestCanvas || !dataUrl) return null;
  try {
    const img = new Image();
    img.src = dataUrl;
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error('Image decode failed'));
    });
    const outCanvas = document.createElement('canvas');
    outCanvas.width = Math.max(1, img.naturalWidth || largestCanvas.width || 1280);
    outCanvas.height = Math.max(1, img.naturalHeight || largestCanvas.height || 720);
    const ctx = outCanvas.getContext('2d');
    if (!ctx) return null;
    ctx.fillStyle = '#020306';
    ctx.fillRect(0, 0, outCanvas.width, outCanvas.height);
    ctx.drawImage(img, 0, 0, outCanvas.width, outCanvas.height);
    const blob = await new Promise<Blob | null>((resolve) => outCanvas.toBlob(resolve, 'image/png'));
    if (!blob || blob.size === 0) return null;
    return {
      blob,
      mime: 'image/png',
      width: outCanvas.width,
      height: outCanvas.height,
    };
  } catch {
    return null;
  }
}

/**
 * Captures a composite PNG screenshot of `.stage` (WebGL renderers + 2D canvases + DOM HUD/dialogue)
 * without keeping `preserveDrawingBuffer: true` enabled during normal gameplay.
 */
export async function captureStageScreenshot(
  stageEl: HTMLElement,
  forceRenderers: Array<() => HTMLCanvasElement | null>
): Promise<FeedbackScreenshotResult | null> {
  for (const force of forceRenderers) {
    try {
      force();
    } catch {
      // Non-fatal renderer hook guard
    }
  }

  const parentSnapshots = new Map<string, ParentCanvasSnapshot[]>();
  const parentKeyByElement = new WeakMap<Element, string>();
  const taggedParents: Element[] = [];
  let parentSeq = 0;
  let largestCanvas: HTMLCanvasElement | null = null;
  let largestDataUrl: string | undefined;
  let largestArea = 0;

  try {
    const liveCanvases = Array.from(stageEl.querySelectorAll<HTMLCanvasElement>('canvas'));
    for (const canvas of liveCanvases) {
      if (canvas.width <= 0 || canvas.height <= 0 || !isElementVisiblyRendered(canvas)) {
        continue;
      }
      const parent = canvas.parentElement;
      if (!parent) continue;
      const childIdx = getClonedChildIndex(parent, canvas);
      if (childIdx < 0) continue;

      try {
        const dataUrl = canvas.toDataURL('image/png');
        if (!dataUrl || dataUrl === 'data:,') continue;

        let parentKey = parentKeyByElement.get(parent);
        if (!parentKey) {
          parentKey = `fb-p-${parentSeq++}`;
          parentKeyByElement.set(parent, parentKey);
          parent.setAttribute('data-fb-shot-parent', parentKey);
          taggedParents.push(parent);
          parentSnapshots.set(parentKey, []);
        }
        parentSnapshots.get(parentKey)!.push({ childIdx, dataUrl });

        const rect = canvas.getBoundingClientRect();
        const area = rect.width * rect.height;
        if (area >= largestArea) {
          largestArea = area;
          largestCanvas = canvas;
          largestDataUrl = dataUrl;
        }
      } catch {
        // Ignore tainted or uninitialized canvases
      }
    }

    const stageRect = stageEl.getBoundingClientRect();
    const cssWidth = Math.max(1, Math.round(stageRect.width || window.innerWidth || 1280));
    const cssHeight = Math.max(1, Math.round(stageRect.height || window.innerHeight || 720));
    const scale = Math.max(0.5, Math.min(window.devicePixelRatio || 1, 1280 / cssWidth, 1.5));

    try {
      // Loaded on first capture so the library stays out of the main bundle.
      const { domToBlob } = await import('modern-screenshot');
      const blob = await domToBlob(stageEl, {
        type: 'image/png',
        scale,
        backgroundColor: '#020306',
        onCloneNode: (cloned) => replaceClonedCanvases(cloned, parentSnapshots),
      });
      if (blob && blob.size > 0) {
        return {
          blob,
          mime: blob.type || 'image/png',
          width: Math.round(cssWidth * scale),
          height: Math.round(cssHeight * scale),
        };
      }
    } catch {
      // Fall back to largest canvas snapshot below
    }

    return await fallbackLargestCanvasBlob(largestCanvas, largestDataUrl);
  } finally {
    for (const parent of taggedParents) {
      parent.removeAttribute('data-fb-shot-parent');
    }
  }
}
