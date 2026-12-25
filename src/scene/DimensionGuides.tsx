import { Line, Text } from '@react-three/drei';
import { COMPLEX_HALF, REED_PRECINCT_HALF, Y_GROUND, Y_INNER, Y_OUTER } from '../spec/templeSpec';
import { CUBIT_STANDARDS, formatDimension, formatDualScaleReedLabel } from '../spec/units';
import { useTempleStore } from '../store/useTempleStore';

export function DimensionGuides() {
  const showDimensions = useTempleStore((s) => s.showDimensions);
  const displayUnit = useTempleStore((s) => s.displayUnit);
  const cubitStandard = useTempleStore((s) => s.cubitStandard);
  const enclosureMode = useTempleStore((s) => s.enclosureMode);
  const lang = useTempleStore((s) => s.lang);

  if (!showDimensions) return null;

  const cubitMeters = CUBIT_STANDARDS[cubitStandard].meters;
  const lineColor = '#c89d54';
  const yGuide = Y_GROUND + 0.6;

  return (
    <group name="DimensionGuides">
      {/* 500-Cubit North-South Span (East side outside wall) */}
      <Line
        points={[
          [COMPLEX_HALF + 22, yGuide, -COMPLEX_HALF],
          [COMPLEX_HALF + 22, yGuide, COMPLEX_HALF],
        ]}
        color={lineColor}
        lineWidth={1.6}
      />
      <Line
        points={[
          [COMPLEX_HALF + 16, yGuide, -COMPLEX_HALF],
          [COMPLEX_HALF + 28, yGuide, -COMPLEX_HALF],
        ]}
        color={lineColor}
        lineWidth={1.4}
      />
      <Line
        points={[
          [COMPLEX_HALF + 16, yGuide, COMPLEX_HALF],
          [COMPLEX_HALF + 28, yGuide, COMPLEX_HALF],
        ]}
        color={lineColor}
        lineWidth={1.4}
      />
      <Text
        position={[COMPLEX_HALF + 36, yGuide + 0.5, 0]}
        rotation={[-Math.PI / 2, 0, Math.PI / 2]}
        fontSize={9}
        color="#f0ebe1"
        outlineWidth={0.6}
        outlineColor="#14171b"
        anchorX="center"
        anchorY="middle"
      >
        {formatDimension(500, displayUnit, cubitMeters, lang)}
      </Text>

      {/* 500-Cubit East-West Span (South side outside wall) */}
      <Line
        points={[
          [-COMPLEX_HALF, yGuide, COMPLEX_HALF + 22],
          [COMPLEX_HALF, yGuide, COMPLEX_HALF + 22],
        ]}
        color={lineColor}
        lineWidth={1.6}
      />
      <Line
        points={[
          [-COMPLEX_HALF, yGuide, COMPLEX_HALF + 16],
          [-COMPLEX_HALF, yGuide, COMPLEX_HALF + 28],
        ]}
        color={lineColor}
        lineWidth={1.4}
      />
      <Line
        points={[
          [COMPLEX_HALF, yGuide, COMPLEX_HALF + 16],
          [COMPLEX_HALF, yGuide, COMPLEX_HALF + 28],
        ]}
        color={lineColor}
        lineWidth={1.4}
      />
      <Text
        position={[0, yGuide + 0.5, COMPLEX_HALF + 35]}
        rotation={[-Math.PI / 2, 0, 0]}
        fontSize={9}
        color="#f0ebe1"
        outlineWidth={0.6}
        outlineColor="#14171b"
        anchorX="center"
        anchorY="middle"
      >
        {formatDimension(500, displayUnit, cubitMeters, lang)}
      </Text>

      {/* 100-Cubit Outer Court Span (Ezek 40:19, 23, 27) */}
      <Line
        points={[
          [100, Y_OUTER + 0.6, -22],
          [200, Y_OUTER + 0.6, -22],
        ]}
        color="#7cc4c6"
        lineWidth={1.4}
      />
      <Line
        points={[
          [100, Y_OUTER + 0.6, -26],
          [100, Y_OUTER + 0.6, -18],
        ]}
        color="#7cc4c6"
        lineWidth={1.2}
      />
      <Line
        points={[
          [200, Y_OUTER + 0.6, -26],
          [200, Y_OUTER + 0.6, -18],
        ]}
        color="#7cc4c6"
        lineWidth={1.2}
      />
      <Text
        position={[150, Y_OUTER + 1.1, -29]}
        rotation={[-Math.PI / 2, 0, 0]}
        fontSize={6}
        color="#d7f3f3"
        outlineWidth={0.45}
        outlineColor="#14171b"
        anchorX="center"
        anchorY="middle"
      >
        {`${lang === 'ko' ? '바깥뜰' : 'Outer Court'} ${formatDimension(100, displayUnit, cubitMeters, lang)}`}
      </Text>

      {/* 100-Cubit Inner Court Span */}
      <Line
        points={[
          [-50, Y_INNER + 0.6, 56],
          [50, Y_INNER + 0.6, 56],
        ]}
        color="#7cc4c6"
        lineWidth={1.4}
      />
      <Text
        position={[0, Y_INNER + 1.1, 63]}
        rotation={[-Math.PI / 2, 0, 0]}
        fontSize={6.5}
        color="#d7f3f3"
        outlineWidth={0.45}
        outlineColor="#14171b"
        anchorX="center"
        anchorY="middle"
      >
        {`${lang === 'ko' ? '안뜰' : 'Inner Court'} ${formatDimension(100, displayUnit, cubitMeters, lang)}`}
      </Text>

      {/* 100 × 50 Sanctuary Span */}
      <Line
        points={[
          [-150, Y_OUTER + 37, -30],
          [-50, Y_OUTER + 37, -30],
        ]}
        color="#f0ebe1"
        lineWidth={1.3}
      />
      <Text
        position={[-100, Y_OUTER + 40, -35]}
        rotation={[-Math.PI / 2, 0, 0]}
        fontSize={6}
        color="#f0ebe1"
        outlineWidth={0.45}
        outlineColor="#14171b"
        anchorX="center"
        anchorY="middle"
      >
        {`${lang === 'ko' ? '성소' : 'Sanctuary'} ${formatDimension(100, displayUnit, cubitMeters, lang)} × ${formatDimension(50, displayUnit, cubitMeters, lang)}`}
      </Text>

      {/* East Outer Gate 50 × 25 */}
      <Text
        position={[225, Y_OUTER + 26, 0]}
        rotation={[-Math.PI / 2, 0, Math.PI / 2]}
        fontSize={5.5}
        color="#f7d58b"
        outlineWidth={0.4}
        outlineColor="#14171b"
        anchorX="center"
        anchorY="middle"
      >
        {`${formatDimension(50, displayUnit, cubitMeters, lang)} × ${formatDimension(25, displayUnit, cubitMeters, lang)}`}
      </Text>

      {/* 3,000-Cubit / 500-Reed Dual-Scale Precinct Span */}
      {enclosureMode === 'dual-scale-500-reeds' && (
        <>
          <Line
            points={[
              [REED_PRECINCT_HALF + 65, yGuide, -REED_PRECINCT_HALF],
              [REED_PRECINCT_HALF + 65, yGuide, REED_PRECINCT_HALF],
            ]}
            color={lineColor}
            lineWidth={2}
          />
          <Line
            points={[
              [REED_PRECINCT_HALF + 45, yGuide, -REED_PRECINCT_HALF],
              [REED_PRECINCT_HALF + 85, yGuide, -REED_PRECINCT_HALF],
            ]}
            color={lineColor}
            lineWidth={1.8}
          />
          <Line
            points={[
              [REED_PRECINCT_HALF + 45, yGuide, REED_PRECINCT_HALF],
              [REED_PRECINCT_HALF + 85, yGuide, REED_PRECINCT_HALF],
            ]}
            color={lineColor}
            lineWidth={1.8}
          />
          <Text
            position={[REED_PRECINCT_HALF + 125, yGuide + 1, 0]}
            rotation={[-Math.PI / 2, 0, Math.PI / 2]}
            fontSize={42}
            color="#f7d58b"
            outlineWidth={2.5}
            outlineColor="#14171b"
            anchorX="center"
            anchorY="middle"
          >
            {formatDualScaleReedLabel(displayUnit, cubitMeters, lang)}
          </Text>
        </>
      )}
    </group>
  );
}
