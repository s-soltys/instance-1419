import type { OpticalDetail } from '../../../engine/minigames/types';

export const directions = ['field', 'exposure', 'analysis'] as const;
export type Direction = typeof directions[number];
export type InstrumentVariants = Record<Direction, {
  name: string;
  summary: string;
  draw: OpticalDetail;
}>;

export function isDirection(key: string): key is Direction {
  return directions.some(direction => direction === key);
}
