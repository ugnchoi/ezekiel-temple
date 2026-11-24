import { Edges } from '@react-three/drei';
import { HEIGHT_PRESETS, SANCTUARY_SPEC, Y_INNER, Y_TEMPLE } from '../../spec/templeSpec';
import { useTempleStore } from '../../store/useTempleStore';
import { useElementInteraction } from '../interactive';
import { TEMPLE_MATERIALS } from '../materials';

/**
 * Sanctuary Complex (Ezek 40:48–41:26):
 * X [-150, -50], Z [-25, +25], resting on 6c raised platform X [-155, -50], Z [-30, +30].
 * E->W sum: 5 (ulamWall) + 12 (ulam) + 6 (hekhalWall) + 40 (hekhal) + 2 (partition) + 20 (debir) + 6 (rearWall) + 4 (rearChamber) + 5 (rearOuterWall) = 100c.
 */
export function Sanctuary() {
  const heightPreset = useTempleStore((s) => s.heightPreset);
  const explodeAmount = useTempleStore((s) => s.explodeAmount);

  const ulamUi = useElementInteraction('sanctuary-ulam');
  const hekhalUi = useElementInteraction('sanctuary-hekhal');
  const debirUi = useElementInteraction('sanctuary-debir');
  const sideUi = useElementInteraction('sanctuary-side-chambers');

  const heights = HEIGHT_PRESETS[heightPreset];
  const [s1H, s2H, s3H] = heights.sideChamberStories;
  const sideTotalH = s1H + s2H + s3H;
  const mainWallH = heights.hekhal;
  const ulamH = heights.ulam;

  const platformH = SANCTUARY_SPEC.platformHeight; // 6c
  const stepCount = SANCTUARY_SPEC.steps.count; // 10
  const stepRise = platformH / stepCount;

  // Vertical explode offsets reveal 3-story stepped ledges, interior hall, and roofs cleanly
  const expRoof = explodeAmount * 22;
  const expStory3 = explodeAmount * 12;
  const expStory2 = explodeAmount * 6;

  // Key X coordinates along Sanctuary axis ([-50] East entrance to [-150] West outer wall)
  // Ulam front wall: [-55, -50] (5c), Ulam interior: [-67, -55] (12c)
  // Hekhal front wall: [-73, -67] (6c), Hekhal interior: [-113, -73] (40c)
  // Partition wall: [-115, -113] (2c), Debir interior: [-135, -115] (20c)
  // Rear sanctuary wall: [-141, -135] (6c), Rear side chamber: [-145, -141] (4c), Outer wall: [-150, -145] (5c)

  return (
    <group name="SanctuaryComplex">
      {/* 6-Cubits Raised Platform (gōbah, Ezek 41:8) + 10 East Steps */}
      <group userData={ulamUi.userData} {...ulamUi.handlers}>
        <mesh
          position={[-102.5, Y_INNER + platformH / 2, 0]}
          material={ulamUi.pickMaterial(TEMPLE_MATERIALS.limestoneAshlar)}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[105, platformH, 60]} />
          {ulamUi.showEdges && <Edges threshold={15} color="#2a2620" />}
        </mesh>

        {/* 10 Sanctuary Steps ascending from Inner Court (X [-40] -> [-50]) */}
        {Array.from({ length: stepCount }, (_, idx) => idx).map((stepNum) => {
          const rise = (stepNum + 1) * stepRise;
          const xStep = -40.5 - stepNum * 1.0;
          return (
            <mesh
              key={`temple-step-${xStep}`}
              position={[xStep, Y_INNER + rise / 2, 0]}
              material={ulamUi.pickMaterial(TEMPLE_MATERIALS.limestoneAshlar)}
              castShadow
              receiveShadow
            >
              <boxGeometry args={[1.0, rise, 20]} />
            </mesh>
          );
        })}

        {/* ULAM (Vestibule, Ezek 40:48-49) */}
        {/* Front jambs (5c thick, 14c doorway => 3c shoulders on N/S of 20c hall + 5c side wings) */}
        {[-1, 1].map((side) => (
          <group key={`ulam-${side}`}>
            {/* Front doorway jambs (Z [-10,-7] & [7,10] + wall thickness outward) */}
            <mesh
              position={[-52.5, Y_TEMPLE + ulamH / 2, side * 11.5]}
              material={ulamUi.pickMaterial(TEMPLE_MATERIALS.limestoneLight)}
              castShadow
              receiveShadow
            >
              <boxGeometry args={[5, ulamH, 9]} />
              {ulamUi.showEdges && <Edges threshold={15} color="#2a2620" />}
            </mesh>
            {/* Ulam North & South flanking walls (12c deep × 6c thick) */}
            <mesh
              position={[-61, Y_TEMPLE + ulamH / 2, side * 13]}
              material={ulamUi.pickMaterial(TEMPLE_MATERIALS.limestoneLight)}
              castShadow
              receiveShadow
            >
              <boxGeometry args={[12, ulamH, 6]} />
              {ulamUi.showEdges && <Edges threshold={15} color="#2a2620" />}
            </mesh>
            {/* Two Free-Standing Pillars (Ezek 40:49) */}
            <mesh
              position={[-48.5, Y_TEMPLE + (ulamH * 0.72) / 2, side * 7.8]}
              material={TEMPLE_MATERIALS.bronze}
              castShadow
            >
              <cylinderGeometry args={[1.05, 1.2, ulamH * 0.72, 16]} />
            </mesh>
            {/* Pillar capital */}
            <mesh
              position={[-48.5, Y_TEMPLE + ulamH * 0.72 + 0.9, side * 7.8]}
              material={TEMPLE_MATERIALS.goldSeal}
              castShadow
            >
              <cylinderGeometry args={[1.55, 1.1, 1.8, 16]} />
            </mesh>
          </group>
        ))}

        {/* Ulam upper portal lintel & wooden canopy overhang (ʿāb, Ezek 41:25-26) */}
        <mesh
          position={[-52.5, Y_TEMPLE + ulamH - 4, 0]}
          material={ulamUi.pickMaterial(TEMPLE_MATERIALS.limestoneLight)}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[5, 8, 14]} />
        </mesh>
        <mesh
          position={[-48.8, Y_TEMPLE + ulamH * 0.78, 0]}
          material={TEMPLE_MATERIALS.cedarWood}
          castShadow
        >
          <boxGeometry args={[2.5, 1.4, 22]} />
        </mesh>

        {/* Ulam Roof */}
        <mesh
          position={[-58.5, Y_TEMPLE + ulamH + 0.6 + expRoof, 0]}
          material={ulamUi.pickMaterial(TEMPLE_MATERIALS.limestoneAshlar)}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[17, 1.2, 32]} />
        </mesh>
      </group>

      {/* HEKHAL (Holy Place 40 × 20, Ezek 41:1-2, 15-24) */}
      <group userData={hekhalUi.userData} {...hekhalUi.handlers}>
        {/* Hekhal floor */}
        <mesh
          position={[-93, Y_TEMPLE + 0.08, 0]}
          material={TEMPLE_MATERIALS.cedarWood}
          receiveShadow
        >
          <boxGeometry args={[40, 0.16, 20]} />
        </mesh>

        {/* Front Hekhal Wall (6c thick, 10c doorway => 5c shoulders each side + 6c wall thickness) */}
        {[-1, 1].map((side) => (
          <mesh
            key={`hekhal-front-${side}`}
            position={[-70, Y_TEMPLE + mainWallH / 2, side * 10.5]}
            material={hekhalUi.pickMaterial(TEMPLE_MATERIALS.limestoneLight)}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[6, mainWallH, 11]} />
            {hekhalUi.showEdges && <Edges threshold={15} color="#2a2620" />}
          </mesh>
        ))}
        {/* Hekhal entrance lintel */}
        <mesh
          position={[-70, Y_TEMPLE + mainWallH - 4.5, 0]}
          material={hekhalUi.pickMaterial(TEMPLE_MATERIALS.limestoneLight)}
          castShadow
        >
          <boxGeometry args={[6, 9, 10]} />
        </mesh>
        {/* Double Folding Cedar Doors (open leaves folded back slightly, Ezek 41:23-24) */}
        {[-1, 1].map((side) => (
          <mesh
            key={`hekhal-door-${side}`}
            position={[-71.8, Y_TEMPLE + 9, side * 4.4]}
            rotation={[0, side * 0.45, 0]}
            material={TEMPLE_MATERIALS.cedarWood}
            castShadow
          >
            <boxGeometry args={[0.6, 18, 4.6]} />
          </mesh>
        ))}

        {/* Main North & South Sanctuary Walls (6c at base, stepping 6->5->4c for side-chamber ledges, plus clerestory upper zone) */}
        {[-1, 1].map((side) => (
          <group key={`hekhal-walls-${side}`}>
            {/* Lower 6c thick wall (up to story 1 top) */}
            <mesh
              position={[-104, Y_TEMPLE + s1H / 2, side * 13]}
              material={hekhalUi.pickMaterial(TEMPLE_MATERIALS.limestoneLight)}
              castShadow
              receiveShadow
            >
              <boxGeometry args={[74, s1H, 6]} />
            </mesh>
            {/* Middle 5c thick wall (steps 1c on outer side for Story 2 ledge) */}
            <mesh
              position={[-104, Y_TEMPLE + s1H + s2H / 2, side * 12.5]}
              material={hekhalUi.pickMaterial(TEMPLE_MATERIALS.limestoneLight)}
              castShadow
              receiveShadow
            >
              <boxGeometry args={[73, s2H, 5]} />
            </mesh>
            {/* Upper 4c thick wall (steps another 1c for Story 3 ledge) */}
            <mesh
              position={[-104, Y_TEMPLE + s1H + s2H + s3H / 2, side * 12]}
              material={hekhalUi.pickMaterial(TEMPLE_MATERIALS.limestoneLight)}
              castShadow
              receiveShadow
            >
              <boxGeometry args={[72, s3H, 4]} />
            </mesh>
            {/* Clerestory wall rising above 3-story side chambers */}
            <mesh
              position={[-104, Y_TEMPLE + sideTotalH + (mainWallH - sideTotalH) / 2, side * 12]}
              material={hekhalUi.pickMaterial(TEMPLE_MATERIALS.limestoneLight)}
              castShadow
              receiveShadow
            >
              <boxGeometry args={[72, mainWallH - sideTotalH, 4]} />
              {hekhalUi.showEdges && <Edges threshold={15} color="#2a2620" />}
            </mesh>
            {/* Cedar interior paneling band */}
            <mesh position={[-93, Y_TEMPLE + 8, side * 9.8]} material={TEMPLE_MATERIALS.cedarWood}>
              <boxGeometry args={[39.6, 16, 0.3]} />
            </mesh>
          </group>
        ))}

        {/* Wooden Altar / Table before the LORD (3c high × 2c × 2c, Ezek 41:22) */}
        <mesh
          position={[-109, Y_TEMPLE + 1.5, 0]}
          material={TEMPLE_MATERIALS.cedarWood}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[2, 3, 2]} />
          {hekhalUi.showEdges && <Edges threshold={15} color="#2a2620" />}
        </mesh>

        {/* Hekhal Roof (lifts cleanly with Explode slider) */}
        <mesh
          position={[-93, Y_TEMPLE + mainWallH + 0.6 + expRoof, 0]}
          material={hekhalUi.pickMaterial(TEMPLE_MATERIALS.limestoneAshlar)}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[44, 1.2, 28]} />
        </mesh>
      </group>

      {/* DEBIR (Most Holy Place 20 × 20, Ezek 41:3-4) */}
      <group userData={debirUi.userData} {...debirUi.handlers}>
        <mesh
          position={[-125, Y_TEMPLE + 0.08, 0]}
          material={TEMPLE_MATERIALS.cedarWood}
          receiveShadow
        >
          <boxGeometry args={[20, 0.16, 20]} />
        </mesh>

        {/* 2c Partition Wall (6c doorway => 7c shoulders each side) */}
        {[-1, 1].map((side) => (
          <mesh
            key={`debir-part-${side}`}
            position={[-114, Y_TEMPLE + mainWallH / 2, side * 6.5]}
            material={debirUi.pickMaterial(TEMPLE_MATERIALS.cedarWood)}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[2, mainWallH, 7]} />
          </mesh>
        ))}
        <mesh
          position={[-114, Y_TEMPLE + mainWallH - 6, 0]}
          material={debirUi.pickMaterial(TEMPLE_MATERIALS.cedarWood)}
        >
          <boxGeometry args={[2, 12, 6]} />
        </mesh>

        {/* Rear Sanctuary Wall (6c thick at X [-141, -135]) */}
        <mesh
          position={[-138, Y_TEMPLE + mainWallH / 2, 0]}
          material={debirUi.pickMaterial(TEMPLE_MATERIALS.limestoneLight)}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[6, mainWallH, 28]} />
          {debirUi.showEdges && <Edges threshold={15} color="#2a2620" />}
        </mesh>

        {/* Debir Roof */}
        <mesh
          position={[-127, Y_TEMPLE + mainWallH + 0.6 + expRoof, 0]}
          material={debirUi.pickMaterial(TEMPLE_MATERIALS.limestoneAshlar)}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[24, 1.2, 28]} />
        </mesh>
      </group>

      {/* 3-STORY STEPPED SIDE CHAMBERS (30 rooms × 3 floors = 90 rooms, Ezek 41:5-11) */}
      <group userData={sideUi.userData} {...sideUi.handlers}>
        {/* Outer 5c-thick enclosing wall wrapping N, W, S of the side chambers */}
        {/* North & South outer walls (X [-150, -67] = 83c, Z [±20, ±25]) */}
        {[-1, 1].map((side) => (
          <mesh
            key={`side-outer-ns-${side}`}
            position={[-108.5, Y_TEMPLE + sideTotalH / 2, side * 22.5]}
            material={sideUi.pickMaterial(TEMPLE_MATERIALS.limestone)}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[83, sideTotalH, 5]} />
            {sideUi.showEdges && <Edges threshold={15} color="#2a2620" />}
          </mesh>
        ))}
        {/* West outer wall (X [-150, -145], Z [-20, 20]) */}
        <mesh
          position={[-147.5, Y_TEMPLE + sideTotalH / 2, 0]}
          material={sideUi.pickMaterial(TEMPLE_MATERIALS.limestone)}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[5, sideTotalH, 40]} />
          {sideUi.showEdges && <Edges threshold={15} color="#2a2620" />}
        </mesh>

        {/* Story 1, 2, 3 Stepped Floor Slabs & Partition Ribs (4c -> 5c -> 6c widening inward!) */}
        {[
          { story: 0, h: s1H, yBase: Y_TEMPLE, width: 4, expY: 0 },
          { story: 1, h: s2H, yBase: Y_TEMPLE + s1H, width: 5, expY: expStory2 },
          { story: 2, h: s3H, yBase: Y_TEMPLE + s1H + s2H, width: 6, expY: expStory3 },
        ].map(({ story, h, yBase, width, expY }) => {
          // Outer edge of chamber is fixed at Z = ±20 (inner face of 5c outer wall);
          // inner edge expands toward the Sanctuary wall as width grows 4 -> 5 -> 6c!
          const zCenter = 20 - width / 2;
          const xRearCenter = -145 + width / 2;
          return (
            <group key={`side-story-${story}`} position={[0, expY, 0]}>
              {/* Floor deck */}
              {[-1, 1].map((side) => (
                <mesh
                  key={`deck-ns-${story}-${side}`}
                  position={[-106, yBase + 0.35, side * zCenter]}
                  material={sideUi.pickMaterial(TEMPLE_MATERIALS.cedarWood)}
                  receiveShadow
                >
                  <boxGeometry args={[78, 0.7, width]} />
                </mesh>
              ))}
              <mesh
                position={[xRearCenter, yBase + 0.35, 0]}
                material={sideUi.pickMaterial(TEMPLE_MATERIALS.cedarWood)}
                receiveShadow
              >
                <boxGeometry args={[width, 0.7, 40 - width * 2]} />
              </mesh>

              {/* Chamber dividing ribs along North & South flanks (creating ~11 bays per side + rear) */}
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((ribIdx) => {
                const ribX = -71 - ribIdx * 7.5;
                return [-1, 1].map((side) => (
                  <mesh
                    key={`rib-${story}-${ribX}-${side}`}
                    position={[ribX, yBase + h / 2, side * zCenter]}
                    material={sideUi.pickMaterial(TEMPLE_MATERIALS.limestoneAshlar)}
                    castShadow
                  >
                    <boxGeometry args={[0.8, h - 0.6, width]} />
                  </mesh>
                ));
              })}
            </group>
          );
        })}

        {/* Side Chambers Roof Slabs (lift with Explode slider) */}
        <group position={[0, expRoof, 0]}>
          {[-1, 1].map((side) => (
            <mesh
              key={`side-roof-ns-${side}`}
              position={[-108.5, Y_TEMPLE + sideTotalH + 0.5, side * 20]}
              material={sideUi.pickMaterial(TEMPLE_MATERIALS.limestoneAshlar)}
              castShadow
            >
              <boxGeometry args={[83, 1.0, 10]} />
            </mesh>
          ))}
          <mesh
            position={[-145, Y_TEMPLE + sideTotalH + 0.5, 0]}
            material={sideUi.pickMaterial(TEMPLE_MATERIALS.limestoneAshlar)}
            castShadow
          >
            <boxGeometry args={[10, 1.0, 30]} />
          </mesh>
        </group>
      </group>
    </group>
  );
}
