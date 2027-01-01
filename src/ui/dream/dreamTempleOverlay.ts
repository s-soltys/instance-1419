import * as THREE from 'three';
import { clamp } from '../../shared/math';
import type { DreamTempleRenderer } from './DreamTempleRenderer';
import type { DreamLandmarkId } from './cloudTempleWorld';

export interface TempleRoomBinding {
  personaId: string;
  roomLabel: string;
  objectCue: string;
  imageKey: string;
  isVisited: boolean;
  isPruned: boolean;
  worldPos: THREE.Vector3;
}

export interface TempleEchoBinding {
  flashId: string;
  title: string;
  sensoryTag: string;
  whisper: string;
  worldPos: THREE.Vector3;
}

export interface TempleHitResult {
  kind: 'persona' | 'wake' | 'echo';
  id: string;
}

const PERSONA_SHRINE_ORDER: Readonly<Record<string, DreamLandmarkId>> = {
  phantom_spouse: 'kitchen',
  phantom_younger_self: 'mirror',
  phantom_parent: 'bedside',
};

const FALLBACK_SHRINE_IDS: readonly DreamLandmarkId[] = ['kitchen', 'mirror', 'bedside'];
const EXTRA_ALCOVE_POSITIONS: ReadonlyArray<THREE.Vector3> = [
  new THREE.Vector3(10.5, 2.35, -10.5),
  new THREE.Vector3(-10.5, 2.35, -10.5),
  new THREE.Vector3(10.5, 2.35, 10.5),
  new THREE.Vector3(-10.5, 2.35, 10.5),
];

export function mapRoomsToShrines(
  renderer: DreamTempleRenderer,
  rooms: ReadonlyArray<{
    personaId: string;
    roomLabel: string;
    objectCue: string;
    imageKey: string;
    isVisited: boolean;
    isPruned: boolean;
  }>
): TempleRoomBinding[] {
  const landmarkMap = new Map(renderer.getLandmarks().map((l) => [l.id, l]));
  const usedShrines = new Set<DreamLandmarkId>();
  const out: TempleRoomBinding[] = [];
  let extraIdx = 0;

  for (const room of rooms) {
    let targetId = PERSONA_SHRINE_ORDER[room.personaId];
    if (!targetId || usedShrines.has(targetId)) {
      targetId = FALLBACK_SHRINE_IDS.find((id) => !usedShrines.has(id)) ?? 'kitchen';
    }
    let worldPos: THREE.Vector3;
    if (!usedShrines.has(targetId)) {
      usedShrines.add(targetId);
      const lm = landmarkMap.get(targetId);
      worldPos = lm ? lm.lookAt.clone().add(new THREE.Vector3(0, 1.35, 0)) : new THREE.Vector3(0, 2.5, -16);
    } else {
      worldPos = EXTRA_ALCOVE_POSITIONS[extraIdx % EXTRA_ALCOVE_POSITIONS.length].clone();
      extraIdx++;
    }
    out.push({ ...room, worldPos });
  }
  return out;
}

export function mapFlashesToEchoes(
  renderer: DreamTempleRenderer,
  flashes: ReadonlyArray<{ id: string; title: string; sensoryTag: string; whisper: string }>
): TempleEchoBinding[] {
  const orbs = renderer.getEchoes();
  return flashes.slice(0, orbs.length).map((fl, i) => ({
    flashId: fl.id,
    title: fl.title,
    sensoryTag: fl.sensoryTag,
    whisper: fl.whisper,
    worldPos: orbs[i].position.clone().add(new THREE.Vector3(0, 0.55, 0)),
  }));
}

interface ProjectedRect {
  kind: 'persona' | 'wake' | 'echo';
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  cx: number;
  cy: number;
}

/**
 * Projects clean, minimal Zeiss-glass memory plaques, echo orb hints, and the Wake Threshold
 * doorway marker above the 3D DreamTempleRenderer without obscuring the temple vista.
 */
export class DreamTempleOverlay {
  private rects: ProjectedRect[] = [];

  hitTest(px: number, py: number): TempleHitResult | null {
    for (let i = this.rects.length - 1; i >= 0; i--) {
      const r = this.rects[i];
      if (px >= r.x && px <= r.x + r.w && py >= r.y && py <= r.y + r.h) {
        return { kind: r.kind, id: r.id };
      }
    }
    return null;
  }

  render(
    ctx: CanvasRenderingContext2D,
    renderer: DreamTempleRenderer,
    rooms: readonly TempleRoomBinding[],
    echoes: readonly TempleEchoBinding[],
    wakeUnlocked: boolean,
    opts: {
      width: number;
      height: number;
      pointerX: number;
      pointerY: number;
      pointerActive: boolean;
      elapsed: number;
      getImage: (key: string) => HTMLImageElement | null;
      enterPrompt: string;
      visitedTag: string;
      wakeLabel: string;
      wakeCue: string;
    }
  ): string {
    this.rects = [];
    const { width, height, pointerX, pointerY, pointerActive } = opts;
    const px = pointerX * width;
    const py = pointerY * height;
    let hoveredKey = '';

    // 1. Floating Memory Echo orbs
    for (const echo of echoes) {
      const pt = renderer.projectWorldPoint(echo.worldPos);
      if (!pt.visible || pt.dist > 28 || pt.x < 40 || pt.x > width - 40 || pt.y < 52 || pt.y > height - 48) continue;
      const distAlpha = clamp(1 - (pt.dist - 6) / 22, 0.25, 0.85);
      const isHover = pointerActive && Math.hypot(px - pt.x, py - pt.y) < 38;
      if (isHover) hoveredKey = `echo:${echo.flashId}`;

      ctx.save();
      ctx.globalAlpha = isHover ? 1 : distAlpha;
      ctx.textAlign = 'center';
      ctx.font = '500 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.fillStyle = isHover ? 'rgba(255, 232, 186, 0.98)' : 'rgba(220, 234, 248, 0.72)';
      ctx.fillText(echo.title.toUpperCase(), pt.x, pt.y);
      ctx.restore();

      this.rects.push({
        kind: 'echo',
        id: echo.flashId,
        x: pt.x - 52,
        y: pt.y - 24,
        w: 104,
        h: 40,
        cx: pt.x,
        cy: pt.y,
      });
    }

    // 2. Active Persona Shrine Plaques
    for (const room of rooms) {
      if (room.isPruned) continue;
      const pt = renderer.projectWorldPoint(room.worldPos);
      if (!pt.visible || pt.x < -90 || pt.x > width + 90 || pt.y < 40 || pt.y > height - 36) continue;
      const cx = clamp(pt.x, 128, width - 128);
      const cy = clamp(pt.y, 82, height - 92);
      const cardW = 212;
      const cardH = 54;
      const rx = cx - cardW * 0.5;
      const ry = cy - cardH * 0.5;
      const isHover = pointerActive && px >= rx && px <= rx + cardW && py >= ry && py <= ry + cardH;
      if (isHover) hoveredKey = `room:${room.personaId}`;

      const alpha = isHover ? 0.98 : clamp(1.02 - (pt.dist - 10) / 36, 0.42, 0.88);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = isHover ? 'rgba(12, 18, 30, 0.86)' : 'rgba(8, 12, 22, 0.66)';
      ctx.strokeStyle = room.isVisited
        ? 'rgba(160, 206, 234, 0.36)'
        : isHover
          ? 'rgba(244, 200, 126, 0.88)'
          : 'rgba(235, 192, 122, 0.48)';
      ctx.lineWidth = isHover ? 1.25 : 0.9;
      ctx.beginPath();
      ctx.roundRect(rx, ry, cardW, cardH, 8);
      ctx.fill();
      ctx.stroke();

      const img = opts.getImage(room.imageKey);
      const textX = img ? rx + 52 : rx + 12;
      if (img) {
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(rx + 8, ry + 8, 36, 38, 5);
        ctx.clip();
        ctx.drawImage(img, rx + 8, ry + 8, 36, 38);
        ctx.restore();
      }

      ctx.textAlign = 'left';
      ctx.font = '600 9px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.fillStyle = room.isVisited ? 'rgba(168, 212, 238, 0.82)' : 'rgba(244, 202, 134, 0.94)';
      ctx.fillText(
        (room.isVisited ? `${opts.visitedTag} · ` : '') + room.roomLabel.slice(0, 22),
        textX,
        ry + 20
      );

      ctx.font = '11.5px Georgia, "Times New Roman", serif';
      ctx.fillStyle = 'rgba(242, 236, 224, 0.95)';
      ctx.fillText(room.objectCue.slice(0, 26), textX, ry + 36);

      if (isHover) {
        ctx.font = '500 8.5px ui-monospace, SFMono-Regular, Menlo, monospace';
        ctx.fillStyle = 'rgba(255, 224, 166, 0.92)';
        ctx.fillText(opts.enterPrompt, textX, ry + 48);
      }
      ctx.restore();

      this.rects.push({ kind: 'persona', id: room.personaId, x: rx, y: ry, w: cardW, h: cardH, cx, cy });
    }

    // 3. Wake Threshold doorway marker once required rooms are visited
    if (wakeUnlocked) {
      const wakeLm = renderer.getLandmarks().find((l) => l.id === 'threshold');
      if (wakeLm) {
        const pt = renderer.projectWorldPoint(wakeLm.lookAt.clone().add(new THREE.Vector3(0, 1.5, 0)));
        if (pt.visible && pt.x > 60 && pt.x < width - 60 && pt.y > 50 && pt.y < height - 50) {
          const cx = clamp(pt.x, 120, width - 120);
          const cy = clamp(pt.y, 76, height - 80);
          const w = 188;
          const h = 44;
          const rx = cx - w * 0.5;
          const ry = cy - h * 0.5;
          const isHover = pointerActive && px >= rx && px <= rx + w && py >= ry && py <= ry + h;
          if (isHover) hoveredKey = 'wake:threshold';
          const pulse = 0.8 + 0.2 * Math.sin(opts.elapsed * 1.8);

          ctx.save();
          ctx.globalAlpha = isHover ? 1 : 0.84 * pulse;
          ctx.fillStyle = isHover ? 'rgba(18, 28, 44, 0.86)' : 'rgba(10, 18, 30, 0.68)';
          ctx.strokeStyle = isHover ? 'rgba(210, 240, 255, 0.92)' : 'rgba(164, 218, 248, 0.54)';
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.roundRect(rx, ry, w, h, 8);
          ctx.fill();
          ctx.stroke();

          ctx.textAlign = 'center';
          ctx.font = '600 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
          ctx.fillStyle = 'rgba(220, 242, 255, 0.96)';
          ctx.fillText(opts.wakeLabel.slice(0, 28), cx, ry + 19);
          ctx.font = '500 8.5px ui-monospace, SFMono-Regular, Menlo, monospace';
          ctx.fillStyle = 'rgba(168, 218, 244, 0.86)';
          ctx.fillText(opts.wakeCue.toUpperCase(), cx, ry + 33);
          ctx.restore();

          this.rects.push({ kind: 'wake', id: 'threshold', x: rx, y: ry, w, h, cx, cy });
        }
      }
    }

    return hoveredKey;
  }
}
