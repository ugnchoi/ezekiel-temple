import { useMemo } from 'react';
import { RIVER_PATH_POINTS, Y_GROUND, Y_INNER, Y_OUTER } from '../../spec/templeSpec';
import { useTempleStore } from '../../store/useTempleStore';
import { useElementInteraction } from '../interactive';
import { TEMPLE_MATERIALS } from '../materials';

/**
 * Ezekiel 47:1-12 Temple River flowing from under the Sanctuary East threshold,
 * south of the Altar, passing south of the East Inner and East Outer Gates,
 * widening into a healing stream eastward flanked by riverbank trees.
 */
export function TempleRiver() {
  const showRiver = useTempleStore((s) => s.showRiver);
  const { handlers, pickMaterial, userData } = useElementInteraction('temple-river');

  const segments = useMemo(() => {
    const segs: Array<{
      midX: number;
      midY: number;
      midZ: number;
      length: number;
      angleY: number;
      width: number;
    }> = [];

    for (let i = 0; i < RIVER_PATH_POINTS.length - 1; i++) {
      const p1 = RIVER_PATH_POINTS[i];
      const p2 = RIVER_PATH_POINTS[i + 1];
      if (!p1 || !p2) continue;
      const dx = p2[0] - p1[0];
      const dz = p2[1] - p1[1];
      const length = Math.hypot(dx, dz);
      const angleY = -Math.atan2(dz, dx);

      // Height follows terrace drops cleanly (slightly above paving so it reads as an open rill)
      const midX = (p1[0] + p2[0]) / 2;
      const midZ = (p1[1] + p2[1]) / 2;
      let midY = Y_GROUND + 0.25;
      if (midX < 50) {
        midY = Y_INNER + 0.16;
      } else if (midX < 250) {
        midY = Y_OUTER + 0.2;
      }

      // River widens as it flows east (Ezek 47:3-5)
      const width = midX < 50 ? 2.2 : midX < 250 ? 3.2 : 5.5 + (midX - 250) * 0.08;
      segs.push({ midX, midY, midZ, length, angleY, width });
    }
    return segs;
  }, []);

  const trees = useMemo(
    () => [
      [272, 9],
      [295, 11],
      [320, 14],
      [345, 20],
      [275, 29],
      [302, 33],
      [330, 38],
      [356, 44],
    ],
    [],
  );

  if (!showRiver) return null;

  return (
    <group name="TempleRiver" userData={userData} {...handlers}>
      {segments.map((seg) => (
        <group
          key={`river-seg-${seg.midX}-${seg.midZ}`}
          position={[seg.midX, seg.midY, seg.midZ]}
          rotation={[0, seg.angleY, 0]}
        >
          {/* Carved stone channel bed */}
          <mesh position={[0, -0.08, 0]} material={TEMPLE_MATERIALS.basaltDark} receiveShadow>
            <boxGeometry args={[seg.length + 0.8, 0.12, seg.width + 0.8]} />
          </mesh>
          {/* Water surface */}
          <mesh material={pickMaterial(TEMPLE_MATERIALS.water)} receiveShadow>
            <boxGeometry args={[seg.length + 0.5, 0.16, seg.width]} />
          </mesh>
        </group>
      ))}

      {/* Cascading water drops at terrace walls (X=50 inner->outer, X=250 outer->exterior) */}
      <mesh
        position={[50.4, (Y_INNER + Y_OUTER) / 2, 17]}
        material={pickMaterial(TEMPLE_MATERIALS.water)}
      >
        <boxGeometry args={[0.8, Y_INNER - Y_OUTER + 0.3, 2.8]} />
      </mesh>
      <mesh
        position={[250.4, (Y_OUTER + Y_GROUND) / 2, 17]}
        material={pickMaterial(TEMPLE_MATERIALS.water)}
      >
        <boxGeometry args={[0.8, Y_OUTER - Y_GROUND + 0.3, 3.6]} />
      </mesh>

      {/* Stylized evergreen fruit trees along both banks east of the wall (Ezek 47:7, 12) */}
      {trees.map(([tx, tz]) => (
        <group key={`river-tree-${tx}-${tz}`} position={[tx ?? 0, Y_GROUND, tz ?? 0]}>
          <mesh position={[0, 1.8, 0]} material={TEMPLE_MATERIALS.cedarWood} castShadow>
            <cylinderGeometry args={[0.4, 0.6, 3.6, 7]} />
          </mesh>
          <mesh position={[0, 4.8, 0]} material={TEMPLE_MATERIALS.foliage} castShadow>
            <coneGeometry args={[2.6, 4.8, 8]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
