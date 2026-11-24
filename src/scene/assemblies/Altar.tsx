import { Edges } from '@react-three/drei';
import { ALTAR_TIERS, Y_INNER } from '../../spec/templeSpec';
import { useElementInteraction } from '../interactive';
import { TEMPLE_MATERIALS } from '../materials';

/**
 * Altar of Burnt Offering (Har'el / Ari'el, Ezek 43:13-17) centered at (0, Y_INNER, 0).
 * Stepped tiers: 18×18×1 -> 16×16×2 -> 14×14×4 -> 12×12×4 = 11 cubits high + 4 corner horns + east steps.
 */
export function Altar() {
  const { handlers, pickMaterial, showEdges, userData, isSelected } =
    useElementInteraction('altar-burnt-offering');
  const edgeColor = isSelected ? '#f7d58b' : '#2a2620';

  let currentY = Y_INNER;
  const tierNodes = ALTAR_TIERS.map((tier) => {
    const centerY = currentY + tier.height / 2;
    const topY = currentY + tier.height;
    currentY = topY;
    return { ...tier, centerY, topY };
  });

  const altarTopY = currentY; // Y_INNER + 11

  return (
    <group name="AltarOfBurntOffering" userData={userData} {...handlers}>
      {tierNodes.map((tier) => (
        <group key={tier.id}>
          <mesh
            position={[0, tier.centerY, 0]}
            material={pickMaterial(
              tier.id === 'hearth' ? TEMPLE_MATERIALS.limestoneAshlar : TEMPLE_MATERIALS.limestone,
            )}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[tier.size, tier.height, tier.size]} />
            {showEdges && <Edges threshold={15} color={edgeColor} />}
          </mesh>
          {/* Decorative border rim where specified (1-span = 0.5c) */}
          {tier.rimWidth > 0 && (
            <mesh
              position={[0, tier.topY + 0.15, 0]}
              material={pickMaterial(TEMPLE_MATERIALS.limestoneAshlar)}
              receiveShadow
            >
              <boxGeometry args={[tier.size + 0.15, 0.3, tier.size + 0.15]} />
            </mesh>
          )}
        </group>
      ))}

      {/* Dark recessed hearth ember basin on top of 12×12 altar */}
      <mesh
        position={[0, altarTopY + 0.08, 0]}
        material={TEMPLE_MATERIALS.basaltDark}
        receiveShadow
      >
        <boxGeometry args={[9.2, 0.16, 9.2]} />
      </mesh>

      {/* Four Corner Horns (1 cubit high, Ezek 43:15) */}
      {[-1, 1].map((sx) =>
        [-1, 1].map((sz) => (
          <mesh
            key={`horn-${sx}-${sz}`}
            position={[sx * 5.4, altarTopY + 0.65, sz * 5.4]}
            material={TEMPLE_MATERIALS.bronze}
            castShadow
          >
            <boxGeometry args={[1.1, 1.3, 1.1]} />
            {showEdges && <Edges threshold={15} color={edgeColor} />}
          </mesh>
        )),
      )}

      {/* East-facing stepped ascent (Ezek 43:17) from +X up to hearth ledge */}
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((stepIndex) => {
        const rise = ((stepIndex + 1) / 10) * 7.2;
        const stepX = 15.5 - stepIndex * 0.9;
        return (
          <mesh
            key={`altar-step-${stepX}`}
            position={[stepX, Y_INNER + rise / 2, 0]}
            material={pickMaterial(TEMPLE_MATERIALS.limestoneAshlar)}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[0.9, rise, 4.2]} />
          </mesh>
        );
      })}
    </group>
  );
}
