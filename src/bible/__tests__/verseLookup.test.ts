import { afterEach, describe, expect, it } from 'vitest';
import { TEMPLE_ELEMENTS } from '../../spec/templeSpec';
import { useTempleStore } from '../../store/useTempleStore';
import {
  filterChapterVersesByQuery,
  getPrimaryElementForChapter,
  resolveActiveTranslation,
  resolveElementToScripture,
  resolveVerseToElements,
} from '../verseLookup';

describe('verseLookup & store sync', () => {
  afterEach(() => {
    useTempleStore.setState({
      lang: 'en',
      viewMode: 'orbit',
      selectedElementId: null,
      inspectorOpen: true,
      inspectorTab: 'zones',
      scriptureChapter: 40,
      activeVerseKey: '40:1',
      scriptureTranslation: null,
      focusRequest: null,
      tourActive: false,
      tourCameraFollow: true,
    });
  });

  it('resolves canonical verses to expected primary elements', () => {
    expect(resolveVerseToElements(40, 5).primaryElementId).toBe('outer-wall');
    expect(resolveVerseToElements(47, 1).primaryElementId).toBe('temple-river');
    expect(resolveVerseToElements(48, 1).primaryElementId).toBeNull();
    expect(resolveVerseToElements(48, 1).elementIds).toEqual([]);
  });

  it('resolves all 18 TEMPLE_ELEMENTS bidirectionally and returns null for unknown IDs', () => {
    expect(resolveElementToScripture('does-not-exist')).toBeNull();

    for (const el of TEMPLE_ELEMENTS) {
      const anchor = resolveElementToScripture(el.id);
      expect(anchor).not.toBeNull();
      if (!anchor) continue;
      const roundTrip = resolveVerseToElements(anchor.chapter, anchor.verse);
      expect(roundTrip.elementIds).toContain(el.id);
      expect(anchor.chapters).toContain(anchor.chapter);
    }
  });

  it('finds primary elements for chapters 40..48', () => {
    expect(getPrimaryElementForChapter(40)).toBe('outer-wall');
    expect(getPrimaryElementForChapter(41)).toBe('sanctuary-hekhal');
    expect(getPrimaryElementForChapter(42)).toBe('priests-blocks');
    expect(getPrimaryElementForChapter(43)).toBe('gate-outer-east');
    expect(getPrimaryElementForChapter(44)).toBe('gate-outer-east');
    expect(getPrimaryElementForChapter(45)).toBe('outer-wall');
    expect(getPrimaryElementForChapter(46)).toBe('gate-inner-east');
    expect(getPrimaryElementForChapter(47)).toBe('temple-river');
    expect(getPrimaryElementForChapter(48)).toBe('outer-wall');
  });

  it('filters chapter verse entries by text or key case-insensitively', () => {
    const entries = [
      { verse: 1, key: '40:1' as const, text: 'In the twenty-fifth year.' },
      { verse: 5, key: '40:5' as const, text: 'Behold, a wall outside the house.' },
    ];
    expect(filterChapterVersesByQuery(entries, '')).toHaveLength(2);
    expect(filterChapterVersesByQuery(entries, 'WALL')).toHaveLength(1);
    expect(filterChapterVersesByQuery(entries, '40:1')).toHaveLength(1);
    expect(filterChapterVersesByQuery(entries, 'nonexistent')).toHaveLength(0);
  });

  it('resolves active translation with fallback when private translation is absent', () => {
    expect(resolveActiveTranslation(null, 'en', [])).toBe('web');
    expect(resolveActiveTranslation(null, 'ko', [])).toBe('krv');
    expect(resolveActiveTranslation('web', 'ko', [])).toBe('web');
    expect(resolveActiveTranslation('esv', 'en', [])).toBe('web');
    expect(resolveActiveTranslation('esv', 'en', ['esv'])).toBe('esv');
    expect(resolveActiveTranslation('nkrv', 'ko', ['nkrv'])).toBe('nkrv');
  });

  it('syncs verse focus and 3D element selection bidirectionally in useTempleStore', () => {
    useTempleStore.getState().focusVerseInScene(43, 13);
    let state = useTempleStore.getState();
    expect(state.selectedElementId).toBe('altar-burnt-offering');
    expect(state.scriptureChapter).toBe(43);
    expect(state.activeVerseKey).toBe('43:13');
    expect(state.focusRequest?.nonce).toBe(1);

    useTempleStore.getState().setInspectorTab('scripture');
    useTempleStore.getState().selectElement('temple-river');
    state = useTempleStore.getState();
    expect(state.inspectorTab).toBe('scripture');
    expect(state.scriptureChapter).toBe(47);
    expect(state.activeVerseKey).toBe('47:1');

    useTempleStore.getState().setInspectorTab('zones');
    useTempleStore.getState().openScriptureForElement('corner-kitchens');
    state = useTempleStore.getState();
    expect(state.inspectorOpen).toBe(true);
    expect(state.inspectorTab).toBe('scripture');
    expect(state.scriptureChapter).toBe(46);
    expect(state.activeVerseKey).toBe('46:21');
  });
});
