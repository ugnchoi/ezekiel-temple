import * as THREE from 'three';

/**
 * Shared horizontal section-cut clipping plane (in world meters, normal pointing -Y).
 * When cutaway is disabled, constant is set to +1e6 so nothing is clipped.
 */
export const SECTION_CLIP_PLANE = new THREE.Plane(new THREE.Vector3(0, -1, 0), 1e6);

export function updateClipPlane(enabled: boolean, heightCubits: number, cubitMeters: number): void {
  SECTION_CLIP_PLANE.constant = enabled ? heightCubits * cubitMeters : 1e6;
}

const SHARED_CLIPPING_PLANES = [SECTION_CLIP_PLANE];

export const TEMPLE_MATERIALS = {
  limestone: new THREE.MeshStandardMaterial({
    name: 'JerusalemLimestone',
    color: '#d9ceb8',
    roughness: 0.86,
    metalness: 0.02,
    clippingPlanes: SHARED_CLIPPING_PLANES,
    clipShadows: true,
  }),
  limestoneLight: new THREE.MeshStandardMaterial({
    name: 'JerusalemLimestoneSanctuary',
    color: '#e5dcc9',
    roughness: 0.8,
    metalness: 0.03,
    clippingPlanes: SHARED_CLIPPING_PLANES,
    clipShadows: true,
  }),
  limestoneAshlar: new THREE.MeshStandardMaterial({
    name: 'AshlarStoneTrim',
    color: '#c9bca3',
    roughness: 0.88,
    metalness: 0.03,
    clippingPlanes: SHARED_CLIPPING_PLANES,
    clipShadows: true,
  }),
  pavementStone: new THREE.MeshStandardMaterial({
    name: 'CourtPavement',
    color: '#bdb19b',
    roughness: 0.9,
    metalness: 0.02,
    clippingPlanes: SHARED_CLIPPING_PLANES,
    clipShadows: true,
  }),
  innerPavement: new THREE.MeshStandardMaterial({
    name: 'InnerCourtPavement',
    color: '#cfc4ae',
    roughness: 0.84,
    metalness: 0.02,
    clippingPlanes: SHARED_CLIPPING_PLANES,
    clipShadows: true,
  }),
  basaltDark: new THREE.MeshStandardMaterial({
    name: 'BasaltHearthStone',
    color: '#46433e',
    roughness: 0.92,
    metalness: 0.06,
    clippingPlanes: SHARED_CLIPPING_PLANES,
    clipShadows: true,
  }),
  cedarWood: new THREE.MeshStandardMaterial({
    name: 'LebanonCedar',
    color: '#7a4b2c',
    roughness: 0.72,
    metalness: 0.04,
    clippingPlanes: SHARED_CLIPPING_PLANES,
    clipShadows: true,
  }),
  bronze: new THREE.MeshStandardMaterial({
    name: 'BurnishedBronze',
    color: '#9c7338',
    roughness: 0.38,
    metalness: 0.76,
    clippingPlanes: SHARED_CLIPPING_PLANES,
    clipShadows: true,
  }),
  goldSeal: new THREE.MeshStandardMaterial({
    name: 'SealedGateGold',
    color: '#c89d54',
    roughness: 0.3,
    metalness: 0.85,
    clippingPlanes: SHARED_CLIPPING_PLANES,
    clipShadows: true,
  }),
  water: new THREE.MeshStandardMaterial({
    name: 'EzekielRiverWater',
    color: '#3f989c',
    roughness: 0.18,
    metalness: 0.12,
    transparent: true,
    opacity: 0.86,
    clippingPlanes: SHARED_CLIPPING_PLANES,
    clipShadows: true,
  }),
  foliage: new THREE.MeshStandardMaterial({
    name: 'RiverbankTrees',
    color: '#5c7c4f',
    roughness: 0.88,
    metalness: 0.0,
    clippingPlanes: SHARED_CLIPPING_PLANES,
    clipShadows: true,
  }),
  terrainSand: new THREE.MeshStandardMaterial({
    name: 'TempleMountPlateau',
    color: '#8f846f',
    roughness: 0.96,
    metalness: 0.0,
    clippingPlanes: SHARED_CLIPPING_PLANES,
    clipShadows: true,
  }),
  highlightOverlay: new THREE.MeshStandardMaterial({
    name: 'SelectionHighlight',
    color: '#c89d54',
    emissive: '#c89d54',
    emissiveIntensity: 0.28,
    roughness: 0.65,
    metalness: 0.1,
    clippingPlanes: SHARED_CLIPPING_PLANES,
    clipShadows: true,
  }),
} as const;
