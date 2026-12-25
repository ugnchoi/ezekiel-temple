import { useEffect, useRef } from 'react';
import type * as THREE from 'three';
import { GATE_PLACEMENTS } from '../spec/templeSpec';
import { CUBIT_STANDARDS } from '../spec/units';
import { useTempleStore } from '../store/useTempleStore';
import { Altar } from './assemblies/Altar';
import { Gatehouse } from './assemblies/Gatehouse';
import { InnerCourt } from './assemblies/InnerCourt';
import { OuterComplex } from './assemblies/OuterComplex';
import { PriestsBlocks } from './assemblies/PriestsBlocks';
import { Sanctuary } from './assemblies/Sanctuary';
import { TempleRiver } from './assemblies/TempleRiver';
import { WesternBuilding } from './assemblies/WesternBuilding';
import { DimensionGuides } from './DimensionGuides';
import { updateClipPlane } from './materials';

export function TempleRoot() {
  const rootRef = useRef<THREE.Group>(null);
  const cubitStandard = useTempleStore((s) => s.cubitStandard);
  const enclosureMode = useTempleStore((s) => s.enclosureMode);
  const heightPreset = useTempleStore((s) => s.heightPreset);
  const cutawayEnabled = useTempleStore((s) => s.cutawayEnabled);
  const cutawayHeightCubits = useTempleStore((s) => s.cutawayHeightCubits);
  const exportRequestCounter = useTempleStore((s) => s.exportRequestCounter);
  const setExportStatus = useTempleStore((s) => s.setExportStatus);

  const cubitMeters = CUBIT_STANDARDS[cubitStandard].meters;

  // Sync shared horizontal section clipping plane in world meters
  useEffect(() => {
    updateClipPlane(cutawayEnabled, cutawayHeightCubits, cubitMeters);
  }, [cutawayEnabled, cutawayHeightCubits, cubitMeters]);

  // Handle .glb export requests preserving userData in glTF node.extras
  useEffect(() => {
    if (exportRequestCounter === 0 || !rootRef.current) return;
    let active = true;
    const target = rootRef.current;
    const filename = `ezekiel-temple-${enclosureMode}-${heightPreset}-${cubitStandard}.glb`;
    import('./exportGlb')
      .then(({ exportObjectAsGlb }) => exportObjectAsGlb(target, filename))
      .then(() => {
        if (!active) return;
        setExportStatus('done');
        window.setTimeout(() => setExportStatus('idle'), 2200);
      })
      .catch((err) => {
        console.error('GLB export failed:', err);
        if (active) setExportStatus('idle');
      });
    return () => {
      active = false;
    };
  }, [exportRequestCounter, enclosureMode, heightPreset, cubitStandard, setExportStatus]);

  return (
    <>
      <group
        ref={rootRef}
        name="EzekielTemple"
        scale={cubitMeters}
        userData={{
          project: 'ezekiel-temple',
          unit: 'meters',
          cubitStandard,
          cubitMeters,
          enclosureMode,
          heightPreset,
        }}
      >
        <OuterComplex />
        {GATE_PLACEMENTS.map((gate) => (
          <Gatehouse key={gate.id} placement={gate} />
        ))}
        <InnerCourt />
        <Altar />
        <Sanctuary />
        <WesternBuilding />
        <PriestsBlocks />
        <TempleRiver />
      </group>
      <group name="EzekielTempleGuides" scale={cubitMeters}>
        <DimensionGuides />
      </group>
    </>
  );
}
