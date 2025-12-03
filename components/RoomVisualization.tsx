'use client';

import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { RoomScene } from './RoomScene';
import { RoomDimensions, Mode } from '@/lib/roomModeCalculator';

interface RoomVisualizationProps {
  dimensions: RoomDimensions;
  modes: Mode[];
  visualizationMode: '2d-slice' | '3d-volume';
  sliceHeight: number;
}

export function RoomVisualization({
  dimensions,
  modes,
  visualizationMode,
  sliceHeight
}: RoomVisualizationProps) {
  return (
    <div className="w-full h-full">
      <Canvas>
        <PerspectiveCamera makeDefault position={[8, 6, 8]} />
        <OrbitControls />
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} />

        <RoomScene
          dimensions={dimensions}
          modes={modes}
          visualizationMode={visualizationMode}
          sliceHeight={sliceHeight}
        />
      </Canvas>
    </div>
  );
}
