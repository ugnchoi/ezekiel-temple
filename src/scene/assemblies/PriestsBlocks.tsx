import { Edges } from '@react-three/drei';
import { HEIGHT_PRESETS, PRIESTS_BLOCKS, Y_OUTER } from '../../spec/templeSpec';
import { useTempleStore } from '../../store/useTempleStore';
import { useElementInteraction } from '../interactive';
import { TEMPLE_MATERIALS } from '../materials';

/**
 * Twin 3-Story Priests' Chambers Blocks (Ezek 42:1-14):
 * North: X [-150, -50], Z [-100, -50]
 * South: X [-150, -50], Z [50, 100]
 * Features inner 100c terraced wing stepping back on upper stories (galley ledges / ʾattîqîm),
 * 10c central walkway (LXX 42:4), 50c outer wing, and 50c screening wall.
 */
export function PriestsBlocks() {
  const heightPreset = useTempleStore((s) => s.heightPreset);
  const explodeAmount = useTempleStore((s) => s.explodeAmount);
  const { handlers, pickMaterial, showEdges, userData, isSelected } =
    useElementInteraction('priests-blocks');

  const [h1, h2, h3] = HEIGHT_PRESETS[heightPreset].priestsBlockStories;
  const edgeColor = isSelected ? '#f7d58b' : '#2a2620';

  const stories = [
    { idx: 0, h: h1, yBase: Y_OUTER, depth: 16, expY: 0 },
    { idx: 1, h: h2, yBase: Y_OUTER + h1, depth: 13, expY: explodeAmount * 5 },
    { idx: 2, h: h3, yBase: Y_OUTER + h1 + h2, depth: 10, expY: explodeAmount * 10 },
  ];

  // Render North (-1) and South (+1) mirror-image blocks
  return (
    <group name="PriestsBlocks" userData={userData} {...handlers}>
      {([-1, 1] as const).map((side) => {
        // Inner face toward Sanctuary starts at |Z| = 50, outer face at |Z| = 100
        // Inner wing occupies |Z| [50, 66] on story 1, stepping outward to [53, 66] -> [56, 66]
        // Central 10c walkway occupies |Z| [66, 76]
        // Outer 50c wing occupies X [-150, -100], |Z| [76, 94]; 50c screen wall at X [-100, -50], |Z| = 97
        const zDir = side;
        return (
          <group key={`priests-${side}`}>
            {/* Base pavement */}
            <mesh
              position={[-100, Y_OUTER + 0.1, zDir * 75]}
              material={TEMPLE_MATERIALS.innerPavement}
              receiveShadow
            >
              <boxGeometry args={[100, 0.2, 50]} />
            </mesh>

            {/* Inner 100c 3-story terraced setback wing */}
            {stories.map((st) => {
              const zOuterFace = 66;
              const zCenter = zOuterFace - st.depth / 2;
              return (
                <group key={`inner-wing-${side}-${st.idx}`} position={[0, st.expY, 0]}>
                  <mesh
                    position={[-100, st.yBase + st.h / 2, zDir * zCenter]}
                    material={pickMaterial(TEMPLE_MATERIALS.limestoneLight)}
                    castShadow
                    receiveShadow
                  >
                    <boxGeometry args={[100, st.h - 0.15, st.depth]} />
                    {showEdges && <Edges threshold={15} color={edgeColor} />}
                  </mesh>
                  {/* Gallery balcony lip along stepped inner face */}
                  <mesh
                    position={[-100, st.yBase + st.h - 0.15, zDir * zCenter]}
                    material={TEMPLE_MATERIALS.limestoneAshlar}
                  >
                    <boxGeometry args={[100.2, 0.3, st.depth + 0.2]} />
                  </mesh>
                </group>
              );
            })}

            {/* Outer 50c wing (western half: X [-150, -100], |Z| [76, 94]) */}
            {stories.map((st) => {
              const outerDepth = st.depth - 2;
              const zCenter = 94 - outerDepth / 2;
              return (
                <mesh
                  key={`outer-wing-${side}-${st.idx}`}
                  position={[-125, st.yBase + st.h / 2 + st.expY, zDir * zCenter]}
                  material={pickMaterial(TEMPLE_MATERIALS.limestone)}
                  castShadow
                  receiveShadow
                >
                  <boxGeometry args={[50, st.h - 0.15, outerDepth]} />
                  {showEdges && <Edges threshold={15} color={edgeColor} />}
                </mesh>
              );
            })}

            {/* 50-cubit Outer Screening Wall (Ezek 42:7-8) along eastern half X [-100, -50] */}
            <mesh
              position={[-75, Y_OUTER + 5, zDir * 98]}
              material={pickMaterial(TEMPLE_MATERIALS.limestoneAshlar)}
              castShadow
              receiveShadow
            >
              <boxGeometry args={[50, 10, PRIESTS_BLOCKS.outerScreenWallThickness]} />
              {showEdges && <Edges threshold={15} color={edgeColor} />}
            </mesh>
          </group>
        );
      })}
    </group>
  );
}
