'use client';

import { RoomDimensions } from '@/lib/roomModeCalculator';

interface ControlPanelProps {
  dimensions: RoomDimensions;
  setDimensions: (dimensions: RoomDimensions) => void;
  visualizationMode: '2d-slice' | '3d-volume';
  setVisualizationMode: (mode: '2d-slice' | '3d-volume') => void;
  sliceHeight: number;
  setSliceHeight: (height: number) => void;
  maxFrequency: number;
  setMaxFrequency: (freq: number) => void;
}

export function ControlPanel({
  dimensions,
  setDimensions,
  visualizationMode,
  setVisualizationMode,
  sliceHeight,
  setSliceHeight,
  maxFrequency,
  setMaxFrequency
}: ControlPanelProps) {
  return (
    <div className="bg-gray-800 p-6 rounded-lg space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-4 text-green-400">Room Dimensions</h2>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">
              Length (X-axis): {dimensions.length.toFixed(2)} m
            </label>
            <input
              type="range"
              min="2"
              max="20"
              step="0.1"
              value={dimensions.length}
              onChange={(e) =>
                setDimensions({ ...dimensions, length: parseFloat(e.target.value) })
              }
              className="w-full"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Width (Z-axis): {dimensions.width.toFixed(2)} m
            </label>
            <input
              type="range"
              min="2"
              max="20"
              step="0.1"
              value={dimensions.width}
              onChange={(e) =>
                setDimensions({ ...dimensions, width: parseFloat(e.target.value) })
              }
              className="w-full"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Height (Y-axis): {dimensions.height.toFixed(2)} m
            </label>
            <input
              type="range"
              min="2"
              max="10"
              step="0.1"
              value={dimensions.height}
              onChange={(e) =>
                setDimensions({ ...dimensions, height: parseFloat(e.target.value) })
              }
              className="w-full"
            />
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-4 text-green-400">Analysis Settings</h2>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">
              Max Frequency: {maxFrequency} Hz
            </label>
            <input
              type="range"
              min="50"
              max="500"
              step="10"
              value={maxFrequency}
              onChange={(e) => setMaxFrequency(parseInt(e.target.value))}
              className="w-full"
            />
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-4 text-green-400">Visualization Mode</h2>

        <div className="space-y-4">
          <div className="flex gap-4">
            <button
              onClick={() => setVisualizationMode('2d-slice')}
              className={`px-4 py-2 rounded ${
                visualizationMode === '2d-slice'
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-700 text-gray-300'
              }`}
            >
              2D Slice
            </button>
            <button
              onClick={() => setVisualizationMode('3d-volume')}
              className={`px-4 py-2 rounded ${
                visualizationMode === '3d-volume'
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-700 text-gray-300'
              }`}
            >
              3D Volume
            </button>
          </div>

          {visualizationMode === '2d-slice' && (
            <div>
              <label className="block text-sm font-medium mb-2">
                Slice Height: {sliceHeight.toFixed(2)} m
              </label>
              <input
                type="range"
                min="0"
                max={dimensions.height}
                step="0.05"
                value={sliceHeight}
                onChange={(e) => setSliceHeight(parseFloat(e.target.value))}
                className="w-full"
              />
            </div>
          )}
        </div>
      </div>

      <div className="text-xs text-gray-400 pt-4 border-t border-gray-700">
        <p>Speed of sound: 343 m/s (20°C)</p>
        <p>Calculation: All modes (Axial, Tangential, Oblique)</p>
      </div>
    </div>
  );
}
