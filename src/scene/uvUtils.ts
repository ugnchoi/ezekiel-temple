import * as THREE from 'three';

function assertPositiveFinite(value: number, label: string): void {
  if (!Number.isFinite(value) || value <= 0) {
    throw new RangeError(`${label} must be a finite positive number (received ${String(value)})`);
  }
}

/**
 * Scales a box-like BufferGeometry's UV attribute in-place so textures tile at
 * a uniform world-cubit spacing across all three orthogonal face axes.
 *
 * Face axis mapping matches Three.js `BoxGeometry.buildPlane`:
 * - ±X faces: U along Z (`sz`), V along Y (`sy`)
 * - ±Y faces: U along X (`sx`), V along Z (`sz`)
 * - ±Z faces: U along X (`sx`), V along Y (`sy`)
 */
export function scaleBoxGeometryUVs(
  geometry: THREE.BufferGeometry,
  sx: number,
  sy: number,
  sz: number,
  tileCubits = 4,
): THREE.BufferGeometry {
  assertPositiveFinite(sx, 'sx');
  assertPositiveFinite(sy, 'sy');
  assertPositiveFinite(sz, 'sz');
  assertPositiveFinite(tileCubits, 'tileCubits');

  const normal = geometry.getAttribute('normal');
  const uv = geometry.getAttribute('uv');
  if (!normal || !uv) {
    return geometry;
  }

  const uScaleX = sz / tileCubits;
  const vScaleX = sy / tileCubits;
  const uScaleY = sx / tileCubits;
  const vScaleY = sz / tileCubits;
  const uScaleZ = sx / tileCubits;
  const vScaleZ = sy / tileCubits;

  for (let i = 0; i < uv.count; i += 1) {
    const nx = Math.abs(normal.getX(i));
    const ny = Math.abs(normal.getY(i));
    const nz = Math.abs(normal.getZ(i));

    let uScale: number;
    let vScale: number;
    if (nx >= ny && nx >= nz) {
      uScale = uScaleX;
      vScale = vScaleX;
    } else if (ny >= nx && ny >= nz) {
      uScale = uScaleY;
      vScale = vScaleY;
    } else {
      uScale = uScaleZ;
      vScale = vScaleZ;
    }

    uv.setXY(i, uv.getX(i) * uScale, uv.getY(i) * vScale);
  }

  uv.needsUpdate = true;
  return geometry;
}

/**
 * Creates a `THREE.BoxGeometry` whose UVs are scaled to `tileCubits` per tile
 * along every face axis.
 */
export function createTiledBoxGeometry(
  sx: number,
  sy: number,
  sz: number,
  tileCubits = 4,
  widthSegments = 1,
  heightSegments = 1,
  depthSegments = 1,
): THREE.BoxGeometry {
  const geometry = new THREE.BoxGeometry(sx, sy, sz, widthSegments, heightSegments, depthSegments);
  return scaleBoxGeometryUVs(geometry, sx, sy, sz, tileCubits) as THREE.BoxGeometry;
}
