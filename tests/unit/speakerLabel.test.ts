import { describe, expect, it } from 'vitest';
import { characters } from '../../src/content';
import { speakerLabel } from '../../src/ui/kit/dialogueText';

// Daily pitch 2026-12-15 "spouse-label", option C: the tag follows the warmth ceiling.
describe('speakerLabel', () => {
  const spouse = characters.phantom_spouse;

  it('reads as a person while warm and as a file entry once cold', () => {
    expect(speakerLabel(spouse, 90)).toBe('SPOUSE');
    expect(speakerLabel(spouse, 72)).toBe('SPOUSE');
    expect(speakerLabel(spouse, 54)).toBe('SPOUSE_01');
    expect(speakerLabel(spouse, 36)).toBe('SPOUSE_01');
    expect(speakerLabel(spouse, 18)).toBe('[RELATION:SPOUSE_01]');
  });

  it('never shows a proper name: every tier keeps the relation word', () => {
    for (const t of spouse.warmthLabels ?? []) expect(t.label).toMatch(/^SPOUSE/);
  });

  it('leaves characters without tiers unchanged', () => {
    expect(speakerLabel(characters.overseer, 18)).toBe(characters.overseer.displayName);
  });
});
