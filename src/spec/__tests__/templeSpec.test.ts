import { describe, expect, it } from 'vitest';
import {
  ALTAR_TIERS,
  COMPLEX_HALF,
  COMPLEX_SIZE,
  CORNER_KITCHENS,
  GATE_PLACEMENTS,
  GATE_SPEC,
  getSurfaceHeightAt,
  OUTER_CHAMBERS,
  PRIESTS_BLOCKS,
  SANCTUARY_SPEC,
  SEPARATE_AREA_BOUNDS,
  TEMPLE_ELEMENTS,
  WESTERN_BUILDING_SPEC,
  Y_GROUND,
  Y_INNER,
  Y_OUTER,
  Y_TEMPLE,
} from '../templeSpec';
import type { Bounds2D } from '../types';
import { CUBIT_STANDARDS, cubitsToUnit, formatDimension } from '../units';

function overlaps(a: Bounds2D, b: Bounds2D): boolean {
  const eps = 1e-6;
  return (
    a.minX < b.maxX - eps && a.maxX > b.minX + eps && a.minZ < b.maxZ - eps && a.maxZ > b.minZ + eps
  );
}

describe('Ezekiel 40–48 parametric specification', () => {
  it('sums to exact 500 × 500 cubits on both E–W and N–S axes', () => {
    const ewSum =
      GATE_SPEC.length + // East Outer Gate (50)
      100 + // East Outer Court
      GATE_SPEC.length + // East Inner Gate (50)
      100 + // Inner Court
      100 + // Sanctuary
      20 + // Separate Area (Gizra)
      (WESTERN_BUILDING_SPEC.exteriorBounds.maxX - WESTERN_BUILDING_SPEC.exteriorBounds.minX); // 80
    expect(ewSum).toBe(COMPLEX_SIZE);

    const nsSum =
      GATE_SPEC.length + // North Outer Gate (50)
      100 + // North Outer Court
      GATE_SPEC.length + // North Inner Gate (50)
      100 + // Inner Court
      GATE_SPEC.length + // South Inner Gate (50)
      100 + // South Outer Court
      GATE_SPEC.length; // South Outer Gate (50)
    expect(nsSum).toBe(COMPLEX_SIZE);
  });

  it('matches exact 50 × 25 gatehouse anatomy', () => {
    const lengthSum =
      GATE_SPEC.outerThreshold +
      GATE_SPEC.guardroomLength * 3 +
      GATE_SPEC.pierLength * 2 +
      GATE_SPEC.innerThreshold +
      GATE_SPEC.vestibuleDepth +
      GATE_SPEC.vestibuleEndJamb;
    expect(lengthSum).toBe(50);

    const widthSum = GATE_SPEC.guardroomDepth * 2 + GATE_SPEC.corridorWidth;
    expect(widthSum).toBe(25);
  });

  it('matches exact 100 × 50 Sanctuary interior/wall sums', () => {
    const s = SANCTUARY_SPEC.ewSegments;
    const ewSum =
      s.ulamWall +
      s.ulam +
      s.hekhalWall +
      s.hekhal +
      s.partitionWall +
      s.debir +
      s.rearWall +
      s.rearChamber +
      s.rearOuterWall;
    expect(ewSum).toBe(100);

    const n = SANCTUARY_SPEC.nsSegments;
    const nsSum = n.outerWall * 2 + n.sideChamber * 2 + n.mainWall * 2 + n.interior;
    expect(nsSum).toBe(50);

    expect(SANCTUARY_SPEC.sideChamberCountPerFloor * 3).toBe(90);
  });

  it('verifies Altar tiers sum to 11 cubits and steps total 25', () => {
    const altarHeight = ALTAR_TIERS.reduce((acc, tier) => acc + tier.height, 0);
    expect(altarHeight).toBe(11);

    const outerGate = GATE_PLACEMENTS.find((g) => g.kind === 'outer');
    const innerGate = GATE_PLACEMENTS.find((g) => g.kind === 'inner');
    expect(outerGate).toBeDefined();
    expect(innerGate).toBeDefined();
    const outerSteps = outerGate?.stepCount ?? 0;
    const innerSteps = innerGate?.stepCount ?? 0;
    const sanctuarySteps = SANCTUARY_SPEC.steps.count;
    expect(outerSteps).toBe(7);
    expect(innerSteps).toBe(8);
    expect(sanctuarySteps).toBe(10);
    expect(outerSteps + innerSteps + sanctuarySteps).toBe(25);
  });

  it('verifies counts and non-overlapping footprints inside 500×500 bounds', () => {
    expect(GATE_PLACEMENTS).toHaveLength(6);
    expect(CORNER_KITCHENS).toHaveLength(4);
    expect(OUTER_CHAMBERS).toHaveLength(30);

    const outerWallInnerBox: Bounds2D = {
      minX: -COMPLEX_HALF + 6,
      maxX: COMPLEX_HALF - 6,
      minZ: -COMPLEX_HALF + 6,
      maxZ: COMPLEX_HALF - 6,
    };

    for (const kitchen of CORNER_KITCHENS) {
      expect(kitchen.bounds.minX).toBeGreaterThanOrEqual(outerWallInnerBox.minX);
      expect(kitchen.bounds.maxX).toBeLessThanOrEqual(outerWallInnerBox.maxX);
      expect(kitchen.bounds.minZ).toBeGreaterThanOrEqual(outerWallInnerBox.minZ);
      expect(kitchen.bounds.maxZ).toBeLessThanOrEqual(outerWallInnerBox.maxZ);
    }

    for (const chamber of OUTER_CHAMBERS) {
      for (const gate of GATE_PLACEMENTS) {
        expect(overlaps(chamber.bounds, gate.bounds)).toBe(false);
      }
      for (const kitchen of CORNER_KITCHENS) {
        expect(overlaps(chamber.bounds, kitchen.bounds)).toBe(false);
      }
    }

    // Sanctuary, Gizra, Western Building, and Priests' blocks do not overlap
    expect(overlaps(SANCTUARY_SPEC.bounds, SEPARATE_AREA_BOUNDS)).toBe(false);
    expect(overlaps(SEPARATE_AREA_BOUNDS, WESTERN_BUILDING_SPEC.exteriorBounds)).toBe(false);
    expect(overlaps(SANCTUARY_SPEC.bounds, PRIESTS_BLOCKS.north)).toBe(false);
    expect(overlaps(SANCTUARY_SPEC.bounds, PRIESTS_BLOCKS.south)).toBe(false);
  });

  it('computes accurate terrace and step elevations in getSurfaceHeightAt', () => {
    expect(getSurfaceHeightAt(300, 0)).toBe(Y_GROUND);
    expect(getSurfaceHeightAt(253.5, 0)).toBeCloseTo((Y_GROUND + Y_OUTER) / 2, 5);
    expect(getSurfaceHeightAt(150, 0)).toBe(Y_OUTER);
    expect(getSurfaceHeightAt(104, 0)).toBeCloseTo((Y_OUTER + Y_INNER) / 2, 5);
    expect(getSurfaceHeightAt(0, 0)).toBe(Y_INNER);
    expect(getSurfaceHeightAt(-45, 0)).toBeCloseTo((Y_INNER + Y_TEMPLE) / 2, 5);
    expect(getSurfaceHeightAt(-100, 0)).toBe(Y_TEMPLE);
  });

  it('converts cubits cleanly across display units and standards', () => {
    const royalMeters = CUBIT_STANDARDS['royal-52.5'].meters;
    expect(cubitsToUnit(500, 'meters', royalMeters)).toBeCloseTo(262.5, 4);
    expect(cubitsToUnit(3000, 'reeds', royalMeters)).toBeCloseTo(500, 4);
    expect(formatDimension(50, 'cubits', royalMeters, 'en')).toBe('50 c');
    expect(formatDimension(50, 'cubits', royalMeters, 'ko')).toBe('50 규빗');
  });

  it('has unique element IDs in TEMPLE_ELEMENTS', () => {
    const ids = TEMPLE_ELEMENTS.map((e) => e.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});
