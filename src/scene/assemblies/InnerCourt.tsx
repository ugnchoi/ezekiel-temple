import { Edges } from '@react-three/drei';
import { HEIGHT_PRESETS, Y_INNER, Y_OUTER } from '../../spec/templeSpec';
import { useTempleStore } from '../../store/useTempleStore';
import { useElementInteraction } from '../interactive';
import { TEMPLE_MATERIALS } from '../materials';

export function InnerCourt() {
  const heightPreset = useTempleStore((s) => s.heightPreset);
  const { handlers, pickMaterial, showEdges, userData, isSelected } =
    useElementInteraction('inner-court');

  const wallH = HEIGHT_PRESETS[heightPreset].innerWall;
  const wallT = 3;
  const slabH = Y_INNER - Y_OUTER; // 4c rise (8 steps × 0.5c)

  // Inner Court wall spans: half = 50, gate opening = 25 ([-12.5, +12.5]) => wing = 37.5c
  const wingLen = 37.5;
  const wingCenter = 12.5 + wingLen / 2; // 31.25c
  const wallOffset = 50 - wallT / 2; // 48.5c
  const edgeColor = isSelected ? '#f7d58b' : '#2a2620';

  return (
    <group name="InnerCourt" userData={userData} {...handlers}>
      {/* 100 × 100 Cubit Elevated Inner Court Terrace (Ezek 40:47) */}
      <mesh
        position={[0, Y_OUTER + slabH / 2, 0]}
        material={pickMaterial(TEMPLE_MATERIALS.innerPavement)}
        receiveShadow
      >
        <boxGeometry args={[100, slabH, 100]} />
        {showEdges && <Edges threshold={15} color={edgeColor} />}
      </mesh>

      {/* East Inner Court Wall Wings (N & S of East Inner Gate) */}
      {[-1, 1].map((side) => (
        <mesh
          key={`ic-e-${side}`}
          position={[wallOffset, Y_INNER + wallH / 2, side * wingCenter]}
          material={pickMaterial(TEMPLE_MATERIALS.limestone)}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[wallT, wallH, wingLen]} />
          {showEdges && <Edges threshold={15} color={edgeColor} />}
        </mesh>
      ))}

      {/* North & South Inner Court Wall Wings (trimmed inside East corner) */}
      {[-1, 1].map((nsSide) =>
        [-1, 1].map((ewSide) => {
          const trimLen = ewSide > 0 ? wingLen - wallT : wingLen;
          const trimCenter = 12.5 + trimLen / 2;
          return (
            <mesh
              key={`ic-ns-${nsSide}-${ewSide}`}
              position={[ewSide * trimCenter, Y_INNER + wallH / 2, nsSide * wallOffset]}
              material={pickMaterial(TEMPLE_MATERIALS.limestone)}
              castShadow
              receiveShadow
            >
              <boxGeometry args={[trimLen, wallH, wallT]} />
              {showEdges && <Edges threshold={15} color={edgeColor} />}
            </mesh>
          );
        }),
      )}

      {/* West boundary low balustrade wings flanking Sanctuary platform (Z [-50, -30] and [30, 50]) */}
      {[-1, 1].map((side) => (
        <mesh
          key={`ic-w-${side}`}
          position={[-48.5, Y_INNER + 2.5, side * 40]}
          material={pickMaterial(TEMPLE_MATERIALS.limestoneAshlar)}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[wallT, 5, 20]} />
          {showEdges && <Edges threshold={15} color={edgeColor} />}
        </mesh>
      ))}

      {/* Two Inner Court Priests' Chambers (Ezek 40:44-46): North facing South, South facing North */}
      {[-1, 1].map((side) => (
        <group key={`ic-priest-${side}`} position={[26, Y_INNER, side * 40]}>
          <mesh
            position={[0, 4.5, 0]}
            material={pickMaterial(TEMPLE_MATERIALS.limestoneLight)}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[20, 9, 12]} />
            {showEdges && <Edges threshold={15} color={edgeColor} />}
          </mesh>
          <mesh position={[0, 9.3, 0]} material={TEMPLE_MATERIALS.limestoneAshlar}>
            <boxGeometry args={[20.4, 0.6, 12.4]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
