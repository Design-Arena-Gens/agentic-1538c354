'use client';

import { useMemo } from 'react';
import * as THREE from 'three';
import { RoomDimensions, Mode, generate2DSlice, generate3DVolumeData } from '@/lib/roomModeCalculator';

interface RoomSceneProps {
  dimensions: RoomDimensions;
  modes: Mode[];
  visualizationMode: '2d-slice' | '3d-volume';
  sliceHeight: number;
}

export function RoomScene({
  dimensions,
  modes,
  visualizationMode,
  sliceHeight
}: RoomSceneProps) {
  return (
    <group>
      {/* Room wireframe */}
      <RoomWireframe dimensions={dimensions} />

      {/* Visualization based on mode */}
      {visualizationMode === '2d-slice' ? (
        <SliceVisualization
          dimensions={dimensions}
          modes={modes}
          sliceHeight={sliceHeight}
        />
      ) : (
        <VolumeVisualization
          dimensions={dimensions}
          modes={modes}
        />
      )}
    </group>
  );
}

function RoomWireframe({ dimensions }: { dimensions: RoomDimensions }) {
  return (
    <lineSegments>
      <edgesGeometry args={[new THREE.BoxGeometry(dimensions.length, dimensions.height, dimensions.width)]} />
      <lineBasicMaterial color="#00ff88" opacity={0.6} transparent />
    </lineSegments>
  );
}

function SliceVisualization({
  dimensions,
  modes,
  sliceHeight
}: {
  dimensions: RoomDimensions;
  modes: Mode[];
  sliceHeight: number;
}) {
  const resolution = 128;

  const { texture, minVal, maxVal } = useMemo(() => {
    const sliceData = generate2DSlice(sliceHeight, resolution, modes, dimensions);

    // Find min/max for normalization
    let min = Infinity;
    let max = -Infinity;
    for (let i = 0; i < sliceData.length; i++) {
      if (sliceData[i] < min) min = sliceData[i];
      if (sliceData[i] > max) max = sliceData[i];
    }

    // Create texture with color mapping
    const canvas = document.createElement('canvas');
    canvas.width = resolution;
    canvas.height = resolution;
    const ctx = canvas.getContext('2d')!;
    const imageData = ctx.createImageData(resolution, resolution);

    for (let i = 0; i < resolution; i++) {
      for (let j = 0; j < resolution; j++) {
        const idx = i * resolution + j;
        const normalized = (sliceData[idx] - min) / (max - min);

        // Color mapping: blue (low) -> green -> yellow -> red (high)
        const pixelIdx = idx * 4;
        const color = valueToColor(normalized);

        imageData.data[pixelIdx] = color.r;
        imageData.data[pixelIdx + 1] = color.g;
        imageData.data[pixelIdx + 2] = color.b;
        imageData.data[pixelIdx + 3] = 255;
      }
    }

    ctx.putImageData(imageData, 0, 0);

    const texture = new THREE.CanvasTexture(canvas);
    texture.needsUpdate = true;

    return { texture, minVal: min, maxVal: max };
  }, [dimensions, modes, sliceHeight, resolution]);

  // Position slice at specified height
  const yPos = sliceHeight - dimensions.height / 2;

  return (
    <mesh position={[0, yPos, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[dimensions.length, dimensions.width, 1, 1]} />
      <meshBasicMaterial map={texture} side={THREE.DoubleSide} transparent opacity={0.9} />
    </mesh>
  );
}

function VolumeVisualization({
  dimensions,
  modes
}: {
  dimensions: RoomDimensions;
  modes: Mode[];
}) {
  const { geometry, material } = useMemo(() => {
    const resolution = { x: 32, y: 24, z: 32 };
    const volumeData = generate3DVolumeData(resolution, modes, dimensions);

    // Find threshold for showing only high-pressure regions
    const sorted = Array.from(volumeData).sort((a, b) => b - a);
    const threshold = sorted[Math.floor(sorted.length * 0.3)]; // Top 30%

    const geometry = new THREE.BufferGeometry();
    const positions: number[] = [];
    const colors: number[] = [];

    const stepX = dimensions.length / (resolution.x - 1);
    const stepY = dimensions.height / (resolution.y - 1);
    const stepZ = dimensions.width / (resolution.z - 1);

    let idx = 0;
    for (let k = 0; k < resolution.z; k++) {
      for (let j = 0; j < resolution.y; j++) {
        for (let i = 0; i < resolution.x; i++) {
          const pressure = volumeData[idx++];

          if (pressure > threshold) {
            // Position in world space (centered)
            const x = i * stepX - dimensions.length / 2;
            const y = j * stepY - dimensions.height / 2;
            const z = k * stepZ - dimensions.width / 2;

            positions.push(x, y, z);

            // Color based on pressure intensity
            const normalized = (pressure - threshold) / (1 - threshold);
            const color = valueToColor(normalized);
            colors.push(color.r / 255, color.g / 255, color.b / 255);
          }
        }
      }
    }

    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 0.15,
      vertexColors: true,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    return { geometry, material };
  }, [dimensions, modes]);

  return <points geometry={geometry} material={material} />;
}

// Helper function to map normalized value [0,1] to color
function valueToColor(normalized: number): { r: number; g: number; b: number } {
  // Blue -> Cyan -> Green -> Yellow -> Red
  const h = (1 - normalized) * 240; // 240° (blue) to 0° (red)
  const s = 100;
  const l = 50;

  return hslToRgb(h, s, l);
}

function hslToRgb(h: number, s: number, l: number): { r: number; g: number; b: number } {
  s /= 100;
  l /= 100;

  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;

  let r = 0, g = 0, b = 0;

  if (0 <= h && h < 60) {
    r = c; g = x; b = 0;
  } else if (60 <= h && h < 120) {
    r = x; g = c; b = 0;
  } else if (120 <= h && h < 180) {
    r = 0; g = c; b = x;
  } else if (180 <= h && h < 240) {
    r = 0; g = x; b = c;
  } else if (240 <= h && h < 300) {
    r = x; g = 0; b = c;
  } else if (300 <= h && h < 360) {
    r = c; g = 0; b = x;
  }

  return {
    r: Math.round((r + m) * 255),
    g: Math.round((g + m) * 255),
    b: Math.round((b + m) * 255)
  };
}
