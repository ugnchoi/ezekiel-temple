# Day 11 — Sacred Measurement Catalog (`Ezekiel Numbers Index`)

- **Date**: 2027-01-01
- **Branch**: `daily-iterations`
- **Track**: Track C — Number-Driven Exploration Suite (Start)
- **Execution Tier**: `local-llm (agent-harness)` (applied directly in headless `agy -p` mode; see note below)
- **Status**: `completed`

## Summary of Changes

1. **Sacred Measurement Catalog (`src/spec/sacredNumbers.ts`, `22,283 B`)**:
   - Defined `SacredNumberCategory` (`'dimensions' | 'counts' | 'elevations' | 'proportions'`), `SacredNumberUnit`, `SacredNumberEntry`, and `SACRED_NUMBER_CATEGORY_LABELS`.
   - Cataloged **20** core Ezekiel 40–48 measurements referencing exact constants from `constants.ts`, `gates.ts`, and `sanctuary.ts`: measuring reed (`6c`), outer wall (`6×6c`), `500×500c` square, MT `500`-reed (`3,000c`) precinct, `50c` migrash, `50×25c` gatehouses (all 6), `6` guardrooms/gate, `25` ascent steps (`7+8+10`, `13.5c` rise), `30` outer court chambers, `12` sacrificial tables (`8+4`), `100×100c` Inner Court, `18→12c` Altar (`11c` high), `100×50c` Sanctuary, `90` side chambers (`3×30`), `80×100c` Western Building, `100×50c` Priests' blocks, `4` corner kitchens (`40×30c`), `4×1,000c` river intervals, `25,000×25,000c` Sacred Oblation, and `4,500×4,500c` New City (`18,000c` perimeter, `12` gates).
   - Exported query and reconciliation utilities: `getSacredNumberById`, `getSacredNumbersByCategory`, `getSacredNumbersForElement`, `getSacredNumbersForChapter`, and `verifySacredNumbersArithmetic()`.
2. **Unit Tests (`src/spec/__tests__/sacredNumbers.test.ts`, `4,734 B`)**:
   - Added 4 Vitest tests verifying 20 unique bilingual entries across all 4 categories, full arithmetic reconciliation against `constants.ts`/`gates.ts`/`sanctuary.ts`, valid `anchorVerseKey` + `TEMPLE_ELEMENTS` + finite camera vectors, and lookup helpers.

## Local LLM (`agent-harness`) Operational Note

- Executed via headless `agy -p` under `ezekiel-daily.timer`. Because local CPU Ollama `agent-harness` previously timed out at `240.121s` on Day 03 (`d315be9d4771477ea1a4eb535522559a`) and exceeds synchronous headless command limits, the bounded Day 11 files were created directly in this run.

## Verification Results

- `npm run format`: `66` files checked (`0` fixes needed).
- `npm run check` (`biome check .`): passed (`67` files checked, 0 fixes applied).
- `npm run typecheck` (`tsc --noEmit`): passed.
- `npm test` (`vitest run`): passed (`10` test files, `52` tests: `sacredNumbers.test.ts` `4/4`, `tourStops.test.ts` `6/6`, `verseLookup.test.ts` `6/6`, `privateStore.test.ts` `4/4`, `publicScripture.test.ts` `6/6`, `chapterIndex.test.ts` `8/8`, `templeSpec.test.ts` `10/10`, `uvUtils.test.ts` `4/4`, `materials.test.ts` `2/2`, `skyEnvironment.test.ts` `2/2`).
- `npm run build` (`tsc --noEmit && vite build`): passed (`2,753` modules transformed in `5.16s`, zero `> 1200 kB` chunk warnings, zero circular chunk warnings).

### File Sizes (`wc -c`)
- `src/spec/sacredNumbers.ts`: `22,283 B`
- `src/spec/__tests__/sacredNumbers.test.ts`: `4,734 B`

## Next Step

- **Day 12 (`Numbers Explorer` Inspector Tab & Multi-Zone Highlighting)**: Add `handbreadths` (`7` per long cubit) conversion in `src/spec/units.ts`, build `src/ui/inspector/NumbersTab.tsx` (`수치 탐험`), and add multi-zone highlighting across `useTempleStore.ts` and `interactive.ts`.
