import { Edges } from '@react-three/drei';
import { GATE_SPEC, HEIGHT_PRESETS } from '../../spec/templeSpec';
import type { GatePlacement } from '../../spec/types';
import { useTempleStore } from '../../store/useTempleStore';
import { useElementInteraction } from '../interactive';
import { TEMPLE_MATERIALS } from '../materials';

interface GatehouseProps {
  placement: GatePlacement;
}

/**
 * Renders one 50 × 25 cubit monumental gatehouse (Ezek 40:6-16, 20-37).
 * In local space, +X always points toward the exterior/approach steps.
 * Outer gates have their vestibule at -X (inward); inner gates have their vestibule at +X (outward).
 */
export function Gatehouse({ placement }: GatehouseProps) {
  const heightPreset = useTempleStore((s) => s.heightPreset);
  const explodeAmount = useTempleStore((s) => s.explodeAmount);
  const { handlers, pickMaterial, showEdges, userData, isSelected } = useElementInteraction(
    placement.id,
  );

  const heights = HEIGHT_PRESETS[heightPreset];
  const gateH = heights.gatehouse;
  const wallMat = pickMaterial(TEMPLE_MATERIALS.limestone);
  const trimMat = pickMaterial(TEMPLE_MATERIALS.limestoneAshlar);
  const floorMat = pickMaterial(TEMPLE_MATERIALS.pavementStone);

  // Flip longitudinal axis inside local coords depending on outer vs inner vestibule orientation
  const dir = placement.kind === 'outer' ? 1 : -1;
  const floorY = placement.baseY + placement.stepRiseTotal;
  const plinthH = placement.stepRiseTotal;

  // Longitudinal segment centers from exterior (+25*dir) to interior (-25*dir)
  // Segments: [outerThresh 6] [GR1 6] [Pier1 5] [GR2 6] [Pier2 5] [GR3 6] [innerThresh 6] [Vestibule 8] [EndJamb 2]
  const thresholdWallWidth = (GATE_SPEC.width - GATE_SPEC.doorOpening) / 2; // (25 - 10)/2 = 7.5c each side
  const thresholdWallZ = GATE_SPEC.doorOpening / 2 + thresholdWallWidth / 2; // 5 + 3.75 = 8.75c

  const pierWallWidth = GATE_SPEC.guardroomDepth; // 6c each side
  const pierWallZ = GATE_SPEC.corridorWidth / 2 + pierWallWidth / 2; // 6.5 + 3 = 9.5c

  const guardroomOuterWallT = 1.6;
  const guardroomOuterWallZ = GATE_SPEC.width / 2 - guardroomOuterWallT / 2; // 12.5 - 0.8 = 11.7c
  const curbZ = GATE_SPEC.corridorWidth / 2 - GATE_SPEC.curbWidth / 2; // 6.5 - 0.5 = 6.0c

  // Center coordinates along local X (using dir=+1 for outer, dir=-1 for inner)
  const xOuterThresh = dir * 22; // [19, 25]
  const xGR1 = dir * 16; // [13, 19]
  const xPier1 = dir * 10.5; // [8, 13]
  const xGR2 = dir * 5; // [2, 8]
  const xPier2 = dir * -0.5; // [-3, 2]
  const xGR3 = dir * -6; // [-9, -3]
  const xInnerThresh = dir * -12; // [-15, -9]
  const xVestibule = dir * -19; // [-23, -15]
  const xEndJamb = dir * -24; // [-25, -23]

  const lintelH = Math.max(4, gateH * 0.28);
  const portalClearH = gateH - lintelH;
  const roofExplodeY = explodeAmount * 14;

  const stepDepth = 1.0;
  const stepRise = placement.stepRiseTotal / placement.stepCount;

  const edgeColor = isSelected ? '#f7d58b' : '#2a2620';

  return (
    <group
      name={placement.id}
      position={[placement.centerX, 0, placement.centerZ]}
      rotation={[0, placement.rotationY, 0]}
      userData={userData}
      {...handlers}
    >
      {/* Supporting stone plinth beneath gatehouse */}
      <mesh
        position={[0, placement.baseY + plinthH / 2, 0]}
        material={floorMat}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[GATE_SPEC.length, plinthH, GATE_SPEC.width]} />
        {showEdges && <Edges threshold={15} color={edgeColor} />}
      </mesh>

      {/* Approach Steps (7 for outer, 8 for inner) always on local +X exterior face */}
      {Array.from({ length: placement.stepCount }, (_, idx) => idx).map((stepNum) => {
        const stepH = (stepNum + 1) * stepRise;
        const stepX = 25 + (placement.stepCount - stepNum - 0.5) * stepDepth;
        return (
          <mesh
            key={`step-${stepX}`}
            position={[stepX, placement.baseY + stepH / 2, 0]}
            material={trimMat}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[stepDepth, stepH, 16]} />
            {showEdges && <Edges threshold={15} color={edgeColor} />}
          </mesh>
        );
      })}

      {/* Outer & Inner Threshold Jambs (10c doorway opening, Ezek 40:6, 11) */}
      {[xOuterThresh, xInnerThresh].map((xPos) =>
        [-1, 1].map((side) => (
          <mesh
            key={`thresh-${xPos}-${side}`}
            position={[xPos, floorY + portalClearH / 2, side * thresholdWallZ]}
            material={wallMat}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[6, portalClearH, thresholdWallWidth]} />
            {showEdges && <Edges threshold={15} color={edgeColor} />}
          </mesh>
        )),
      )}

      {/* Vestibule End Jambs (2c thick, 10c opening) */}
      {[-1, 1].map((side) => (
        <mesh
          key={`endjamb-${side}`}
          position={[xEndJamb, floorY + portalClearH / 2, side * thresholdWallZ]}
          material={wallMat}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[2, portalClearH, thresholdWallWidth]} />
          {showEdges && <Edges threshold={15} color={edgeColor} />}
        </mesh>
      ))}

      {/* Dividing Piers between Guardrooms (5c × 6c deep) */}
      {[xPier1, xPier2].map((xPos) =>
        [-1, 1].map((side) => (
          <mesh
            key={`pier-${xPos}-${side}`}
            position={[xPos, floorY + portalClearH / 2, side * pierWallZ]}
            material={wallMat}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[5, portalClearH, pierWallWidth]} />
            {showEdges && <Edges threshold={15} color={edgeColor} />}
          </mesh>
        )),
      )}

      {/* Guardroom Outer Back Walls (Ezek 40:13, 25c total roof-to-roof) & 1c Inner Curbs (40:12) */}
      {[xGR1, xGR2, xGR3].map((xPos) =>
        [-1, 1].map((side) => (
          <group key={`gr-${xPos}-${side}`}>
            <mesh
              position={[xPos, floorY + portalClearH / 2, side * guardroomOuterWallZ]}
              material={wallMat}
              castShadow
              receiveShadow
            >
              <boxGeometry args={[6, portalClearH, guardroomOuterWallT]} />
              {showEdges && <Edges threshold={15} color={edgeColor} />}
            </mesh>
            {/* 1-cubit boundary curb in front of guardrooms (Ezek 40:12) */}
            <mesh
              position={[xPos, floorY + GATE_SPEC.curbHeight / 2, side * curbZ]}
              material={trimMat}
              castShadow
              receiveShadow
            >
              <boxGeometry args={[6, GATE_SPEC.curbHeight, GATE_SPEC.curbWidth]} />
            </mesh>
          </group>
        )),
      )}

      {/* Vestibule Side Walls (8c long × 1.6c thick at outer edges) */}
      {[-1, 1].map((side) => (
        <mesh
          key={`vestwall-${side}`}
          position={[xVestibule, floorY + portalClearH / 2, side * guardroomOuterWallZ]}
          material={wallMat}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[8, portalClearH, guardroomOuterWallT]} />
          {showEdges && <Edges threshold={15} color={edgeColor} />}
        </mesh>
      ))}

      {/* Stylized Palm-Tree Pilaster Strips flanking entrance jambs (Ezek 40:16, 22, 26) */}
      {[-1, 1].map((side) => (
        <mesh
          key={`palm-jamb-${side}`}
          position={[dir * 25.15, floorY + portalClearH / 2, side * 5.6]}
          material={TEMPLE_MATERIALS.bronze}
          castShadow
        >
          <boxGeometry args={[0.3, portalClearH * 0.88, 0.9]} />
        </mesh>
      ))}

      {/* Sealed Bronze/Gold Doors on East Outer Gate (Ezek 44:1-2) */}
      {placement.sealed && (
        <group>
          <mesh
            position={[dir * 23.2, floorY + (portalClearH * 0.72) / 2, 0]}
            material={TEMPLE_MATERIALS.goldSeal}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[0.9, portalClearH * 0.72, GATE_SPEC.doorOpening - 0.2]} />
            {showEdges && <Edges threshold={15} color="#4d3510" />}
          </mesh>
          {/* Central vertical seam + crossbars */}
          <mesh
            position={[dir * 23.72, floorY + portalClearH * 0.36, 0]}
            material={TEMPLE_MATERIALS.bronze}
          >
            <boxGeometry args={[0.25, portalClearH * 0.7, 0.35]} />
          </mesh>
        </group>
      )}

      {/* Sacrificial Preparation Tables at North Inner Gate (Ezek 40:38-43) */}
      {placement.hasSacrificeTables && (
        <group>
          {/* 4 tables inside vestibule (2 each side) + 4 tables outside on north approach (2 each side) */}
          {[-1, 1].map((side) =>
            [17.5, 20.5, 27.5, 30.5].map((xTable) => (
              <mesh
                key={`table-${side}-${xTable}`}
                position={[xTable, floorY + (xTable > 25 ? -0.2 : 0) + 0.65, side * 3.6]}
                material={TEMPLE_MATERIALS.limestoneLight}
                castShadow
                receiveShadow
              >
                <boxGeometry args={[1.8, 1.3, 1.8]} />
              </mesh>
            )),
          )}
          {/* 4 hewn-stone instrument tables (1.5 × 1.5 × 1 cubits, Ezek 40:42) */}
          {[-1, 1].map((side) =>
            [14.2, 22.8].map((xStone) => (
              <mesh
                key={`stone-table-${side}-${xStone}`}
                position={[xStone, floorY + 0.5, side * 1.9]}
                material={TEMPLE_MATERIALS.basaltDark}
                castShadow
              >
                <boxGeometry args={[1.5, 1.0, 1.5]} />
              </mesh>
            )),
          )}
        </group>
      )}

      {/* Upper Entablature & Roof Slab (lifts cleanly with Explode slider) */}
      <group position={[0, roofExplodeY, 0]}>
        <mesh
          position={[0, floorY + portalClearH + lintelH / 2, 0]}
          material={wallMat}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[GATE_SPEC.length, lintelH, GATE_SPEC.width]} />
          {showEdges && <Edges threshold={15} color={edgeColor} />}
        </mesh>
        {/* Parapet coping */}
        <mesh position={[0, floorY + gateH + 0.4, 0]} material={trimMat} castShadow receiveShadow>
          <boxGeometry args={[GATE_SPEC.length + 0.6, 0.8, GATE_SPEC.width + 0.6]} />
        </mesh>
      </group>
    </group>
  );
}
