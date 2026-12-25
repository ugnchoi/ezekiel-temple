import { CameraControls, OrthographicCamera, PerspectiveCamera } from '@react-three/drei';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Suspense, useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { getSurfaceHeightAt } from '../spec/templeSpec';
import { CUBIT_STANDARDS } from '../spec/units';
import { useTempleStore } from '../store/useTempleStore';
import { TOUR_STOPS } from '../tour/tourStops';
import { TempleRoot } from './TempleRoot';

function SunAndSky() {
  const sunTime = useTempleStore((s) => s.sunTime);
  const cubitStandard = useTempleStore((s) => s.cubitStandard);
  const cubitMeters = CUBIT_STANDARDS[cubitStandard].meters;

  // Compute Levantine sun position from hour [6..18.5]
  const { sunPos, sunIntensity, sunColor } = useMemo(() => {
    const t = Math.max(0, Math.min(1, (sunTime - 6) / 12.5));
    const elevation = Math.sin(t * Math.PI) * 1.15 + 0.18;
    const azimuth = (t - 0.5) * Math.PI * 0.95;
    const dist = 320;
    const x = Math.sin(azimuth) * Math.cos(elevation) * dist;
    const y = Math.sin(elevation) * dist;
    const z = Math.cos(azimuth) * Math.cos(elevation) * dist * 0.65;
    const warmth = 1 - Math.sin(t * Math.PI);
    const color = new THREE.Color().setHSL(0.1 - warmth * 0.03, 0.3 + warmth * 0.35, 0.92);
    return {
      sunPos: [x, y, z] as [number, number, number],
      sunIntensity: 2.1 + Math.sin(t * Math.PI) * 0.9,
      sunColor: color,
    };
  }, [sunTime]);

  const shadowExtent = 290 * cubitMeters;

  return (
    <>
      <color attach="background" args={['#1a1e24']} />
      <fog attach="fog" args={['#1a1e24', 420, 1450]} />
      <hemisphereLight args={['#f4efe4', '#4d463c', 0.92]} />
      <ambientLight intensity={0.22} color="#efe7d6" />
      <directionalLight
        position={sunPos}
        intensity={sunIntensity}
        color={sunColor}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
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

function CameraDirector() {
  const controlsRef = useRef<React.ComponentRef<typeof CameraControls>>(null);
  const viewMode = useTempleStore((s) => s.viewMode);
  const focusRequest = useTempleStore((s) => s.focusRequest);
  const cubitStandard = useTempleStore((s) => s.cubitStandard);
  const enclosureMode = useTempleStore((s) => s.enclosureMode);
  const cubitMeters = CUBIT_STANDARDS[cubitStandard].meters;

  const currentPosRef = useRef(new THREE.Vector3());
  const currentTargetRef = useRef(new THREE.Vector3());
  const desiredPosRef = useRef(new THREE.Vector3());
  const desiredTargetRef = useRef(new THREE.Vector3());

  // Apply orthographic view presets cleanly when switching viewMode
  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls || viewMode === 'walk') return;

    const state = useTempleStore.getState();
    if (viewMode === 'orbit' && state.tourActive && state.tourCameraFollow) {
      return;
    }

    const s = cubitMeters;
    if (viewMode === 'plan') {
      const span = enclosureMode === 'dual-scale-500-reeds' ? 1600 * s : 290 * s;
      void controls.setLookAt(0, span * 1.4, 0.01, 0, 5 * s, 0, true);
    } else if (viewMode === 'elevation-east') {
      void controls.setLookAt(380 * s, 18 * s, 0, -20 * s, 16 * s, 0, true);
    } else if (viewMode === 'elevation-south') {
      void controls.setLookAt(0, 18 * s, 380 * s, -20 * s, 16 * s, 0, true);
    } else if (viewMode === 'orbit') {
      void controls.setLookAt(225 * s, 165 * s, 235 * s, -25 * s, 10 * s, 0, true);
    }
  }, [viewMode, cubitMeters, enclosureMode]);

  // Smoothly fly camera to clicked/selected element
  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls || !focusRequest || viewMode === 'walk') return;
    const s = cubitMeters;
    const [tx, ty, tz] = focusRequest.target;
    const [ox, oy, oz] = focusRequest.offset;
    void controls.setLookAt(
      (tx + ox) * s,
      (ty + oy) * s,
      (tz + oz) * s,
      tx * s,
      ty * s,
      tz * s,
      true,
    );
  }, [focusRequest, cubitMeters, viewMode]);

  // Frame-rate-independent guided tour camera choreography
  useFrame((_, delta) => {
    const controls = controlsRef.current;
    if (!controls) return;
    const state = useTempleStore.getState();
    if (!state.tourActive || !state.tourCameraFollow || state.viewMode !== 'orbit') {
      return;
    }

    const stop = TOUR_STOPS[state.tourStopIndex];
    if (!stop) return;

    const t = Math.max(0, Math.min(1, state.tourProgress));
    const ease = t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
    const s = CUBIT_STANDARDS[state.cubitStandard].meters;

    desiredPosRef.current.set(
      THREE.MathUtils.lerp(stop.camera.fromPos[0], stop.camera.toPos[0], ease) * s,
      THREE.MathUtils.lerp(stop.camera.fromPos[1], stop.camera.toPos[1], ease) * s,
      THREE.MathUtils.lerp(stop.camera.fromPos[2], stop.camera.toPos[2], ease) * s,
    );
    desiredTargetRef.current.set(
      THREE.MathUtils.lerp(stop.camera.fromTarget[0], stop.camera.toTarget[0], ease) * s,
      THREE.MathUtils.lerp(stop.camera.fromTarget[1], stop.camera.toTarget[1], ease) * s,
      THREE.MathUtils.lerp(stop.camera.fromTarget[2], stop.camera.toTarget[2], ease) * s,
    );

    controls.getPosition(currentPosRef.current);
    controls.getTarget(currentTargetRef.current);

    const alpha = 1 - Math.exp(-3.2 * Math.min(delta, 0.08));
    currentPosRef.current.lerp(desiredPosRef.current, alpha);
    currentTargetRef.current.lerp(desiredTargetRef.current, alpha);

    void controls.setLookAt(
      currentPosRef.current.x,
      currentPosRef.current.y,
      currentPosRef.current.z,
      currentTargetRef.current.x,
      currentTargetRef.current.y,
      currentTargetRef.current.z,
      false,
    );
  });

  if (viewMode === 'walk') {
    return null;
  }

  return (
    <CameraControls
      ref={controlsRef}
      makeDefault
      smoothTime={0.45}
      dollyToCursor={false}
      minDistance={6}
      maxDistance={2200}
      maxPolarAngle={Math.PI * 0.495}
      onStart={() => {
        const state = useTempleStore.getState();
        if (state.tourActive && state.tourCameraFollow) {
          state.setTourCameraFollow(false);
        }
      }}
    />
  );
}

/**
 * 1.7m Human-Scale Walk Controller (WASD / Arrows + pointer drag look)
 * Tracks terrain, 7 outer steps, 8 inner steps, and 10 sanctuary steps smoothly.
 */
function WalkController() {
  const { camera, gl } = useThree();
  const cubitStandard = useTempleStore((s) => s.cubitStandard);
  const cubitMeters = CUBIT_STANDARDS[cubitStandard].meters;

  const keysRef = useRef<Record<string, boolean>>({});
  const yawRef = useRef(Math.PI / 2); // facing -X (West toward Altar & Sanctuary)
  const pitchRef = useRef(-0.04);
  const draggingRef = useRef(false);
  const lastPointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const posRef = useRef(new THREE.Vector3(36 * cubitMeters, 0, 10 * cubitMeters));

  useEffect(() => {
    // Initialize starting point at Inner Court east side facing the Altar & Sanctuary
    const startX = 36 * cubitMeters;
    const startZ = 10 * cubitMeters;
    const groundY = getSurfaceHeightAt(36, 10) * cubitMeters;
    posRef.current.set(startX, groundY + 1.7, startZ);
    camera.position.copy(posRef.current);
    yawRef.current = Math.PI / 2;
    pitchRef.current = 0.03;

    const onKeyDown = (e: KeyboardEvent) => {
      keysRef.current[e.code] = true;
    };
    const onKeyUp = (e: KeyboardEvent) => {
      keysRef.current[e.code] = false;
    };
    const onPointerDown = (e: PointerEvent) => {
      draggingRef.current = true;
      lastPointerRef.current = { x: e.clientX, y: e.clientY };
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!draggingRef.current) return;
      const dx = e.clientX - lastPointerRef.current.x;
      const dy = e.clientY - lastPointerRef.current.y;
      lastPointerRef.current = { x: e.clientX, y: e.clientY };
      yawRef.current -= dx * 0.004;
      pitchRef.current = Math.max(-1.2, Math.min(1.2, pitchRef.current - dy * 0.004));
    };
    const onPointerUp = () => {
      draggingRef.current = false;
    };

    const dom = gl.domElement;
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    };
  }, [camera, gl, cubitMeters]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.08);
    const speed = (keysRef.current.ShiftLeft || keysRef.current.ShiftRight ? 16 : 7.5) * dt;

    const forward = new THREE.Vector3(-Math.sin(yawRef.current), 0, -Math.cos(yawRef.current));
    const right = new THREE.Vector3(Math.cos(yawRef.current), 0, -Math.sin(yawRef.current));

    if (keysRef.current.KeyW || keysRef.current.ArrowUp) {
      posRef.current.addScaledVector(forward, speed);
    }
    if (keysRef.current.KeyS || keysRef.current.ArrowDown) {
      posRef.current.addScaledVector(forward, -speed);
    }
    if (keysRef.current.KeyD || keysRef.current.ArrowRight) {
      posRef.current.addScaledVector(right, speed);
    }
    if (keysRef.current.KeyA || keysRef.current.ArrowLeft) {
      posRef.current.addScaledVector(right, -speed);
    }

    const xCubits = posRef.current.x / cubitMeters;
    const zCubits = posRef.current.z / cubitMeters;
    const targetEyeY = getSurfaceHeightAt(xCubits, zCubits) * cubitMeters + 1.7;
    posRef.current.y = THREE.MathUtils.lerp(posRef.current.y, targetEyeY, 0.22);

    camera.position.copy(posRef.current);
    const euler = new THREE.Euler(pitchRef.current, yawRef.current, 0, 'YXZ');
    camera.quaternion.setFromEuler(euler);
  });

  return null;
}

function ActiveCamera() {
  const viewMode = useTempleStore((s) => s.viewMode);
  const cubitStandard = useTempleStore((s) => s.cubitStandard);
  const cubitMeters = CUBIT_STANDARDS[cubitStandard].meters;

  if (viewMode === 'plan') {
    return (
      <OrthographicCamera
        makeDefault
        position={[0, 420 * cubitMeters, 0.01]}
        zoom={2.35}
        near={0.5}
        far={2400}
        up={[0, 0, -1]}
      />
    );
  }
  if (viewMode === 'elevation-east' || viewMode === 'elevation-south') {
    const pos: [number, number, number] =
      viewMode === 'elevation-east'
        ? [380 * cubitMeters, 18 * cubitMeters, 0]
        : [0, 18 * cubitMeters, 380 * cubitMeters];
    return <OrthographicCamera makeDefault position={pos} zoom={2.5} near={0.5} far={2400} />;
  }
  if (viewMode === 'walk') {
    return (
      <PerspectiveCamera
        makeDefault
        fov={58}
        near={0.1}
        far={2800}
        position={[36 * cubitMeters, 7.5 * cubitMeters + 1.7, 10 * cubitMeters]}
      />
    );
  }

  return (
    <PerspectiveCamera
      makeDefault
      fov={42}
      near={0.5}
      far={3600}
      position={[225 * cubitMeters, 165 * cubitMeters, 235 * cubitMeters]}
    />
  );
}

export function TempleScene() {
  const viewMode = useTempleStore((s) => s.viewMode);
  const selectElement = useTempleStore((s) => s.selectElement);

  return (
    <div className="relative h-full w-full select-none">
      <Canvas
        shadows="percentage"
        dpr={[1, 2]}
        gl={{
          antialias: true,
          localClippingEnabled: true,
          preserveDrawingBuffer: true,
        }}
        onPointerMissed={() => {
          if (viewMode !== 'walk') {
            selectElement(null);
          }
        }}
      >
        <ActiveCamera />
        <SunAndSky />
        <Suspense fallback={null}>
          <TempleRoot />
        </Suspense>
        <CameraDirector />
        {viewMode === 'walk' && <WalkController />}
      </Canvas>
    </div>
  );
}
