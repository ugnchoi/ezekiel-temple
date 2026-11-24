import { Edges } from '@react-three/drei';
import {
  COMPLEX_HALF,
  COMPLEX_SIZE,
  CORNER_KITCHENS,
  HEIGHT_PRESETS,
  LOWER_PAVEMENT_DEPTH,
  MIGRASH_STRIP,
  OUTER_CHAMBERS,
  OUTER_WALL_THICKNESS,
  REED_PRECINCT_HALF,
  REED_PRECINCT_SIZE,
  Y_GROUND,
  Y_OUTER,
} from '../../spec/templeSpec';
import { useTempleStore } from '../../store/useTempleStore';
import { useElementInteraction } from '../interactive';
import { TEMPLE_MATERIALS } from '../materials';

export function OuterComplex() {
  const enclosureMode = useTempleStore((s) => s.enclosureMode);
  const heightPreset = useTempleStore((s) => s.heightPreset);
  const heights = HEIGHT_PRESETS[heightPreset];

  const outerWallUi = useElementInteraction('outer-wall');
  const chambersUi = useElementInteraction('outer-court-chambers');
  const kitchensUi = useElementInteraction('corner-kitchens');

  const wallH = heights.outerWall;
  const wallT = OUTER_WALL_THICKNESS; // 6c
  const half = COMPLEX_HALF; // 250c
  const wallCenterOffset = half - wallT / 2; // 247c

  // Segments along East, North, South leave 25c opening [-12.5, +12.5] for Outer Gates
  const sideSpan = half - 12.5; // 237.5c
  const sideCenter = 12.5 + sideSpan / 2; // 131.25c

  // West wall leaves 100c opening [-50, +50] occupied by Western Building (Binyan)
  const westWingSpan = half - 50; // 200c
  const westWingCenter = 50 + westWingSpan / 2; // 150c

  return (
    <group name="OuterComplex">
      {/* Surrounding Plateau Ground Plane */}
      <mesh
        position={[0, Y_GROUND - 0.52, 0]}
        material={TEMPLE_MATERIALS.terrainSand}
        receiveShadow
      >
        <boxGeometry
          args={[
            enclosureMode === 'dual-scale-500-reeds' ? 3600 : 1200,
            1.0,
            enclosureMode === 'dual-scale-500-reeds' ? 3600 : 1200,
          ]}
        />
      </mesh>

      {/* 50-cubit Migrash Open Pasture Strip around 500×500 complex (Ezek 45:2) */}
      <mesh
        position={[0, Y_GROUND + 0.03, 0]}
        material={TEMPLE_MATERIALS.limestoneAshlar}
        receiveShadow
      >
        <boxGeometry
          args={[COMPLEX_SIZE + MIGRASH_STRIP * 2, 0.06, COMPLEX_SIZE + MIGRASH_STRIP * 2]}
        />
      </mesh>

      {/* Dual-Scale 500-Reed (3,000 × 3,000 cubits) Outer Precinct Wall when enabled */}
      {enclosureMode === 'dual-scale-500-reeds' && (
        <group
          name="ReedPrecinctBoundary"
          userData={outerWallUi.userData}
          {...outerWallUi.handlers}
        >
          {[
            {
              id: 'east',
              pos: [REED_PRECINCT_HALF, 3, 0] as const,
              size: [6, 6, REED_PRECINCT_SIZE] as const,
            },
            {
              id: 'west',
              pos: [-REED_PRECINCT_HALF, 3, 0] as const,
              size: [6, 6, REED_PRECINCT_SIZE] as const,
            },
            {
              id: 'north',
              pos: [0, 3, -REED_PRECINCT_HALF] as const,
              size: [REED_PRECINCT_SIZE, 6, 6] as const,
            },
            {
              id: 'south',
              pos: [0, 3, REED_PRECINCT_HALF] as const,
              size: [REED_PRECINCT_SIZE, 6, 6] as const,
            },
          ].map((seg) => (
            <mesh
              key={`reed-wall-${seg.id}`}
              position={[seg.pos[0], seg.pos[1], seg.pos[2]]}
              material={outerWallUi.pickMaterial(TEMPLE_MATERIALS.limestoneAshlar)}
              castShadow
              receiveShadow
            >
              <boxGeometry args={[seg.size[0], seg.size[1], seg.size[2]]} />
            </mesh>
          ))}
        </group>
      )}

      {/* 500 × 500 Cubit Outer Court Platform Slab (Y = 0 to Y_OUTER = 3.5c) */}
      <mesh position={[0, Y_OUTER / 2, 0]} material={TEMPLE_MATERIALS.pavementStone} receiveShadow>
        <boxGeometry args={[COMPLEX_SIZE, Y_OUTER, COMPLEX_SIZE]} />
      </mesh>

      {/* 50c-deep Lower Pavement (riṣpâ, Ezek 40:18) wrapping inside E, N, S outer walls */}
      <group
        name="LowerPavementAndChambers"
        userData={chambersUi.userData}
        {...chambersUi.handlers}
      >
        {/* East pavement strip */}
        <mesh
          position={[half - wallT - (LOWER_PAVEMENT_DEPTH - wallT) / 2, Y_OUTER + 0.08, 0]}
          material={chambersUi.pickMaterial(TEMPLE_MATERIALS.limestoneAshlar)}
          receiveShadow
        >
          <boxGeometry args={[LOWER_PAVEMENT_DEPTH - wallT, 0.16, COMPLEX_SIZE - wallT * 2]} />
        </mesh>
        {/* North & South pavement strips (between West wall and East pavement) */}
        {[-1, 1].map((side) => (
          <mesh
            key={`pave-ns-${side}`}
            position={[
              -(LOWER_PAVEMENT_DEPTH - wallT) / 2,
              Y_OUTER + 0.08,
              side * (half - wallT - (LOWER_PAVEMENT_DEPTH - wallT) / 2),
            ]}
            material={chambersUi.pickMaterial(TEMPLE_MATERIALS.limestoneAshlar)}
            receiveShadow
          >
            <boxGeometry
              args={[
                COMPLEX_SIZE - wallT - LOWER_PAVEMENT_DEPTH,
                0.16,
                LOWER_PAVEMENT_DEPTH - wallT,
              ]}
            />
          </mesh>
        ))}

        {/* 30 Outer Court Chambers (Ezek 40:17) */}
        {OUTER_CHAMBERS.map((ch) => (
          <group key={ch.id} position={[ch.centerX, Y_OUTER + 0.16, ch.centerZ]}>
            <mesh
              position={[0, heights.outerChamber / 2, 0]}
              material={chambersUi.pickMaterial(TEMPLE_MATERIALS.limestone)}
              castShadow
              receiveShadow
            >
              <boxGeometry args={[ch.sizeX, heights.outerChamber, ch.sizeZ]} />
              {chambersUi.showEdges && (
                <Edges threshold={15} color={chambersUi.isSelected ? '#f7d58b' : '#2a2620'} />
              )}
            </mesh>
            {/* Subtle roof parapet */}
            <mesh
              position={[0, heights.outerChamber + 0.35, 0]}
              material={chambersUi.pickMaterial(TEMPLE_MATERIALS.limestoneAshlar)}
            >
              <boxGeometry args={[ch.sizeX + 0.4, 0.7, ch.sizeZ + 0.4]} />
            </mesh>
          </group>
        ))}
      </group>

      {/* 4 Corner Boiling Kitchens (40 × 30 cubits, Ezek 46:21-24) */}
      <group name="CornerKitchens" userData={kitchensUi.userData} {...kitchensUi.handlers}>
        {CORNER_KITCHENS.map((k) => {
          const kh = heights.kitchenWall;
          const wt = 2;
          return (
            <group key={k.id} position={[k.centerX, Y_OUTER, k.centerZ]}>
              {/* Hearth floor */}
              <mesh position={[0, 0.25, 0]} material={TEMPLE_MATERIALS.basaltDark} receiveShadow>
                <boxGeometry args={[k.sizeX, 0.5, k.sizeZ]} />
              </mesh>
              {/* 4 enclosing walls (open-air court for boiling smoke) */}
              <mesh
                position={[0, kh / 2, -k.sizeZ / 2 + wt / 2]}
                material={kitchensUi.pickMaterial(TEMPLE_MATERIALS.limestone)}
                castShadow
                receiveShadow
              >
                <boxGeometry args={[k.sizeX, kh, wt]} />
                {kitchensUi.showEdges && <Edges threshold={15} color="#2a2620" />}
              </mesh>
              <mesh
                position={[0, kh / 2, k.sizeZ / 2 - wt / 2]}
                material={kitchensUi.pickMaterial(TEMPLE_MATERIALS.limestone)}
                castShadow
                receiveShadow
              >
                <boxGeometry args={[k.sizeX, kh, wt]} />
              </mesh>
              <mesh
                position={[-k.sizeX / 2 + wt / 2, kh / 2, 0]}
                material={kitchensUi.pickMaterial(TEMPLE_MATERIALS.limestone)}
                castShadow
                receiveShadow
              >
                <boxGeometry args={[wt, kh, k.sizeZ - wt * 2]} />
              </mesh>
              <mesh
                position={[k.sizeX / 2 - wt / 2, kh / 2, 0]}
                material={kitchensUi.pickMaterial(TEMPLE_MATERIALS.limestone)}
                castShadow
                receiveShadow
              >
                <boxGeometry args={[wt, kh, k.sizeZ - wt * 2]} />
              </mesh>
            </group>
          );
        })}
      </group>

      {/* Outer Perimeter Wall (6c thick × 6c high above Outer Court / 9.5c above exterior, Ezek 40:5) */}
      <group name="OuterPerimeterWall" userData={outerWallUi.userData} {...outerWallUi.handlers}>
        {/* East wall wings N & S of East Outer Gate */}
        {[-1, 1].map((side) => (
          <mesh
            key={`ow-e-${side}`}
            position={[wallCenterOffset, Y_OUTER + wallH / 2, side * sideCenter]}
            material={outerWallUi.pickMaterial(TEMPLE_MATERIALS.limestone)}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[wallT, wallH, sideSpan]} />
            {outerWallUi.showEdges && <Edges threshold={15} color="#2a2620" />}
          </mesh>
        ))}

        {/* North & South wall wings E & W of North/South Outer Gates (trimmed inside East wall corners) */}
        {[-1, 1].map((nsSide) =>
          [-1, 1].map((ewSide) => {
            const trimSpan = sideSpan - wallT; // avoid corner overlap with E/W walls
            const trimCenter = 12.5 + trimSpan / 2;
            return (
              <mesh
                key={`ow-ns-${nsSide}-${ewSide}`}
                position={[ewSide * trimCenter, Y_OUTER + wallH / 2, nsSide * wallCenterOffset]}
                material={outerWallUi.pickMaterial(TEMPLE_MATERIALS.limestone)}
                castShadow
                receiveShadow
              >
                <boxGeometry args={[trimSpan, wallH, wallT]} />
                {outerWallUi.showEdges && <Edges threshold={15} color="#2a2620" />}
              </mesh>
            );
          }),
        )}

        {/* West wall wings N & S of Western Building (Z [-250,-50] and [50,250]) */}
        {[-1, 1].map((side) => (
          <mesh
            key={`ow-w-${side}`}
            position={[-wallCenterOffset, Y_OUTER + wallH / 2, side * westWingCenter]}
            material={outerWallUi.pickMaterial(TEMPLE_MATERIALS.limestone)}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[wallT, wallH, westWingSpan]} />
            {outerWallUi.showEdges && <Edges threshold={15} color="#2a2620" />}
          </mesh>
        ))}
      </group>
    </group>
  );
}
