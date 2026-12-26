import { useThree } from '@react-three/fiber';
import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { Sky } from 'three/examples/jsm/objects/Sky.js';
import { CUBIT_STANDARDS } from '../spec/units';
import { useTempleStore } from '../store/useTempleStore';

export interface LevantineSunState {
  t: number;
  sunPos: [number, number, number];
  sunDirection: [number, number, number];
  sunIntensity: number;
  sunColorHex: string;
  fogColorHex: string;
  turbidity: number;
  rayleigh: number;
  mieCoefficient: number;
  mieDirectionalG: number;
  exposure: number;
}

const LOW_SUN_FOG = new THREE.Color('#b89476');
const MIDDAY_FOG = new THREE.Color('#cfc7b8');

/**
 * Computes Levantine sun position, atmospheric scattering parameters, fog haze,
 * and tone-mapping exposure for an hour in `[6..18.5]`.
 */
export function computeLevantineSun(sunTime: number): LevantineSunState {
  const t = Math.max(0, Math.min(1, (sunTime - 6) / 12.5));
  const arc = Math.sin(t * Math.PI);
  const warmth = 1 - arc;

  const elevation = arc * 1.15 + 0.18;
  const azimuth = (t - 0.5) * Math.PI * 0.95;
  const dist = 320;
  const x = Math.sin(azimuth) * Math.cos(elevation) * dist;
  const y = Math.sin(elevation) * dist;
  const z = Math.cos(azimuth) * Math.cos(elevation) * dist * 0.65;

  const dir = new THREE.Vector3(x, y, z).normalize();
  const sunColor = new THREE.Color().setHSL(0.1 - warmth * 0.03, 0.3 + warmth * 0.35, 0.92);
  const fogColor = LOW_SUN_FOG.clone().lerp(MIDDAY_FOG, arc);

  return {
    t,
    sunPos: [x, y, z],
    sunDirection: [dir.x, dir.y, dir.z],
    sunIntensity: 2.1 + arc * 0.9,
    sunColorHex: `#${sunColor.getHexString()}`,
    fogColorHex: `#${fogColor.getHexString()}`,
    turbidity: 4.5 - arc * 2.1,
    rayleigh: 2.2 - arc * 1.1,
    mieCoefficient: 0.006 - arc * 0.003,
    mieDirectionalG: 0.82,
    exposure: 1.12 - arc * 0.16,
  };
}

function setUniformValue(
  uniforms: Record<string, THREE.IUniform | undefined>,
  key: string,
  value: number,
): void {
  const uniform = uniforms[key];
  if (uniform) {
    uniform.value = value;
  }
}

function applySkyUniforms(sky: Sky, sun: LevantineSunState, showSunDisc: boolean): void {
  const uniforms = sky.material.uniforms as Record<string, THREE.IUniform | undefined>;
  const sunPosition = uniforms.sunPosition;
  if (sunPosition?.value instanceof THREE.Vector3) {
    sunPosition.value.set(sun.sunDirection[0], sun.sunDirection[1], sun.sunDirection[2]);
  }
  setUniformValue(uniforms, 'turbidity', sun.turbidity);
  setUniformValue(uniforms, 'rayleigh', sun.rayleigh);
  setUniformValue(uniforms, 'mieCoefficient', sun.mieCoefficient);
  setUniformValue(uniforms, 'mieDirectionalG', sun.mieDirectionalG);
  setUniformValue(uniforms, 'cloudCoverage', 0.22);
  setUniformValue(uniforms, 'cloudDensity', 0.32);
  setUniformValue(uniforms, 'cloudElevation', 0.55);
  setUniformValue(uniforms, 'showSunDisc', showSunDisc ? 1 : 0);
}

/**
 * Offline procedural Levantine sky dome, PMREM environment IBL, atmospheric fog,
 * and key sunlight rig. Mounted outside `<TempleRoot />` so neither sky nor
 * lights enter `.glb` exports.
 */
export function SkyEnvironment() {
  const gl = useThree((s) => s.gl);
  const scene = useThree((s) => s.scene);
  const sunTime = useTempleStore((s) => s.sunTime);
  const cubitStandard = useTempleStore((s) => s.cubitStandard);

  const cubitMeters = CUBIT_STANDARDS[cubitStandard].meters;
  const shadowExtent = 290 * cubitMeters;
  const sun = useMemo(() => computeLevantineSun(sunTime), [sunTime]);
  const iblBucket = Math.round(sunTime * 4) / 4;

  const visibleSky = useMemo(() => {
    const sky = new Sky();
    sky.name = 'LevantineSkyDome';
    sky.scale.setScalar(10000);
    return sky;
  }, []);

  useEffect(() => {
    applySkyUniforms(visibleSky, sun, true);
  }, [visibleSky, sun]);

  useEffect(() => {
    return () => {
      visibleSky.geometry.dispose();
      visibleSky.material.dispose();
    };
  }, [visibleSky]);

  useEffect(() => {
    gl.toneMappingExposure = sun.exposure;
  }, [gl, sun.exposure]);

  // Generate offline PMREM IBL from procedural Sky (no sun disc) + warm limestone bounce dome
  useEffect(() => {
    const envSun = computeLevantineSun(iblBucket);
    const envScene = new THREE.Scene();

    const envSky = new Sky();
    envSky.scale.setScalar(1000);
    applySkyUniforms(envSky, envSun, false);
    envScene.add(envSky);

    const groundGeo = new THREE.SphereGeometry(
      500,
      24,
      12,
      0,
      Math.PI * 2,
      Math.PI / 2,
      Math.PI / 2,
    );
    const groundMat = new THREE.MeshBasicMaterial({ color: '#b9aa90', side: THREE.BackSide });
    const groundDome = new THREE.Mesh(groundGeo, groundMat);
    envScene.add(groundDome);

    const pmrem = new THREE.PMREMGenerator(gl);
    const envRT = pmrem.fromScene(envScene, 0.04);
    scene.environment = envRT.texture;
    scene.environmentIntensity = 0.72;

    return () => {
      if (scene.environment === envRT.texture) {
        scene.environment = null;
      }
      envRT.dispose();
      pmrem.dispose();
      envSky.geometry.dispose();
      envSky.material.dispose();
      groundGeo.dispose();
      groundMat.dispose();
    };
  }, [gl, scene, iblBucket]);

  return (
    <>
      <primitive object={visibleSky} />
      <fog attach="fog" args={[sun.fogColorHex, 480, 1850]} />
      <hemisphereLight args={['#f6f0e2', '#6a5d4a', 0.65]} />
      <ambientLight intensity={0.14} color="#efe7d6" />
      <directionalLight
        position={sun.sunPos}
        intensity={sun.sunIntensity}
        color={sun.sunColorHex}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-radius={2.5}
        shadow-bias={-0.0004}
        shadow-normalBias={0.04}
        shadow-camera-near={10}
        shadow-camera-far={900}
        shadow-camera-left={-shadowExtent}
        shadow-camera-right={shadowExtent}
        shadow-camera-top={shadowExtent}
        shadow-camera-bottom={-shadowExtent}
      />
    </>
  );
}
