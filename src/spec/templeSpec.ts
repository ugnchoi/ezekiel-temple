import type {
  BilingualText,
  Bounds2D,
  GatePlacement,
  HeightPresetId,
  RectPlacement,
  TempleElementSpec,
  ZoneId,
} from './types';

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
// Gatehouse modular breakdown (Ezek 40:6-16): 50c length × 25c width
// ---------------------------------------------------------------------------
export const GATE_SPEC = {
  length: 50,
  width: 25,
  outerThreshold: 6,
  guardroomLength: 6, // × 3 = 18
  pierLength: 5, // × 2 = 10
  innerThreshold: 6,
  vestibuleDepth: 8,
  vestibuleEndJamb: 2,
  guardroomDepth: 6, // each side (6 + 13 + 6 = 25)
  corridorWidth: 13,
  doorOpening: 10,
  curbWidth: 1,
  curbHeight: 1,
} as const;

export const GATE_PLACEMENTS: GatePlacement[] = [
  {
    id: 'gate-outer-east',
    kind: 'outer',
    direction: 'east',
    centerX: 225,
    centerZ: 0,
    rotationY: 0, // local +X points East (exterior)
    baseY: Y_GROUND,
    stepCount: 7,
    stepRiseTotal: Y_OUTER - Y_GROUND,
    sealed: true,
    bounds: { minX: 200, maxX: 250, minZ: -12.5, maxZ: 12.5 },
  },
  {
    id: 'gate-outer-north',
    kind: 'outer',
    direction: 'north',
    centerX: 0,
    centerZ: -225,
    rotationY: Math.PI / 2, // local +X points -Z (North exterior)
    baseY: Y_GROUND,
    stepCount: 7,
    stepRiseTotal: Y_OUTER - Y_GROUND,
    bounds: { minX: -12.5, maxX: 12.5, minZ: -250, maxZ: -200 },
  },
  {
    id: 'gate-outer-south',
    kind: 'outer',
    direction: 'south',
    centerX: 0,
    centerZ: 225,
    rotationY: -Math.PI / 2, // local +X points +Z (South exterior)
    baseY: Y_GROUND,
    stepCount: 7,
    stepRiseTotal: Y_OUTER - Y_GROUND,
    bounds: { minX: -12.5, maxX: 12.5, minZ: 200, maxZ: 250 },
  },
  {
    id: 'gate-inner-east',
    kind: 'inner',
    direction: 'east',
    centerX: 75,
    centerZ: 0,
    rotationY: 0, // local +X points outward (+X) where vestibule & 8 steps sit
    baseY: Y_OUTER,
    stepCount: 8,
    stepRiseTotal: Y_INNER - Y_OUTER,
    bounds: { minX: 50, maxX: 100, minZ: -12.5, maxZ: 12.5 },
  },
  {
    id: 'gate-inner-north',
    kind: 'inner',
    direction: 'north',
    centerX: 0,
    centerZ: -75,
    rotationY: Math.PI / 2,
    baseY: Y_OUTER,
    stepCount: 8,
    stepRiseTotal: Y_INNER - Y_OUTER,
    hasSacrificeTables: true,
    bounds: { minX: -12.5, maxX: 12.5, minZ: -100, maxZ: -50 },
  },
  {
    id: 'gate-inner-south',
    kind: 'inner',
    direction: 'south',
    centerX: 0,
    centerZ: 75,
    rotationY: -Math.PI / 2,
    baseY: Y_OUTER,
    stepCount: 8,
    stepRiseTotal: Y_INNER - Y_OUTER,
    bounds: { minX: -12.5, maxX: 12.5, minZ: 50, maxZ: 100 },
  },
];

function boundsById(id: string): Bounds2D {
  const g = GATE_PLACEMENTS.find((item) => item.id === id);
  if (g) return g.bounds;
  const k = CORNER_KITCHENS.find((item) => item.id === id);
  if (k) return k.bounds;
  throw new Error(`Missing placement bounds for ${id}`);
}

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
// Inner Court, Altar, Sanctuary, Priests' Blocks, Western Building
// ---------------------------------------------------------------------------
export const INNER_COURT_BOUNDS: Bounds2D = { minX: -50, maxX: 50, minZ: -50, maxZ: 50 };

export const ALTAR_TIERS = [
  { id: 'base-trench', size: 18, height: 1, rimWidth: 0.5 },
  { id: 'lower-ledge', size: 16, height: 2, rimWidth: 0 },
  { id: 'upper-ledge', size: 14, height: 4, rimWidth: 0.5 },
  { id: 'hearth', size: 12, height: 4, rimWidth: 0 },
] as const;

export const SANCTUARY_SPEC = {
  bounds: { minX: -150, maxX: -50, minZ: -25, maxZ: 25 } satisfies Bounds2D,
  platformBounds: { minX: -155, maxX: -50, minZ: -30, maxZ: 30 } satisfies Bounds2D,
  platformHeight: 6, // Y_TEMPLE - Y_INNER = 6c (Ezek 41:8)
  steps: { minX: -50, maxX: -40, minZ: -10, maxZ: 10, count: 10 },
  ewSegments: {
    ulamWall: 5,
    ulam: 12,
    hekhalWall: 6,
    hekhal: 40,
    partitionWall: 2,
    debir: 20,
    rearWall: 6,
    rearChamber: 4,
    rearOuterWall: 5,
  },
  nsSegments: {
    outerWall: 5,
    sideChamber: 4,
    mainWall: 6,
    interior: 20,
  },
  sideChamberStoryWidths: [4, 5, 6] as const, // 1st, 2nd, 3rd floors widening into stepped main wall
  sideChamberCountPerFloor: 30, // 90 total across 3 floors (Ezek 41:6)
} as const;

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

// ---------------------------------------------------------------------------
// Surface height query for 1.7m human-scale walk mode
// ---------------------------------------------------------------------------
function inBounds(x: number, z: number, b: Bounds2D): boolean {
  return x >= b.minX && x <= b.maxX && z >= b.minZ && z <= b.maxZ;
}

export function getSurfaceHeightAt(x: number, z: number): number {
  // 10 Sanctuary steps (X [-50, -40], Z [-10, 10]) ascending Westward from Y_INNER to Y_TEMPLE
  if (x >= -50 && x <= -40 && z >= -10 && z <= 10) {
    const t = (-40 - x) / 10;
    return Y_INNER + Math.max(0, Math.min(1, t)) * (Y_TEMPLE - Y_INNER);
  }
  // Sanctuary raised platform
  if (inBounds(x, z, SANCTUARY_SPEC.platformBounds)) {
    return Y_TEMPLE;
  }

  // 8 Inner Gate steps
  // Inner East steps: X [100, 108], Z [-12.5, 12.5] ascending Westward
  if (x >= 100 && x <= 108 && z >= -12.5 && z <= 12.5) {
    const t = (108 - x) / 8;
    return Y_OUTER + Math.max(0, Math.min(1, t)) * (Y_INNER - Y_OUTER);
  }
  // Inner North steps: X [-12.5, 12.5], Z [-108, -100] ascending Southward
  if (x >= -12.5 && x <= 12.5 && z >= -108 && z <= -100) {
    const t = (z + 108) / 8;
    return Y_OUTER + Math.max(0, Math.min(1, t)) * (Y_INNER - Y_OUTER);
  }
  // Inner South steps: X [-12.5, 12.5], Z [100, 108] ascending Northward
  if (x >= -12.5 && x <= 12.5 && z >= 100 && z <= 108) {
    const t = (108 - z) / 8;
    return Y_OUTER + Math.max(0, Math.min(1, t)) * (Y_INNER - Y_OUTER);
  }

  // Inner Court + 3 Inner Gates floor
  if (
    inBounds(x, z, INNER_COURT_BOUNDS) ||
    GATE_PLACEMENTS.some((g) => g.kind === 'inner' && inBounds(x, z, g.bounds))
  ) {
    return Y_INNER;
  }

  // 7 Outer Gate steps
  // Outer East steps: X [250, 257], Z [-12.5, 12.5]
  if (x >= 250 && x <= 257 && z >= -12.5 && z <= 12.5) {
    const t = (257 - x) / 7;
    return Y_GROUND + Math.max(0, Math.min(1, t)) * (Y_OUTER - Y_GROUND);
  }
  // Outer North steps: X [-12.5, 12.5], Z [-257, -250]
  if (x >= -12.5 && x <= 12.5 && z >= -257 && z <= -250) {
    const t = (z + 257) / 7;
    return Y_GROUND + Math.max(0, Math.min(1, t)) * (Y_OUTER - Y_GROUND);
  }
  // Outer South steps: X [-12.5, 12.5], Z [250, 257]
  if (x >= -12.5 && x <= 12.5 && z >= 250 && z <= 257) {
    const t = (257 - z) / 7;
    return Y_GROUND + Math.max(0, Math.min(1, t)) * (Y_OUTER - Y_GROUND);
  }

  // Outer Court 500 × 500 complex
  if (x >= -COMPLEX_HALF && x <= COMPLEX_HALF && z >= -COMPLEX_HALF && z <= COMPLEX_HALF) {
    return Y_OUTER;
  }

  return Y_GROUND;
}

// ---------------------------------------------------------------------------
// Complete Verse-Linked Element Registry (Ezekiel 40–48)
// ---------------------------------------------------------------------------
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

export const TEMPLE_ELEMENTS: TempleElementSpec[] = [
  {
    id: 'outer-wall',
    zone: 'outer-enclosure',
    name: { en: 'Outer Perimeter Wall (500 × 500)', ko: '바깥 담장 (500 × 500 규빗)' },
    verses: { en: 'Ezek 40:5; 42:15–20; 45:2', ko: '겔 40:5; 42:15–20; 45:2' },
    confidence: 'explicit',
    dimensionsCubits: {
      length: 500,
      width: 6,
      height: 6,
      note: {
        en: '1 reed (6 cubits) thick × 1 reed high; 500×500 square precinct',
        ko: '두께 1척(6규빗) × 높이 1척(6규빗); 500×500 정사각형 구역',
      },
    },
    summary: {
      en: 'Surrounding stone wall separating the holy precinct from the common area. Measured one reed thick and one reed high.',
      ko: '거룩한 구역과 속된 땅을 구별하는 외곽 석조 담장으로, 두께와 높이가 각각 한 장대(6규빗)입니다.',
    },
    scholarlyNote: {
      en: 'MT Ezek 42:16–19 reads 500 reeds (3,000 cubits), whereas LXX and Ezek 45:2 read 500 cubits. Switch the Enclosure toggle in Parameters to preview the dual-scale 500-reed outer precinct.',
      ko: '마소라 본문(겔 42:16–19)은 500척(갈대=3,000규빗), 칠십인역(LXX)과 겔 45:2은 500규빗으로 읽습니다. 설정에서 이중 스케일 500척 모드를 전환해 비교할 수 있습니다.',
    },
    cameraTarget: [0, 6, 0],
    cameraOffset: [310, 220, 310],
    bounds: { minX: -250, maxX: 250, minZ: -250, maxZ: 250 },
  },
  {
    id: 'gate-outer-east',
    zone: 'outer-gates',
    name: { en: 'East Outer Gate (Sealed)', ko: '동쪽 바깥 문간 (닫힌 문)' },
    verses: { en: 'Ezek 40:6–16; 44:1–3; 46:1–2', ko: '겔 40:6–16; 44:1–3; 46:1–2' },
    confidence: 'explicit',
    dimensionsCubits: {
      length: 50,
      width: 25,
      height: 20,
      note: {
        en: '7 approach steps · 6 guardrooms (6×6) · 8c inner vestibule',
        ko: '7계단 · 문지기 방 6개(6×6) · 8규빗 안쪽 현관',
      },
    },
    summary: {
      en: 'Monumental 50×25 cubit gatehouse facing east. Its outer bronze-clad doors remain shut because the glory of the LORD entered through it.',
      ko: '동쪽을 향한 50×25규빗의 장대한 문간입니다. 여호와의 영광이 이 문으로 들어왔기 때문에 바깥 문은 닫혀 있습니다.',
    },
    scholarlyNote: {
      en: 'Exact longitudinal sum: 6 (outer threshold) + 18 (3 guardrooms) + 10 (2 piers) + 6 (inner threshold) + 8 (vestibule) + 2 (jambs) = 50 cubits. Height is 20c (LXX) or 60c jambs (MT 40:14).',
      ko: '길이 합계: 6(문지방)+18(문지기방 3)+10(벽기둥 2)+6(안쪽 문지방)+8(현관)+2(문벽)=50규빗. 높이는 LXX 20규빗 / MT 60규빗으로 나뉩니다.',
    },
    cameraTarget: [225, 10, 0],
    cameraOffset: [75, 45, 65],
    bounds: boundsById('gate-outer-east'),
  },
  {
    id: 'gate-outer-north',
    zone: 'outer-gates',
    name: { en: 'North Outer Gate', ko: '북쪽 바깥 문간' },
    verses: { en: 'Ezek 40:20–23; 46:9', ko: '겔 40:20–23; 46:9' },
    confidence: 'explicit',
    dimensionsCubits: { length: 50, width: 25, height: 20 },
    summary: {
      en: 'Identical in layout to the East Outer Gate, approached by 7 exterior steps and opening into the North Outer Court.',
      ko: '동쪽 바깥 문간과 동일한 50×25규빗 구조로, 바깥 7계단을 통해 북쪽 바깥뜰로 진입합니다.',
    },
    cameraTarget: [0, 10, -225],
    cameraOffset: [65, 45, -75],
    bounds: boundsById('gate-outer-north'),
  },
  {
    id: 'gate-outer-south',
    zone: 'outer-gates',
    name: { en: 'South Outer Gate', ko: '남쪽 바깥 문간' },
    verses: { en: 'Ezek 40:24–27; 46:9', ko: '겔 40:24–27; 46:9' },
    confidence: 'explicit',
    dimensionsCubits: { length: 50, width: 25, height: 20 },
    summary: {
      en: 'Southern 50×25 cubit outer gatehouse with 7 steps. Pilgrims entering by the North Gate exit by the South Gate, and vice versa.',
      ko: '7계단이 있는 남쪽 바깥 문간입니다. 북문으로 들어온 순례자는 남문으로 나가도록 동선이 규정되어 있습니다.',
    },
    cameraTarget: [0, 10, 225],
    cameraOffset: [65, 45, 75],
    bounds: boundsById('gate-outer-south'),
  },
  {
    id: 'outer-court-chambers',
    zone: 'outer-court',
    name: { en: 'Lower Pavement & 30 Outer Chambers', ko: '아래 박석과 바깥뜰 30개 방' },
    verses: { en: 'Ezek 40:17–19', ko: '겔 40:17–19' },
    confidence: 'reconstructed',
    dimensionsCubits: {
      length: 50,
      width: 24,
      height: 10,
      note: {
        en: '50c-deep stone pavement wrapping inside E, N, S walls; 30 chambers',
        ko: '동·북·남 담장 안쪽 50규빗 박석 위 30개 방 배치',
      },
    },
    summary: {
      en: 'Stone pavement running 50 cubits deep along the outer perimeter, supporting 30 dining/assembly chambers for worshippers.',
      ko: '바깥 담장 안쪽으로 50규빗 너비의 돌 박석이 깔려 있으며, 그 위에 백성들이 모이는 30개의 방이 배치됩니다.',
    },
    scholarlyNote: {
      en: 'Scripture states the count (30) and location on the lower pavement, not individual room sizes. Modeled symmetrically as 5 chambers flanking each side of the 3 outer gates.',
      ko: '성경은 방의 개수(30개)와 박석 위 위치만 명시하고 각 방의 치수는 생략하므로, 세 바깥 문 양옆에 대칭(각 5개씩)으로 재구성했습니다.',
    },
    cameraTarget: [215, 8, -95],
    cameraOffset: [-95, 65, 75],
    bounds: { minX: 200, maxX: 244, minZ: -200, maxZ: 200 },
  },
  {
    id: 'corner-kitchens',
    zone: 'outer-court',
    name: { en: '4 Corner Boiling Kitchens (40 × 30)', ko: '네 모퉁이 부엌 (40 × 30 규빗)' },
    verses: { en: 'Ezek 46:21–24', ko: '겔 46:21–24' },
    confidence: 'explicit',
    dimensionsCubits: { length: 40, width: 30, height: 8 },
    summary: {
      en: 'Four open-roofed walled courts tucked into the four corners of the Outer Court, lined with stone hearths for boiling the people’s sacrifices.',
      ko: '바깥뜰 네 모퉁이마다 자리한 40×30규빗의 지붕 없는 뜰로, 백성의 제물을 삶는 부뚜막이 둘레에 설치되어 있습니다.',
    },
    cameraTarget: [224, 8, -229],
    cameraOffset: [-75, 55, 70],
    bounds: boundsById('kitchen-ne'),
  },
  {
    id: 'gate-inner-east',
    zone: 'inner-gates',
    name: { en: 'East Inner Gate', ko: '동쪽 안뜰 문간' },
    verses: { en: 'Ezek 40:32–34; 46:1–2', ko: '겔 40:32–34; 46:1–2' },
    confidence: 'explicit',
    dimensionsCubits: {
      length: 50,
      width: 25,
      height: 20,
      note: {
        en: '8 steps ascending from Outer Court · vestibule faces East',
        ko: '바깥뜰에서 오르는 8계단 · 현관이 바깥뜰(동쪽)을 향함',
      },
    },
    summary: {
      en: 'Eastern threshold into the priests’ Inner Court, raised 8 steps above the Outer Court with its vestibule oriented outward.',
      ko: '바깥뜰에서 8계단 올라가 제사장들의 안뜰로 들어가는 동쪽 문간으로, 현관이 바깥뜰 쪽을 향합니다.',
    },
    cameraTarget: [75, 13, 0],
    cameraOffset: [60, 42, 60],
    bounds: boundsById('gate-inner-east'),
  },
  {
    id: 'gate-inner-north',
    zone: 'inner-gates',
    name: { en: 'North Inner Gate & Sacrificial Tables', ko: '북쪽 안뜰 문간과 제물 상' },
    verses: { en: 'Ezek 40:35–43', ko: '겔 40:35–43' },
    confidence: 'explicit',
    dimensionsCubits: {
      length: 50,
      width: 25,
      height: 20,
      note: {
        en: '8 slaughtering tables + 4 hewn stone tables (1.5×1.5×1c) + washing room',
        ko: '도살용 상 8개 + 다듬은 돌 상 4개(1.5×1.5×1) + 씻는 방',
      },
    },
    summary: {
      en: 'Primary sacrificial preparation gate featuring an adjoining washing chamber, 8 slaughtering tables, and 4 hewn-stone instrument tables.',
      ko: '제물을 씻는 방과 8개의 제물 잡는 상, 4개의 다듬은 돌 상(1.5×1.5×1규빗)이 배치된 북쪽 안뜰 문간입니다.',
    },
    cameraTarget: [0, 12, -75],
    cameraOffset: [55, 38, -55],
    bounds: boundsById('gate-inner-north'),
  },
  {
    id: 'gate-inner-south',
    zone: 'inner-gates',
    name: { en: 'South Inner Gate', ko: '남쪽 안뜰 문간' },
    verses: { en: 'Ezek 40:28–31', ko: '겔 40:28–31' },
    confidence: 'explicit',
    dimensionsCubits: { length: 50, width: 25, height: 20 },
    summary: {
      en: 'Southern 50×25 cubit inner gatehouse ascended by 8 steps from the South Outer Court.',
      ko: '남쪽 바깥뜰에서 8계단을 올라 안뜰로 진입하는 50×25규빗 문간입니다.',
    },
    cameraTarget: [0, 12, 75],
    cameraOffset: [55, 38, 55],
    bounds: boundsById('gate-inner-south'),
  },
  {
    id: 'inner-court',
    zone: 'inner-court',
    name: {
      en: 'Inner Court (100 × 100) & Priests’ Chambers',
      ko: '안뜰 (100 × 100 규빗)과 제사장 방',
    },
    verses: { en: 'Ezek 40:44–47', ko: '겔 40:44–47' },
    confidence: 'explicit',
    dimensionsCubits: { length: 100, width: 100 },
    summary: {
      en: '100 × 100 cubit paved terrace reserved for the Zadokite priesthood, containing two chambers near the inner gates and centered on the Altar.',
      ko: '사독 자손 제사장들을 위해 구별된 100×100규빗 정사각형 뜰로, 북문과 남문 곁의 방들과 중앙 번제단을 품고 있습니다.',
    },
    cameraTarget: [0, 9, 0],
    cameraOffset: [95, 75, 95],
    bounds: INNER_COURT_BOUNDS,
  },
  {
    id: 'altar-burnt-offering',
    zone: 'altar',
    name: { en: 'Altar of Burnt Offering (Har’el)', ko: '번제단 (하르엘 / 아리엘)' },
    verses: { en: 'Ezek 43:13–17', ko: '겔 43:13–17' },
    confidence: 'explicit',
    dimensionsCubits: {
      length: 18,
      width: 18,
      height: 11,
      note: {
        en: 'Stepped tiers: 18×18×1 base · 16×16×2 · 14×14×4 · 12×12×4 hearth + 4 horns · east steps',
        ko: '계단식 단: 밑단 18×18×1 · 2단 16×16×2 · 3단 14×14×4 · 화덕 12×12×4 + 네 뿔 · 동향 계단',
      },
    },
    summary: {
      en: 'Ziggurat-stepped stone altar standing at the geometric center of the temple square, crowned with four corner horns and ascended from the east.',
      ko: '성전 전체 구역의 기하학적 중심에 서 있는 4단 계단식 석조 제단으로, 네 모서리 뿔과 동쪽을 향한 계단을 갖추고 있습니다.',
    },
    cameraTarget: [0, 13, 0],
    cameraOffset: [26, 18, 26],
    bounds: { minX: -9, maxX: 9, minZ: -9, maxZ: 9 },
  },
  {
    id: 'sanctuary-ulam',
    zone: 'sanctuary',
    name: { en: 'Ulam (Temple Vestibule & Pillars)', ko: '울람 (성소 현관과 두 기둥)' },
    verses: { en: 'Ezek 40:48–49; 41:25–26', ko: '겔 40:48–49; 41:25–26' },
    confidence: 'derived',
    dimensionsCubits: {
      length: 12,
      width: 20,
      height: 34,
      note: {
        en: '10 steps ascending 6c platform · 14c doorway · 2 flanking pillars · wooden overhang',
        ko: '6규빗 지대 위 10계단 · 14규빗 출입구 · 양옆 두 기둥 · 나무 현관 들보',
      },
    },
    summary: {
      en: 'Monumental portico raised 6 cubits above the Inner Court on 10 wide steps, framed by two free-standing pillars and a 14-cubit portal.',
      ko: '안뜰보다 6규빗 높은 기단 위에 10계단으로 올라가는 현관으로, 양옆에 세운 두 기둥과 14규빗 너비의 문이 있습니다.',
    },
    scholarlyNote: {
      en: 'LXX reads 12 cubits deep and 10 steps (completing the exact 100c sanctuary length and 25 total steps); MT reads 11 cubits.',
      ko: 'LXX는 깊이 12규빗과 10계단을 기록하여 성소 총 길이 100규빗 및 총 25계단과 정확히 맞아떨어집니다(MT는 11규빗).',
    },
    cameraTarget: [-56, 22, 0],
    cameraOffset: [42, 24, 40],
    bounds: { minX: -67, maxX: -40, minZ: -15, maxZ: 15 },
  },
  {
    id: 'sanctuary-hekhal',
    zone: 'sanctuary',
    name: { en: 'Hekhal (Holy Place · 40 × 20)', ko: '헤칼 (성소 · 40 × 20 규빗)' },
    verses: { en: 'Ezek 41:1–2, 15–24', ko: '겔 41:1–2, 15–24' },
    confidence: 'explicit',
    dimensionsCubits: {
      length: 40,
      width: 20,
      height: 30,
      note: {
        en: '6c thick front wall · 10c folding double doors · 3×2×2c wooden table before Debir',
        ko: '전면 벽 두께 6규빗 · 10규빗 접이식 이중문 · 지성소 앞 3×2×2 나무 제단/상',
      },
    },
    summary: {
      en: 'Cedar-paneled main sanctuary hall (40 × 20 cubits) housing only the 3-cubit-high wooden altar/table before the Most Holy Place.',
      ko: '백향목으로 판벽을 두른 40×20규빗의 성소 본당으로, 지성소 앞에 높이 3규빗의 나무 제단(상)만이 놓여 있습니다.',
    },
    scholarlyNote: {
      en: 'Unlike Exodus/1 Kings, Ezekiel omits the Menorah, Table of Showbread, and Ark, mentioning only the wooden altar/table (41:22). Vertical height (30c) follows 1 Kgs 6:2.',
      ko: '출애굽기·열왕기상과 달리 에스겔서는 등잔대·떡상·언약궤를 언급하지 않고 오직 나무 단(41:22)만 기록합니다. 높이 30규빗은 왕상 6:2 비례입니다.',
    },
    cameraTarget: [-93, 24, 0],
    cameraOffset: [58, 38, 58],
    bounds: { minX: -113, maxX: -73, minZ: -10, maxZ: 10 },
  },
  {
    id: 'sanctuary-debir',
    zone: 'sanctuary',
    name: { en: 'Debir (Most Holy Place · 20 × 20)', ko: '드비르 (지성소 · 20 × 20 규빗)' },
    verses: { en: 'Ezek 41:3–4, 23–24', ko: '겔 41:3–4, 23–24' },
    confidence: 'explicit',
    dimensionsCubits: {
      length: 20,
      width: 20,
      height: 20,
      note: {
        en: '2c partition wall · 6c doorway with folding cedar leaves',
        ko: '2규빗 칸막이 벽 · 6규빗 접이식 백향목 문',
      },
    },
    summary: {
      en: 'Innermost 20 × 20 cubit square sanctuary entered through a 6-cubit doorway in the 2-cubit partition wall.',
      ko: '2규빗 두께의 벽과 6규빗 문을 통해 들어가는 20×20규빗 정사각형의 가장 거룩한 지성소입니다.',
    },
    cameraTarget: [-125, 22, 0],
    cameraOffset: [42, 30, 42],
    bounds: { minX: -135, maxX: -115, minZ: -10, maxZ: 10 },
  },
  {
    id: 'sanctuary-side-chambers',
    zone: 'sanctuary',
    name: { en: '3-Story Side Chambers (90 Rooms)', ko: '3층 골방 (총 90개 방)' },
    verses: { en: 'Ezek 41:5–11', ko: '겔 41:5–11' },
    confidence: 'explicit',
    dimensionsCubits: {
      length: 100,
      width: 50,
      height: 18,
      note: {
        en: '30 chambers × 3 stories wrapping N, W, S · widths widen 4c → 5c → 6c on stepped ledges',
        ko: '북·서·남 삼면 3층 × 30개 = 90방 · 턱진 벽을 따라 위층으로 갈수록 4→5→6규빗으로 확장',
      },
    },
    summary: {
      en: 'Three tiers of 30 chambers wrapping the North, West, and South walls of the Sanctuary. Upper floors widen inward onto recessed stone ledges so beams never pierce the holy wall.',
      ko: '성소의 북·서·남 삼면을 감싸는 3층 각 30개의 골방입니다. 들보가 성소 벽을 뚫지 않도록 벽체 턱에 얹혀 위층일수록 넓어집니다.',
    },
    cameraTarget: [-105, 22, 0],
    cameraOffset: [-75, 58, 75],
    bounds: SANCTUARY_SPEC.bounds,
  },
  {
    id: 'priests-blocks',
    zone: 'priests-blocks',
    name: { en: 'Twin Priests’ Chambers (North & South)', ko: '남북 제사장 방 (3층 계단식)' },
    verses: { en: 'Ezek 42:1–14', ko: '겔 42:1–14' },
    confidence: 'derived',
    dimensionsCubits: {
      length: 100,
      width: 50,
      height: 18,
      note: {
        en: 'Mirror-image 3-story terraced blocks flanking the Sanctuary · 10c central walkway (LXX)',
        ko: '성소 남북 대칭 3층 테라스식 구조 · 중앙 10규빗 통로(LXX)',
      },
    },
    summary: {
      en: 'Pair of three-story priestly refectories and vestries flanking the north and south 20-cubit yards, with receding upper galleries and no ground-floor pillars.',
      ko: '성소 북쪽과 남쪽 20규빗 뜰 너머에 대칭으로 서 있는 3층 건물로, 위층으로 갈수록 좁아지는 회랑(난간)을 두며 거룩한 제물을 먹고 성의를 갈아입는 곳입니다.',
    },
    cameraTarget: [-100, 18, -75],
    cameraOffset: [80, 58, -80],
    bounds: PRIESTS_BLOCKS.north,
  },
  {
    id: 'western-building',
    zone: 'western-building',
    name: { en: 'Western Building (Binyān · 70 × 90)', ko: '서쪽 건물 (빈얀 · 외곽 80 × 100)' },
    verses: { en: 'Ezek 41:12–15', ko: '겔 41:12–15' },
    confidence: 'explicit',
    dimensionsCubits: {
      length: 80,
      width: 100,
      height: 22,
      note: {
        en: 'Interior 70 × 90c surrounded by 5c walls · separated from Temple by 20c Gizrâ yard',
        ko: '내부 70×90규빗 + 5규빗 외벽 · 성전과는 20규빗 빈 터(기즈라)로 분리',
      },
    },
    summary: {
      en: 'Monumental 80 × 100 cubit rectangular building behind the 20-cubit Separate Area at the western edge of the 500-cubit complex.',
      ko: '성전 서쪽 20규빗 빈 터 너머 500규빗 구역의 서쪽 끝을 채우는 80×100규빗(내부 70×90규빗) 건물입니다.',
    },
    scholarlyNote: {
      en: 'Scripture records its exact plan dimensions (70×90 interior, 5c walls) but omits its function, doors, and height.',
      ko: '성경은 평면 치수(내부 70×90, 벽 5규빗)만 명시하고 용도·출입문·높이는 침묵합니다.',
    },
    cameraTarget: [-210, 14, 0],
    cameraOffset: [85, 65, 85],
    bounds: WESTERN_BUILDING_SPEC.exteriorBounds,
  },
  {
    id: 'temple-river',
    zone: 'river',
    name: { en: 'River Flowing from the Threshold', ko: '성전 문지방에서 흐르는 생명수 강' },
    verses: { en: 'Ezek 47:1–12', ko: '겔 47:1–12' },
    confidence: 'derived',
    dimensionsCubits: {
      note: {
        en: 'Emerges under Sanctuary threshold → south of Altar → under south side of East Gate → eastward',
        ko: '성소 문지방 밑에서 발원 → 제단 남쪽 → 동문 남쪽 곁을 지나 동쪽으로 흘러나감',
      },
    },
    summary: {
      en: 'Healing stream trickling from beneath the eastern threshold of the Sanctuary, passing south of the Altar and exiting south of the East Gate before deepening toward the Jordan Rift.',
      ko: '성소 동쪽 문지방 아래에서 솟아나 제단 남쪽과 동문 남쪽을 지나 동쪽으로 흐르며 나무들을 살리는 생명수의 물줄기입니다.',
    },
    cameraTarget: [110, 8, 18],
    cameraOffset: [95, 60, 105],
    bounds: { minX: -50, maxX: 370, minZ: 0, maxZ: 40 },
  },
];

export function getElementById(id: string | null): TempleElementSpec | undefined {
  if (!id) return undefined;
  return TEMPLE_ELEMENTS.find((el) => el.id === id);
}
