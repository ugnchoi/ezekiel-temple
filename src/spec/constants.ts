import type { BilingualText, Bounds2D, HeightPresetId, RectPlacement, ZoneId } from './types';

// ---------------------------------------------------------------------------
// Elevation schedule (long cubits; origin (0, 0) at Altar / Inner Court center)
// +X = East, -X = West, -Z = North, +Z = South, +Y = Up
// ---------------------------------------------------------------------------
export const Y_GROUND = 0;
export const Y_OUTER = 3.5; // 7 steps × 0.5c (Ezek 40:22, 26)
export const Y_INNER = 7.5; // +8 steps × 0.5c (Ezek 40:31, 34, 37)
export const Y_TEMPLE = 13.5; // +6.0c raised platform, 10 steps × 0.6c (Ezek 41:8; LXX 40:49)

// ---------------------------------------------------------------------------
// Master 500 × 500 cubit grid & wall constants
// ---------------------------------------------------------------------------
export const COMPLEX_SIZE = 500;
export const COMPLEX_HALF = 250; // [-250, +250] on X and Z
export const OUTER_WALL_THICKNESS = 6; // 1 reed (Ezek 40:5)
export const LOWER_PAVEMENT_DEPTH = 50; // Matching outer gate length (Ezek 40:18)
export const MIGRASH_STRIP = 50; // Open pasture strip around 500×500 sanctuary (Ezek 45:2)
export const REED_PRECINCT_SIZE = 3000; // 500 reeds × 6 cubits/reed (MT Ezek 42:16-20)
export const REED_PRECINCT_HALF = 1500;

export interface HeightSchedule {
  id: HeightPresetId;
  label: BilingualText;
  outerWall: number;
  innerWall: number;
  gatehouse: number;
  outerChamber: number;
  kitchenWall: number;
  sideChamberStories: [number, number, number];
  hekhal: number;
  debir: number;
  ulam: number;
  westernBuilding: number;
  priestsBlockStories: [number, number, number];
}

export const HEIGHT_PRESETS: Record<HeightPresetId, HeightSchedule> = {
  solomonic: {
    id: 'solomonic',
    label: {
      en: 'Solomonic Baseline (LXX 20c gates · 30c nave)',
      ko: '솔로몬 성전 비례 (LXX 문 20규빗 · 성소 30규빗)',
    },
    outerWall: 6,
    innerWall: 6,
    gatehouse: 20, // LXX Ezek 40:14
    outerChamber: 10,
    kitchenWall: 8,
    sideChamberStories: [6, 6, 6], // 18c total
    hekhal: 30, // 1 Kgs 6:2 baseline
    debir: 30, // 20c inner cube + upper loft/clerestory framing
    ulam: 34,
    westernBuilding: 22,
    priestsBlockStories: [6, 6, 6], // 18c total
  },
  monumental: {
    id: 'monumental',
    label: {
      en: 'Monumental MT (60c gate jambs · 48c Ulam pylon)',
      ko: '마소라 본문 장대형 (MT 문틀 60규빗 · 현관 48규빗)',
    },
    outerWall: 6,
    innerWall: 6,
    gatehouse: 60, // MT Ezek 40:14
    outerChamber: 12,
    kitchenWall: 10,
    sideChamberStories: [7, 7, 7], // 21c total
    hekhal: 36,
    debir: 36,
    ulam: 48,
    westernBuilding: 26,
    priestsBlockStories: [7, 7, 7], // 21c total
  },
};

// ---------------------------------------------------------------------------
// 4 Corner Boiling Kitchens (Ezek 46:21-24): 40 × 30 cubits inside 6c outer wall
// ---------------------------------------------------------------------------
function makeRect(
  id: string,
  minX: number,
  maxX: number,
  minZ: number,
  maxZ: number,
): RectPlacement {
  return {
    id,
    centerX: (minX + maxX) / 2,
    centerZ: (minZ + maxZ) / 2,
    sizeX: maxX - minX,
    sizeZ: maxZ - minZ,
    bounds: { minX, maxX, minZ, maxZ },
  };
}

export const CORNER_KITCHENS: RectPlacement[] = [
  makeRect('kitchen-ne', 204, 244, -244, -214),
  makeRect('kitchen-se', 204, 244, 214, 244),
  makeRect('kitchen-nw', -244, -204, -244, -214),
  makeRect('kitchen-sw', -244, -204, 214, 244),
];

// ---------------------------------------------------------------------------
// 30 Outer Court Chambers (Ezek 40:17): 5 flanking each side of E, N, S outer gates
// ---------------------------------------------------------------------------
export const OUTER_CHAMBERS: RectPlacement[] = (() => {
  const list: RectPlacement[] = [];
  const width = 24;
  const depth = 18;
  const gap = 6;
  const startOffset = 27.5; // 15c clearance from gate half-width (12.5c)

  // East pavement: 5 North of gate, 5 South of gate (hugging inner face of East wall X=244)
  for (let i = 0; i < 5; i++) {
    const zStart = startOffset + i * (width + gap);
    list.push(makeRect(`outer-chamber-en-${i + 1}`, 244 - depth, 244, -zStart - width, -zStart));
    list.push(makeRect(`outer-chamber-es-${i + 1}`, 244 - depth, 244, zStart, zStart + width));
  }
  // North pavement: 5 East of gate, 5 West of gate (hugging inner face of North wall Z=-244)
  for (let i = 0; i < 5; i++) {
    const xStart = startOffset + i * (width + gap);
    list.push(makeRect(`outer-chamber-ne-${i + 1}`, xStart, xStart + width, -244, -244 + depth));
    list.push(makeRect(`outer-chamber-nw-${i + 1}`, -xStart - width, -xStart, -244, -244 + depth));
  }
  // South pavement: 5 East of gate, 5 West of gate (hugging inner face of South wall Z=244)
  for (let i = 0; i < 5; i++) {
    const xStart = startOffset + i * (width + gap);
    list.push(makeRect(`outer-chamber-se-${i + 1}`, xStart, xStart + width, 244 - depth, 244));
    list.push(makeRect(`outer-chamber-sw-${i + 1}`, -xStart - width, -xStart, 244 - depth, 244));
  }
  return list;
})();

// ---------------------------------------------------------------------------
// Inner Court, Altar, Priests' Blocks, Western Building
// ---------------------------------------------------------------------------
export const INNER_COURT_BOUNDS: Bounds2D = { minX: -50, maxX: 50, minZ: -50, maxZ: 50 };

export const ALTAR_TIERS = [
  { id: 'base-trench', size: 18, height: 1, rimWidth: 0.5 },
  { id: 'lower-ledge', size: 16, height: 2, rimWidth: 0 },
  { id: 'upper-ledge', size: 14, height: 4, rimWidth: 0.5 },
  { id: 'hearth', size: 12, height: 4, rimWidth: 0 },
] as const;

export const SEPARATE_AREA_BOUNDS: Bounds2D = { minX: -170, maxX: -150, minZ: -50, maxZ: 50 };

export const WESTERN_BUILDING_SPEC = {
  exteriorBounds: { minX: -250, maxX: -170, minZ: -50, maxZ: 50 } satisfies Bounds2D,
  wallThickness: 5,
  interiorLengthNS: 90,
  interiorWidthEW: 70,
} as const;

export const PRIESTS_BLOCKS = {
  north: { minX: -150, maxX: -50, minZ: -100, maxZ: -50 } satisfies Bounds2D,
  south: { minX: -150, maxX: -50, minZ: 50, maxZ: 100 } satisfies Bounds2D,
  walkwayWidth: 10, // LXX Ezek 42:4
  innerWingDepth: 16,
  outerWingDepth: 14,
  outerScreenWallThickness: 2,
} as const;

// ---------------------------------------------------------------------------
// Ezekiel 47:1-12 River Waypoints (local X, Z in cubits)
// Emerges beneath Sanctuary threshold -> south of Altar -> south of East gates -> Eastward
// ---------------------------------------------------------------------------
export const RIVER_PATH_POINTS: ReadonlyArray<readonly [number, number]> = [
  [-50, 4],
  [-32, 16],
  [0, 18],
  [48, 17],
  [105, 17],
  [195, 17],
  [255, 17],
  [310, 22],
  [370, 32],
];

export const ZONE_LABELS: Record<ZoneId, BilingualText> = {
  'outer-enclosure': { en: 'Outer Perimeter', ko: '외곽 담장과 경계' },
  'outer-gates': { en: 'Outer Gates (7 steps)', ko: '바깥뜰 문간 (7계단)' },
  'outer-court': { en: 'Outer Court & Kitchens', ko: '바깥뜰과 부엌' },
  'inner-gates': { en: 'Inner Gates (8 steps)', ko: '안뜰 문간 (8계단)' },
  'inner-court': { en: 'Inner Court', ko: '안뜰' },
  altar: { en: 'Altar of Burnt Offering', ko: '번제단' },
  sanctuary: { en: 'Sanctuary & Side Chambers', ko: '성소와 골방' },
  'priests-blocks': { en: 'Priests’ Chambers', ko: '제사장 방' },
  'western-building': { en: 'Western Building', ko: '서쪽 건물' },
  river: { en: 'Temple River', ko: '성전 강물' },
};

/** Look up 2D placement bounds by element id or throw if missing. */
export function requirePlacementBounds(
  placements: ReadonlyArray<{ id: string; bounds: Bounds2D }>,
  id: string,
): Bounds2D {
  const match = placements.find((item) => item.id === id);
  if (!match) {
    throw new Error(`Missing placement bounds for ${id}`);
  }
  return match.bounds;
}
