'use client';

import { useState, useMemo } from 'react';
import { RoomDimensions, calculateRoomModes } from '@/lib/roomModeCalculator';
import { RoomVisualization } from '@/components/RoomVisualization';
import { ControlPanel } from '@/components/ControlPanel';
import { ModeList } from '@/components/ModeList';

export default function Home() {
  const [dimensions, setDimensions] = useState<RoomDimensions>({
    length: 6,
    width: 5,
    height: 3
  });

  const [maxFrequency, setMaxFrequency] = useState(300);
  const [visualizationMode, setVisualizationMode] = useState<'2d-slice' | '3d-volume'>('2d-slice');
  const [sliceHeight, setSliceHeight] = useState(1.2);

  // Calculate modes when dimensions or frequency change
  const modes = useMemo(() => {
    return calculateRoomModes(dimensions, maxFrequency);
  }, [dimensions, maxFrequency]);

  return (
    <main className="min-h-screen p-8">
      <div className="max-w-[1920px] mx-auto">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-green-400 mb-2">
            Advanced Rectangular Room Mode Calculator
          </h1>
          <p className="text-gray-400">
            High-precision acoustic analysis with real-time 3D visualization
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Panel - Controls */}
          <div className="lg:col-span-1">
            <ControlPanel
              dimensions={dimensions}
              setDimensions={setDimensions}
              visualizationMode={visualizationMode}
              setVisualizationMode={setVisualizationMode}
              sliceHeight={sliceHeight}
              setSliceHeight={setSliceHeight}
              maxFrequency={maxFrequency}
              setMaxFrequency={setMaxFrequency}
            />
          </div>

          {/* Center - 3D Visualization */}
          <div className="lg:col-span-2">
            <div className="bg-gray-800 rounded-lg overflow-hidden" style={{ height: 'calc(100vh - 12rem)' }}>
              <RoomVisualization
                dimensions={dimensions}
                modes={modes}
                visualizationMode={visualizationMode}
                sliceHeight={sliceHeight}
              />
            </div>

            {/* Legend */}
            <div className="mt-4 bg-gray-800 p-4 rounded-lg">
              <h3 className="text-sm font-semibold mb-2 text-green-400">Pressure Scale</h3>
              <div className="flex items-center gap-2">
                <div className="flex-1 h-6 rounded" style={{
                  background: 'linear-gradient(to right, #0000ff, #00ffff, #00ff00, #ffff00, #ff0000)'
                }} />
                <div className="flex justify-between text-xs text-gray-400 w-full mt-1">
                  <span>Low</span>
                  <span>Medium</span>
                  <span>High</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel - Mode List */}
          <div className="lg:col-span-1">
            <ModeList modes={modes} />
          </div>
        </div>
      </div>
    </main>
  );
}
