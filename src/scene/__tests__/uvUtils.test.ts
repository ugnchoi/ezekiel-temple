import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import { createTiledBoxGeometry, scaleBoxGeometryUVs } from '../uvUtils';

function getFaceMaxUVs(geometry: THREE.BufferGeometry) {
  const normal = geometry.getAttribute('normal');
  const uv = geometry.getAttribute('uv');
  if (!normal || !uv) {
    throw new Error('Geometry is missing normal or uv attribute');
  }

  const max: Record<'px' | 'nx' | 'py' | 'ny' | 'pz' | 'nz', [number, number]> = {
    px: [0, 0],
    nx: [0, 0],
    py: [0, 0],
    ny: [0, 0],
    pz: [0, 0],
    nz: [0, 0],
  };

  for (let i = 0; i < uv.count; i += 1) {
    const nx = normal.getX(i);
    const ny = normal.getY(i);
    const nz = normal.getZ(i);
    const u = uv.getX(i);
    const v = uv.getY(i);

    let key: keyof typeof max;
    if (Math.abs(nx) >= Math.abs(ny) && Math.abs(nx) >= Math.abs(nz)) {
      key = nx >= 0 ? 'px' : 'nx';
    } else if (Math.abs(ny) >= Math.abs(nx) && Math.abs(ny) >= Math.abs(nz)) {
      key = ny >= 0 ? 'py' : 'ny';
    } else {
      key = nz >= 0 ? 'pz' : 'nz';
    }

    max[key][0] = Math.max(max[key][0], u);
    max[key][1] = Math.max(max[key][1], v);
  }

  return max;
}

describe('uvUtils', () => {
  it('scales all 6 orthogonal faces of an asymmetric box uniformly', () => {
    const geometry = new THREE.BoxGeometry(20, 12, 6);
    const returned = scaleBoxGeometryUVs(geometry, 20, 12, 6, 4);
    expect(returned).toBe(geometry);

    const max = getFaceMaxUVs(geometry);
    expect(max.px[0]).toBeCloseTo(1.5, 6);
    expect(max.px[1]).toBeCloseTo(3.0, 6);
    expect(max.nx[0]).toBeCloseTo(1.5, 6);
    expect(max.nx[1]).toBeCloseTo(3.0, 6);

    expect(max.py[0]).toBeCloseTo(5.0, 6);
    expect(max.py[1]).toBeCloseTo(1.5, 6);
    expect(max.ny[0]).toBeCloseTo(5.0, 6);
    expect(max.ny[1]).toBeCloseTo(1.5, 6);

    expect(max.pz[0]).toBeCloseTo(5.0, 6);
    expect(max.pz[1]).toBeCloseTo(3.0, 6);
    expect(max.nz[0]).toBeCloseTo(5.0, 6);
    expect(max.nz[1]).toBeCloseTo(3.0, 6);
  });

  it('scales multi-segment box UVs linearly including midpoints', () => {
    const geometry = new THREE.BoxGeometry(10, 8, 4, 2, 2, 2);
    scaleBoxGeometryUVs(geometry, 10, 8, 4, 2);

    const normal = geometry.getAttribute('normal');
    const uv = geometry.getAttribute('uv');
    expect(normal).toBeDefined();
    expect(uv).toBeDefined();
    if (!normal || !uv) return;

    const zMidValues: number[] = [];
    const zMax = getFaceMaxUVs(geometry).pz;
    expect(zMax[0]).toBeCloseTo(5.0, 6);
    expect(zMax[1]).toBeCloseTo(4.0, 6);

    for (let i = 0; i < uv.count; i += 1) {
      if (normal.getZ(i) > 0.9) {
        zMidValues.push(uv.getX(i));
      }
    }
    expect(zMidValues.some((val) => Math.abs(val - 2.5) < 1e-6)).toBe(true);
    expect(zMidValues.some((val) => Math.abs(val - 0) < 1e-6)).toBe(true);
    expect(zMidValues.some((val) => Math.abs(val - 5.0) < 1e-6)).toBe(true);
  });

  it('creates a tiled BoxGeometry via createTiledBoxGeometry', () => {
    const geometry = createTiledBoxGeometry(16, 8, 4, 4);
    expect(geometry).toBeInstanceOf(THREE.BoxGeometry);

    const max = getFaceMaxUVs(geometry);
    expect(max.px).toEqual([1, 2]);
    expect(max.py).toEqual([4, 1]);
    expect(max.pz).toEqual([4, 2]);
  });

  it('throws RangeError for non-positive or non-finite inputs', () => {
    const geometry = new THREE.BoxGeometry(1, 1, 1);
    expect(() => scaleBoxGeometryUVs(geometry, 1, 1, 1, 0)).toThrow(RangeError);
    expect(() => scaleBoxGeometryUVs(geometry, 1, 1, 1, -2)).toThrow(RangeError);
    expect(() => scaleBoxGeometryUVs(geometry, 1, 1, 1, Number.NaN)).toThrow(RangeError);
    expect(() => scaleBoxGeometryUVs(geometry, 0, 1, 1, 4)).toThrow(RangeError);
    expect(() => scaleBoxGeometryUVs(geometry, 1, -1, 1, 4)).toThrow(RangeError);
    expect(() => scaleBoxGeometryUVs(geometry, 1, 1, Number.POSITIVE_INFINITY, 4)).toThrow(
      RangeError,
    );
  });
});
