import { expect, it } from 'vitest';
import { directions, tourDirection } from '../../src/studio/minigames/views/instrumentVariants';

it.each(directions)('opens the %s direction across the tour', key => {
  expect(tourDirection('?dev=1&area=minigames&detail=' + key)).toBe(key);
});

it('supports shared tour links without interpreting retired look names as a direction', () => {
  expect(tourDirection('?detail=1')).toBe('field');
  expect(tourDirection('?detail=glass')).toBeUndefined();
  expect(tourDirection('?dev=1')).toBeUndefined();
});
