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

export const directionInfo = {
  field: { badge: 'A', label: 'Physical field' },
  exposure: { badge: 'B', label: 'Time exposure' },
  analysis: { badge: 'C', label: 'Signal analysis' },
} satisfies Record<Direction, { badge: string; label: string }>;

/** Keep previously shared ?detail=1 links useful without reviving retired saved decisions. */
export function tourDirection(search: string): Direction | undefined {
  const params = new URLSearchParams(search);
  const choice = params.get('detail') ?? '';
  if (choice === '1') return 'field';
  return isDirection(choice) ? choice : undefined;
}
