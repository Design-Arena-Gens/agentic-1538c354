'use client';

import { Mode } from '@/lib/roomModeCalculator';

interface ModeListProps {
  modes: Mode[];
}

export function ModeList({ modes }: ModeListProps) {
  const axialModes = modes.filter(m => m.type === 'axial');
  const tangentialModes = modes.filter(m => m.type === 'tangential');
  const obliqueModes = modes.filter(m => m.type === 'oblique');

  return (
    <div className="bg-gray-800 p-6 rounded-lg space-y-4 max-h-[calc(100vh-2rem)] overflow-y-auto">
      <h2 className="text-2xl font-bold text-green-400 sticky top-0 bg-gray-800 pb-2">
        Room Modes
      </h2>

      <div className="text-sm text-gray-300">
        <p>Total modes: <span className="text-white font-bold">{modes.length}</span></p>
        <p>Axial: <span className="text-blue-400 font-bold">{axialModes.length}</span></p>
        <p>Tangential: <span className="text-yellow-400 font-bold">{tangentialModes.length}</span></p>
        <p>Oblique: <span className="text-red-400 font-bold">{obliqueModes.length}</span></p>
      </div>

      <div className="space-y-4">
        <ModeSection title="Axial Modes" modes={axialModes} color="blue" />
        <ModeSection title="Tangential Modes" modes={tangentialModes} color="yellow" />
        <ModeSection title="Oblique Modes" modes={obliqueModes} color="red" />
      </div>
    </div>
  );
}

function ModeSection({
  title,
  modes,
  color
}: {
  title: string;
  modes: Mode[];
  color: 'blue' | 'yellow' | 'red';
}) {
  const colorClass = {
    blue: 'text-blue-400',
    yellow: 'text-yellow-400',
    red: 'text-red-400'
  }[color];

  if (modes.length === 0) return null;

  return (
    <div>
      <h3 className={`text-lg font-semibold ${colorClass} mb-2`}>{title}</h3>
      <div className="space-y-1 text-sm">
        {modes.slice(0, 20).map((mode, idx) => (
          <div
            key={`${mode.nx}-${mode.ny}-${mode.nz}`}
            className="flex justify-between bg-gray-700 px-3 py-2 rounded"
          >
            <span className="font-mono">
              ({mode.nx}, {mode.ny}, {mode.nz})
            </span>
            <span className="font-bold">{mode.frequency.toFixed(2)} Hz</span>
          </div>
        ))}
        {modes.length > 20 && (
          <p className="text-gray-400 text-xs pt-2">
            ... and {modes.length - 20} more modes
          </p>
        )}
      </div>
    </div>
  );
}
