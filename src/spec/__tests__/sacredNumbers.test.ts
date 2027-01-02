import { afterEach, describe, expect, it } from 'vitest';
import { parseVerseKey } from '../../bible/chapterIndex';
import { useTempleStore } from '../../store/useTempleStore';
import {
  ALTAR_TIERS,
  COMPLEX_SIZE,
  CORNER_KITCHENS,
  INNER_COURT_BOUNDS,
  MIGRASH_STRIP,
  OUTER_CHAMBERS,
  OUTER_WALL_THICKNESS,
  PRIESTS_BLOCKS,
  REED_PRECINCT_SIZE,
  WESTERN_BUILDING_SPEC,
  Y_TEMPLE,
} from '../constants';
import { GATE_PLACEMENTS, GATE_SPEC } from '../gates';
import {
  getSacredNumberById,
  getSacredNumbersByCategory,
  getSacredNumbersForChapter,
  getSacredNumbersForElement,
  SACRED_NUMBERS,
  verifySacredNumbersArithmetic,
} from '../sacredNumbers';
import { SANCTUARY_SPEC } from '../sanctuary';
import { TEMPLE_ELEMENTS } from '../templeSpec';

describe('sacredNumbers catalog', () => {
  afterEach(() => {
    useTempleStore.setState({
      selectedElementId: null,
      highlightedElementIds: [],
      activeSacredNumberId: null,
      scriptureChapter: 40,
      activeVerseKey: '40:1',
      focusRequest: null,
      viewMode: 'orbit',
      inspectorTab: 'zones',
      tourActive: false,
      tourCameraFollow: true,
    });
  });
  it('defines 20 unique entries spanning all 4 categories with bilingual metadata', () => {
    expect(SACRED_NUMBERS).toHaveLength(20);
    const ids = new Set(SACRED_NUMBERS.map((e) => e.id));
    expect(ids.size).toBe(20);

    const categories = new Set(SACRED_NUMBERS.map((e) => e.category));
    expect(categories).toEqual(new Set(['dimensions', 'counts', 'elevations', 'proportions']));

    for (const entry of SACRED_NUMBERS) {
      expect(entry.label.en.trim().length).toBeGreaterThan(0);
      expect(entry.label.ko.trim().length).toBeGreaterThan(0);
      expect(entry.description.en.trim().length).toBeGreaterThan(0);
      expect(entry.description.ko.trim().length).toBeGreaterThan(0);
      expect(entry.verses.en.trim().length).toBeGreaterThan(0);
      expect(entry.verses.ko.trim().length).toBeGreaterThan(0);
      expect(entry.formula.trim().length).toBeGreaterThan(0);
    }
  });

  it('reconciles every modeled measurement cleanly against temple constants', () => {
    expect(verifySacredNumbersArithmetic()).toEqual({ ok: true, errors: [] });

    expect(getSacredNumberById('measuring-reed')?.value).toBe(OUTER_WALL_THICKNESS);
    expect(getSacredNumberById('temple-square-500')?.value).toBe(COMPLEX_SIZE);
    expect(getSacredNumberById('dual-scale-reed-precinct')?.value).toBe(REED_PRECINCT_SIZE);
    expect(getSacredNumberById('migrash-open-strip')?.value).toBe(MIGRASH_STRIP);
    expect(getSacredNumberById('ascent-25-steps')?.secondaryValue).toBe(Y_TEMPLE);
    expect(getSacredNumberById('gatehouse-50x25')?.value).toBe(GATE_SPEC.length);
    expect(getSacredNumberById('gatehouse-50x25')?.secondaryValue).toBe(GATE_SPEC.width);
    expect(getSacredNumberById('gatehouse-50x25')?.elementIds).toHaveLength(GATE_PLACEMENTS.length);
    expect(getSacredNumberById('outer-court-30-chambers')?.value).toBe(OUTER_CHAMBERS.length);
    expect(getSacredNumberById('inner-court-100x100')?.value).toBe(
      INNER_COURT_BOUNDS.maxX - INNER_COURT_BOUNDS.minX,
    );
    expect(getSacredNumberById('altar-tiers-18-to-12')?.value).toBe(
      ALTAR_TIERS.reduce((sum, t) => sum + t.height, 0),
    );
    expect(getSacredNumberById('side-chambers-90')?.value).toBe(
      SANCTUARY_SPEC.sideChamberCountPerFloor * 3,
    );
    expect(getSacredNumberById('western-building-80x100')?.value).toBe(
      WESTERN_BUILDING_SPEC.exteriorBounds.maxX - WESTERN_BUILDING_SPEC.exteriorBounds.minX,
    );
    expect(getSacredNumberById('priests-blocks-100x50')?.value).toBe(
      PRIESTS_BLOCKS.north.maxX - PRIESTS_BLOCKS.north.minX,
    );
    expect(getSacredNumberById('corner-kitchens-4x40x30')?.value).toBe(CORNER_KITCHENS.length);
  });

  it('links valid verse keys, TEMPLE_ELEMENTS IDs, and finite camera vectors', () => {
    const validElementIds = new Set(TEMPLE_ELEMENTS.map((el) => el.id));

    for (const entry of SACRED_NUMBERS) {
      const parsed = parseVerseKey(entry.anchorVerseKey);
      expect(parsed).not.toBeNull();
      expect(parsed?.chapter).toBe(entry.chapter);

      expect(entry.elementIds.length).toBeGreaterThan(0);
      for (const id of entry.elementIds) {
        expect(validElementIds.has(id)).toBe(true);
      }

      for (const n of [...entry.cameraTarget, ...entry.cameraOffset]) {
        expect(Number.isFinite(n)).toBe(true);
      }
    }
  });

  it('supports lookup by id, category, element, and chapter', () => {
    expect(getSacredNumberById('nonexistent')).toBeUndefined();
    expect(getSacredNumbersByCategory('all')).toHaveLength(20);
    expect(getSacredNumbersByCategory('counts').length).toBe(5);
    expect(getSacredNumbersByCategory('elevations').length).toBe(3);

    const altarEntries = getSacredNumbersForElement('altar-burnt-offering');
    expect(altarEntries.some((e) => e.id === 'altar-tiers-18-to-12')).toBe(true);

    const ch48Entries = getSacredNumbersForChapter(48);
    expect(ch48Entries.map((e) => e.id)).toEqual([
      'sacred-oblation-25000',
      'new-city-4500-12-gates',
    ]);
  });

  it('spotlights multi-zone sacred numbers and clears highlights on single selection', () => {
    useTempleStore.getState().focusSacredNumber('gatehouse-50x25');
    let state = useTempleStore.getState();
    expect(state.activeSacredNumberId).toBe('gatehouse-50x25');
    expect(state.highlightedElementIds).toHaveLength(6);
    expect(state.selectedElementId).toBe('gate-outer-east');
    expect(state.scriptureChapter).toBe(40);
    expect(state.activeVerseKey).toBe('40:15');
    expect(state.focusRequest?.nonce).toBe(1);

    useTempleStore.getState().clearHighlightedElements();
    state = useTempleStore.getState();
    expect(state.highlightedElementIds).toEqual([]);
    expect(state.activeSacredNumberId).toBeNull();

    useTempleStore.getState().focusSacredNumber('sanctuary-100x50');
    expect(useTempleStore.getState().highlightedElementIds).toHaveLength(3);
    useTempleStore.getState().selectElement('altar-burnt-offering');
    state = useTempleStore.getState();
    expect(state.highlightedElementIds).toEqual([]);
    expect(state.activeSacredNumberId).toBeNull();
  });
});
