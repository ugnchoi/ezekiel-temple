import type { Bounds2D } from './types';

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
