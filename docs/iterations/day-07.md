# Day 07 — Bundled Public-Domain `WEB` & `개역한글` Ezekiel 40–48 Datasets

- **Date**: 2026-12-28
- **Branch**: `daily-iterations`
- **Track**: Track B — Chapter-by-Chapter Bible Script Engine
- **Execution Tier**: `hosted-subagent` (dataset sourcing, integrity validation & lazy loader)
- **Status**: `completed`

## Summary of Changes

1. **Unmodified Public-Domain Datasets (`src/bible/data/`)**:
   - `web-ezek-40-48.json` (`46,792 B` before Biome format): World English Bible (`WEB`, worldwide Public Domain), Ezekiel 40–48 (`[49, 26, 20, 27, 31, 25, 24, 23, 35]`, total `260` verses), zero HTML markup.
   - `krv-ezek-40-48.json` (`45,035 B` before Biome format): `개역한글판` (1961 Korean Revised Version, economic copyright expired `2011-12-31`), Ezekiel 40–48 (`[49, 26, 20, 27, 31, 25, 24, 23, 35]`, total `260` verses), zero HTML markup.
   - Source provenance: fetched verbatim from `https://bolls.life/get-text/{WEB,KRV}/26/{40..48}/` and formatted with `biome format`. No copyrighted translations (`ESV` or `개역개정`) are bundled.
2. **Lazy Loader & Schema Validator (`src/bible/publicScripture.ts`)**:
   - Added `validateScriptureDataset(raw, expectedTranslation?)` enforcing plain object shape, `book === 'Ezekiel'`, valid `translationId` in `TRANSLATION_CATALOG`, exact `260` canonical keys from `getAllVerseKeys()` with no missing or extra keys, and non-empty trimmed string values.
   - Added `loadPublicScripture(translationId)` using dynamic `import()` + an in-memory `Map` cache so both JSON datasets stay out of the initial entry chunk until needed.
   - Added `getPublicTranslationForLanguage(lang)`, `getVerseText(dataset, chapter, verse)`, and `getChapterVerses(dataset, chapter)` with explicit missing-key guards for `noUncheckedIndexedAccess`.
3. **Unit Tests (`src/bible/__tests__/publicScripture.test.ts`)**:
   - Added 6 Vitest tests verifying canonical `260`-key completeness, exact per-chapter counts with tag-free trimmed text, verbatim spot checks (`Ezek 40:1`, `48:35` in both `WEB` and `KRV`), reference caching, language mapping, and malformed payload rejections (`null`, wrong book, mismatched translation, missing verse, blank verse, extra key).

## Verification Results

- `npm run format`: `58` files checked (`2` formatted).
- `npm run check` (`biome check .`): passed (`59` files checked, 0 fixes applied).
- `npm run typecheck` (`tsc --noEmit`): passed.
- `npm test` (`vitest run`): passed (`7` test files, `35` tests: `publicScripture.test.ts` `6/6`, `chapterIndex.test.ts` `8/8`, `templeSpec.test.ts` `10/10`, `uvUtils.test.ts` `4/4`, `tourStops.test.ts` `3/3`, `materials.test.ts` `2/2`, `skyEnvironment.test.ts` `2/2`).
- `npm run build` (`tsc --noEmit && vite build`): passed (`2,745` modules transformed in `5.02s`, zero `> 1200 kB` chunk warnings, zero circular chunk warnings; `dist/assets/index-DrDryKCT.js` unchanged at `120.92 kB`).

## Next Step

- **Day 08 (Runtime Private JSON Import & Dev-Only ESV API Fetcher)**: Build client-local `IndexedDB`/`localStorage` import/validation (`src/bible/privateStore.ts`) for user-supplied `ESV` / `개역개정` JSON packs plus `scripts/fetch-esv-local.mjs` and `.env.example`.
