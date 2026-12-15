import { INNER_TEMPLE_ELEMENTS } from './elementsInner';
import { OUTER_TEMPLE_ELEMENTS } from './elementsOuter';
import type { TempleElementSpec } from './types';

// ---------------------------------------------------------------------------
// Complete Verse-Linked Element Registry (Ezekiel 40–48)
// ---------------------------------------------------------------------------
export const TEMPLE_ELEMENTS: TempleElementSpec[] = [
  ...OUTER_TEMPLE_ELEMENTS,
  ...INNER_TEMPLE_ELEMENTS,
];

/** Look up a temple element specification by id. */
export function getElementById(id: string | null): TempleElementSpec | undefined {
  if (!id) return undefined;
  return TEMPLE_ELEMENTS.find((el) => el.id === id);
}
