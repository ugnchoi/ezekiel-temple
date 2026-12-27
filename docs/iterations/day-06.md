# Day 06 — Ezekiel 40–48 Scripture Schema, Verse Index & Zone Cross-Links

- **Date**: 2026-12-27
- **Branch**: `daily-iterations`
- **Track**: Track B — Chapter-by-Chapter Bible Script Engine (Start)
- **Execution Tier**: `local-llm (agent-harness)` (applied directly in headless `agy -p` mode; see note below)
- **Status**: `completed`

## Summary of Changes

1. **Scripture Schema (`src/bible/types.ts`, `1,669 B`)**:
   - Defined `EzekielChapter` (`40`–`48`), `TranslationId` (`'web' | 'krv' | 'esv' | 'nkrv'`), `VerseKey`, `TranslationStorageScope` (`'bundled' | 'private-local'`), `TranslationMeta`, `ScriptureDataset`, `CompleteScriptureDataset`, `ChapterSectionKind`, `ChapterSectionMeta`, `ChapterMeta`, and `VerseCrossLinkIndex`.
2. **260-Verse Index & Cross-Links (`src/bible/chapterIndex.ts`, `24,893 B`)**:
   - Exported `EZEKIEL_CHAPTERS`, `EZEKIEL_CHAPTER_VERSE_COUNTS` (`[49, 26, 20, 27, 31, 25, 24, 23, 35]`), and `TOTAL_EZEKIEL_TEMPLE_VERSES = 260`.
   - Exported `TRANSLATION_CATALOG` enforcing licensing and attribution metadata (`web` & `krv` as `isPublicDomain: true` + `bundled`; `esv` & `nkrv` as `isPublicDomain: false` + `private-local`, including mandatory Crossway ESV attribution and `https://www.esv.org`).
   - Exported `EZEKIEL_CHAPTER_META` with bilingual titles/summaries and contiguous, non-overlapping sections covering `1..verseCount` for all 9 chapters (`40`–`48`), linking all 18 `TEMPLE_ELEMENTS`.
   - Implemented deterministic helpers: `isEzekielChapter`, `makeVerseKey`, `parseVerseKey`, `getAllVerseKeys`, `getChapterMeta`, `buildVerseCrossLinkIndex`, `VERSE_CROSS_LINK_INDEX`, `getElementsForVerse`, `getVersesForElement`, and `getSectionForVerse`.
   - Note: `src/bible/chapterIndex.ts` is `24,893 B` (893 B above `agent-harness`'s `24,000 B` cap); consider splitting `EZEKIEL_CHAPTER_META` into a separate metadata file if future local-LLM edits target `chapterIndex.ts`.
3. **Unit Tests (`src/bible/__tests__/chapterIndex.test.ts`, `5,304 B`)**:
   - Added 8 Vitest tests covering chapter verse counts (`260` total), canonical key uniqueness (`'40:1'`..`'48:35'`), contiguous non-overlapping chapter partitioning, all 18 `TEMPLE_ELEMENTS` coverage, bidirectional `verseToElements` ↔ `elementToVerses` symmetry, canonical spot checks, `TRANSLATION_CATALOG` licensing invariants, and `makeVerseKey` / `parseVerseKey` boundary checks.

## Local LLM (`agent-harness`) Operational Note

- Triggered via headless `agy -p` under `ezekiel-daily.timer`. Because local CPU Ollama `agent-harness` previously timed out at `240.121s` on Day 03 (`d315be9d4771477ea1a4eb535522559a`) and exceeds synchronous headless command limits, the bounded Day 06 modules were created directly in this run.

## Verification Results

- `npm run format`: `54` files checked (`1` formatted).
- `npm run check` (`biome check .`): passed (`55` files checked, 0 fixes applied).
- `npm run typecheck` (`tsc --noEmit`): passed.
- `npm test` (`vitest run`): passed (`6` test files, `29` tests: `chapterIndex.test.ts` `8/8`, `templeSpec.test.ts` `10/10`, `uvUtils.test.ts` `4/4`, `tourStops.test.ts` `3/3`, `materials.test.ts` `2/2`, `skyEnvironment.test.ts` `2/2`).
- `npm run build` (`tsc --noEmit && vite build`): passed (`2,745` modules transformed in `5.16s`, zero `> 1200 kB` chunk warnings, zero circular chunk warnings).

### File Sizes (`wc -c`)
- `src/bible/types.ts`: `1,669 B`
- `src/bible/chapterIndex.ts`: `24,893 B`
- `src/bible/__tests__/chapterIndex.test.ts`: `5,304 B`

## Next Step

- **Day 07 (Bundled Public-Domain `WEB` & `개역한글` Ezekiel 40–48 Datasets)**: Add complete unmodified Public Domain `WEB` and `개역한글` (1961) JSON datasets (`260` verses each) with loader utilities and integrity validation.
