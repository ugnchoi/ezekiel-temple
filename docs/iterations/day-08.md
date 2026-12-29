# Day 08 — Runtime Private JSON Import (`IndexedDB`) & Dev-Only ESV API Fetcher

- **Date**: 2026-12-29
- **Branch**: `daily-iterations`
- **Track**: Track B — Chapter-by-Chapter Bible Script Engine
- **Execution Tier**: `hybrid` (applied directly in headless `agy -p` mode; see note below)
- **Status**: `completed`

## Summary of Changes

1. **Git Safeguard & Env Template (`.gitignore`, `.env.example`)**:
   - Added `!.env.example` after `.env.*` in `.gitignore` while keeping `.env`, `.env.local`, `private/`, `*.private.json`, and `bible-local/` strictly ignored.
   - Added `.env.example` documenting `ESV_API_KEY=` for local CLI use only, with an explicit warning never to commit real keys or use a `VITE_` prefix.
2. **Client-Local Private Scripture Store (`src/bible/privateStore.ts`)**:
   - Added `parsePrivateScriptureJson(jsonText, expectedTranslation?)` validating JSON syntax, rejecting credential-like top-level keys (`apikey`, `api_key`, `token`, `authorization`, `esv_api_key`, `secret`), requiring all 260 canonical Ezekiel 40–48 verses via `validateScriptureDataset`, and restricting imports strictly to `private-local` translations (`'esv' | 'nkrv'`).
   - Implemented `createIndexedDbAdapter` (object store `'scriptures'`, `keyPath: 'id'`, connection closed cleanly in `finally`), `createLocalStorageAdapter` (`ezekiel-temple:private-scripture:<id>`, re-validates on read and returns `null` if corrupted), `createMemoryPrivateStorage`, and `getDefaultPrivateStorage()` (`IndexedDB` → `localStorage` → memory fallback).
   - Exported high-level lifecycle helpers: `importPrivateScriptureJson`, `loadPrivateScripture`, `listImportedPrivateTranslations`, `removePrivateScripture`, and `clearAllPrivateScriptures`.
3. **Dev-Only Crossway ESV API Fetcher (`scripts/fetch-esv-local.mjs`)**:
   - Zero-dependency Node ESM CLI supporting `--help`, `--dry-run`, and `--out <path>` (default `bible-local/esv-ezek-40-48.private.json`).
   - Exported testable helpers: `parseEnvFile`, `parseEsvChapterPassage` (parses `[N]` markers, asserts exact chapter verse counts), and `assertSafePrivateOutputPath` (refuses paths inside `src/`, `public/`, or `dist/`).
   - Reads `ESV_API_KEY` from process environment or `.env.local`, never logs key material, and fetches Ezekiel 40–48 (`260` verses `<= 500`-verse Crossway API cap).
4. **Unit Tests (`src/bible/__tests__/privateStore.test.ts`)**:
   - Added 4 Vitest tests using synthetic 260-verse payloads (zero copyrighted scripture text) verifying valid `esv`/`nkrv` import + trimming, rejection of malformed/public/mismatched/incomplete/extra/credential-bearing payloads, full lifecycle across memory and `localStorage` adapters, and safe corrupted-storage recovery.

## Local LLM (`agent-harness`) Operational Note

- Triggered via headless `agy -p` under `ezekiel-daily.timer`. Because local CPU Ollama `agent-harness` previously timed out at `240.121s` on Day 03 (`d315be9d4771477ea1a4eb535522559a`) and exceeds synchronous headless command limits, the bounded Day 08 edits were applied directly in this run.

## Verification Results

- `npm run format`: `60` files checked (`1` formatted).
- `npm run check` (`biome check .`): passed (`61` files checked, 0 fixes applied).
- `npm run typecheck` (`tsc --noEmit`): passed.
- `npm test` (`vitest run`): passed (`8` test files, `39` tests: `privateStore.test.ts` `4/4`, `publicScripture.test.ts` `6/6`, `chapterIndex.test.ts` `8/8`, `templeSpec.test.ts` `10/10`, `uvUtils.test.ts` `4/4`, `tourStops.test.ts` `3/3`, `materials.test.ts` `2/2`, `skyEnvironment.test.ts` `2/2`).
- `npm run build` (`tsc --noEmit && vite build`): passed (`2,745` modules transformed in `5.09s`, zero `> 1200 kB` chunk warnings, zero circular chunk warnings).
- CLI verification: `node scripts/fetch-esv-local.mjs --help`, `--dry-run`, and `parseEnvFile` / `parseEsvChapterPassage` / `assertSafePrivateOutputPath` assertions passed (`ALL_HELPER_CHECKS_PASSED`).
- Secret leak scan (`grep -rnE "ESV_API_KEY|VITE_ESV|api\.esv\.org|Authorization:\s*Token" src/ dist/`): `CLEAN_ZERO_HITS`.
- `.gitignore` verification: `.env.local`, `bible-local/esv-ezek-40-48.private.json`, and `private/nkrv.private.json` ignored; `.env.example` trackable (`ENV_EXAMPLE_TRACKABLE`).

## Next Step

- **Day 09 (Bidirectional Scripture Reader Tab `ScriptureTab` & Zone Sync)**: Add `src/ui/inspector/ScriptureTab.tsx`, `src/bible/verseLookup.ts`, store sync in `src/store/useTempleStore.ts`, and wire the `Scripture` (`성경 본문`) tab into `src/ui/InspectorPanel.tsx`.
