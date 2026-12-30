# Day 09 — Bidirectional Scripture Reader Tab (`ScriptureTab`) & Zone Sync

- **Date**: 2026-12-30
- **Branch**: `daily-iterations`
- **Track**: Track B — Chapter-by-Chapter Bible Script Engine
- **Execution Tier**: `hosted-subagent` (bilingual UI + Zustand store synchronization)
- **Status**: `completed`

## Summary of Changes

1. **Bidirectional Lookup Helpers (`src/bible/verseLookup.ts`)**:
   - Exported `resolveVerseToElements`, `resolveElementToScripture`, `getPrimaryElementForChapter`, `filterChapterVersesByQuery`, and `resolveActiveTranslation`.
2. **Zustand Store Sync (`src/store/useTempleStore.ts`)**:
   - Exported `InspectorTab = 'inspect' | 'scripture' | 'zones' | 'params'`.
   - Added `scriptureChapter` (`40`), `activeVerseKey` (`'40:1'`), `scriptureTranslation` (`null`), `setScriptureChapter`, `setActiveVerseKey`, `setScriptureTranslation`, `focusVerseInScene`, and `openScriptureForElement`.
   - Updated `selectElement` and `selectAndFocus` so clicking any 3D temple assembly while on the `scripture` tab stays on `scripture` and jumps straight to that assembly's linked chapter & verse.
3. **Bilingual Scripture Reader (`src/ui/inspector/ScriptureTab.tsx`) & Panel Integration (`src/ui/InspectorPanel.tsx`)**:
   - Added 9-chapter bar (`40`–`48`), chapter summary header, translation bar (`WEB` / `개역한글` + runtime local JSON import/remove controls for `ESV` / `개역개정` backed by `IndexedDB`/`localStorage`), verse/ref search filter, sectioned verse list with measurement pills and clickable 3D zone links, active-verse scroll sync, and mandatory attribution footer.
   - Wired `Scripture` (`성경`) tab into `InspectorPanel.tsx` and tightened tab padding (`px-2 py-1 text-[11px]`) so all 4 tabs fit cleanly inside `348px`.
4. **Unit Tests (`src/bible/__tests__/verseLookup.test.ts`)**:
   - Added 6 Vitest tests verifying canonical verse lookups, bidirectional round-trips across all 18 `TEMPLE_ELEMENTS`, chapter primary elements (`40..48`), case-insensitive filtering, translation preference/fallback, and Zustand bidirectional sync (`focusVerseInScene`, `selectElement`, `openScriptureForElement`).

## Verification Results

- `npm run format`: `63` files checked (`2` formatted).
- `npm run check` (`biome check .`): passed (`64` files checked, 0 fixes applied).
- `npm run typecheck` (`tsc --noEmit`): passed.
- `npm test` (`vitest run`): passed (`9` test files, `45` tests: `verseLookup.test.ts` `6/6`, `privateStore.test.ts` `4/4`, `publicScripture.test.ts` `6/6`, `chapterIndex.test.ts` `8/8`, `templeSpec.test.ts` `10/10`, `uvUtils.test.ts` `4/4`, `tourStops.test.ts` `3/3`, `materials.test.ts` `2/2`, `skyEnvironment.test.ts` `2/2`).
- `npm run build` (`tsc --noEmit && vite build`): passed (`2,752` modules transformed in `5.20s`, zero `> 1200 kB` chunk warnings, zero circular chunk warnings).

### `dist/assets/` Lazy Chunk Breakdown
- `dist/assets/ui-vendor-sngve9_j.js`: `20.26 kB` (gzip `5.59 kB`)
- `dist/assets/exportGlb-CZTy7dT3.js`: `37.96 kB` (gzip `11.39 kB`, lazy)
- `dist/assets/krv-ezek-40-48-C17h1PVr.js`: `43.62 kB` (gzip `12.47 kB`, lazy)
- `dist/assets/web-ezek-40-48-CFVP-wnq.js`: `45.37 kB` (gzip `11.98 kB`, lazy)
- `dist/assets/index-zOma6qSN.js`: `152.52 kB` (gzip `46.63 kB`)
- `dist/assets/react-vendor-BYimVCKH.js`: `223.28 kB` (gzip `69.30 kB`)
- `dist/assets/r3f-drei-Btd_oEjK.js`: `366.11 kB` (gzip `118.19 kB`)
- `dist/assets/three-core-HSItiVtw.js`: `752.91 kB` (gzip `193.01 kB`)

## Next Step

- **Day 10 (Track B Finale — Chapter 40–48 Walkthrough Sync & Sequential Chapter Bookmarks)**: Add `src/tour/chapterBookmarks.ts`, wire chapter quick-jump & live scripture captions into `TourDock.tsx` / `useTourController.ts`, and validate all 9 chapters in `tourStops.test.ts`.
