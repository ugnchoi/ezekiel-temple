# Day 10 — Chapter 40–48 Walkthrough Sync & Sequential Chapter Bookmarks

- **Date**: 2026-12-31
- **Branch**: `daily-iterations`
- **Track**: Track B — Chapter-by-Chapter Bible Script Engine (complete)
- **Execution Tier**: `hosted-subagent` (tour sync + live caption UI)
- **Status**: `completed`

## Summary of Changes

1. **Chapter Bookmarks & Tour-to-Scripture Mapping (`src/tour/chapterBookmarks.ts`)**:
   - Defined `CHAPTER_BOOKMARKS` covering all 9 chapters (`40`–`48`) sequentially, each linked to a valid `TEMPLE_ELEMENTS` ID, anchor `VerseKey`, verse range, `tourStopIndex` (`0..11`), and camera vector.
   - Defined `TOUR_STOP_SCRIPTURE_MAP` mapping all 12 `TOUR_STOPS` IDs to exact Ezekiel chapter/verse spans.
   - Added `getChapterBookmark`, `getScriptureSpanForTourStop`, `getChapterForTourStop`, and `getActiveVerseForTourProgress` (clamps progress fraction safely to `[0, 1]`).
2. **Store Synchronization (`src/store/useTempleStore.ts`)**:
   - Added `tourSentenceIndex` (`0`), `setTourSentenceIndex`, and `jumpToChapterBookmark(chapter)`.
   - Synced `startTour` and `goToTourStop` to the stop's Ezekiel chapter/verse span while preserving the `scripture` inspector tab when already open.
3. **Narration Progress Sync (`src/tour/useTourController.ts`)**:
   - Forwarded `NarrationEngine`'s `sentenceIndex` into `tourSentenceIndex` and synced `activeVerseKey` along the stop's scripture span as playback progresses.
4. **Walkthrough Dock Upgrade (`src/ui/TourDock.tsx`)**:
   - Added a compact **Chapter `40`–`48` quick-jump bar** highlighting the active `scriptureChapter` and invoking `jumpToChapterBookmark`.
   - Added an **Open Scripture (`성경 보기`)** button in the header actions.
   - Added sentence-level narration highlighting (`idx === tourSentenceIndex`) and lazily loaded **synchronized verbatim Bible verse captions** (`WEB` / `개역한글` or locally imported `ESV` / `개역개정`) inside the captions box.
5. **Unit Tests (`src/tour/__tests__/tourStops.test.ts`)**:
   - Added 3 Vitest tests verifying all 9 sequential chapter bookmarks (`40..48`), all 12 `TOUR_STOP_SCRIPTURE_MAP` spans, `getActiveVerseForTourProgress` clamping, and Zustand tour/bookmark sync.

## Verification Results

- `npm run format`: `64` files checked (`1` formatted).
- `npm run check` (`biome check .`): passed (`65` files checked, 0 fixes applied).
- `npm run typecheck` (`tsc --noEmit`): passed.
- `npm test` (`vitest run`): passed (`9` test files, `48` tests: `tourStops.test.ts` `6/6`, `verseLookup.test.ts` `6/6`, `privateStore.test.ts` `4/4`, `publicScripture.test.ts` `6/6`, `chapterIndex.test.ts` `8/8`, `templeSpec.test.ts` `10/10`, `uvUtils.test.ts` `4/4`, `materials.test.ts` `2/2`, `skyEnvironment.test.ts` `2/2`).
- `npm run build` (`tsc --noEmit && vite build`): passed (`2,753` modules transformed in `5.12s`, zero `> 1200 kB` chunk warnings, zero circular chunk warnings).

### `dist/assets/` Chunk Breakdown
- `dist/assets/ui-vendor-sngve9_j.js`: `20.26 kB` (gzip `5.59 kB`)
- `dist/assets/exportGlb-CZTy7dT3.js`: `37.96 kB` (gzip `11.39 kB`, lazy)
- `dist/assets/krv-ezek-40-48-C17h1PVr.js`: `43.62 kB` (gzip `12.47 kB`, lazy)
- `dist/assets/web-ezek-40-48-CFVP-wnq.js`: `45.37 kB` (gzip `11.98 kB`, lazy)
- `dist/assets/index-DVj7PpRK.js`: `159.24 kB` (gzip `48.05 kB`)
- `dist/assets/react-vendor-BYimVCKH.js`: `223.28 kB` (gzip `69.30 kB`)
- `dist/assets/r3f-drei-Btd_oEjK.js`: `366.11 kB` (gzip `118.19 kB`)
- `dist/assets/three-core-HSItiVtw.js`: `752.91 kB` (gzip `193.01 kB`)

## Next Step

- **Day 11 (Track C Start — Sacred Measurement Catalog / Ezekiel Numbers Index)**: Create `src/spec/sacredNumbers.ts` and `src/spec/__tests__/sacredNumbers.test.ts` cataloging every explicit biblical number across Ezekiel 40–48 reconciled against `src/spec/constants.ts`.
