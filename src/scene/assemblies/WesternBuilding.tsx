import { Edges } from '@react-three/drei';
import { HEIGHT_PRESETS, WESTERN_BUILDING_SPEC, Y_OUTER } from '../../spec/templeSpec';
import { useTempleStore } from '../../store/useTempleStore';
import { useElementInteraction } from '../interactive';
import { TEMPLE_MATERIALS } from '../materials';

/**
 * Separate Area (Gizrâ, X [-170, -150]) & Western Building (Binyān, X [-250, -170], Z [-50, 50]).
 * Interior 70 × 90 cubits enclosed by 5-cubit stone walls (Ezek 41:12-15).
 */
export function WesternBuilding() {
  const heightPreset = useTempleStore((s) => s.heightPreset);
  const explodeAmount = useTempleStore((s) => s.explodeAmount);
  const { handlers, pickMaterial, showEdges, userData, isSelected } =
    useElementInteraction('western-building');

  const h = HEIGHT_PRESETS[heightPreset].westernBuilding;
  const wallT = WESTERN_BUILDING_SPEC.wallThickness; // 5c
  const roofY = explodeAmount * 14;
  const edgeColor = isSelected ? '#f7d58b' : '#2a2620';

  return (
    <group name="WesternBuilding" userData={userData} {...handlers}>
      {/* Separate Area (Gizrâ) 20 × 100 paved yard */}
      <mesh
        position={[-160, Y_OUTER + 0.1, 0]}
        material={TEMPLE_MATERIALS.innerPavement}
        receiveShadow
      >
        <boxGeometry args={[20, 0.2, 100]} />
      </mesh>

      {/* Western Building Floor */}
      <mesh
        position={[-210, Y_OUTER + 0.12, 0]}
        material={TEMPLE_MATERIALS.pavementStone}
        receiveShadow
      >
        <boxGeometry args={[80, 0.24, 100]} />
      </mesh>

      {/* West Wall (5c thick, X [-250, -245]) & East Wall (5c thick, X [-175, -170]) */}
      {[-247.5, -172.5].map((xPos) => (
        <mesh
          key={`wb-ew-${xPos}`}
          position={[xPos, Y_OUTER + h / 2, 0]}
          material={pickMaterial(TEMPLE_MATERIALS.limestone)}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[wallT, h, 100]} />
          {showEdges && <Edges threshold={15} color={edgeColor} />}
        </mesh>
      ))}

      {/* North & South Walls (5c thick, Z [±45, ±50], X [-245, -175] = 70c) */}
      {[-47.5, 47.5].map((zPos) => (
        <mesh
          key={`wb-ns-${zPos}`}
          position={[-210, Y_OUTER + h / 2, zPos]}
          material={pickMaterial(TEMPLE_MATERIALS.limestone)}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[70, h, wallT]} />
          {showEdges && <Edges threshold={15} color={edgeColor} />}
        </mesh>
      ))}

      {/* Roof Slab (lifts cleanly with Explode slider to expose 70 × 90 interior) */}
      <mesh
        position={[-210, Y_OUTER + h + 0.6 + roofY, 0]}
        material={pickMaterial(TEMPLE_MATERIALS.limestoneAshlar)}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[80.6, 1.2, 100.6]} />
        {showEdges && <Edges threshold={15} color={edgeColor} />}
      </mesh>
    </group>
  );
}
