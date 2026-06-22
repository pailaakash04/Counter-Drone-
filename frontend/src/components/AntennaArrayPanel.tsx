/**
 * Antenna Array Status Component
 */

import React from 'react';
import { useDashboardStore } from '@/context/store';
import { Radio } from 'lucide-react';
import { motion } from 'framer-motion';

interface AntennaIndicator {
  id: string;
  label: string;
  phase: number;
  signal: number;
  delay: number;
}

export const AntennaArrayPanel: React.FC = () => {
  const { detections } = useDashboardStore();
  const latestDetection = detections[0];

  const antennas: AntennaIndicator[] = [
    {
      id: 'A',
      label: 'ANT A (REF)',
      phase: 0,
      signal: 0.9,
      delay: 0,
    },
    {
      id: 'B',
      label: 'ANT B',
      phase: latestDetection?.antenna_phases?.[1] ?? 0.5,
      signal: latestDetection?.antenna_signals?.[1] ?? 0.85,
      delay: 0.1,
    },
    {
      id: 'C',
      label: 'ANT C',
      phase: latestDetection?.antenna_phases?.[2] ?? 1.0,
      signal: latestDetection?.antenna_signals?.[2] ?? 0.88,
      delay: 0.2,
    },
    {
      id: 'D',
      label: 'ANT D',
      phase: latestDetection?.antenna_phases?.[3] ?? 1.5,
      signal: latestDetection?.antenna_signals?.[3] ?? 0.80,
      delay: 0.15,
    },
  ];

  return (
    <div className="h-full bg-military-navy rounded border border-radar-green/40 p-6 flex flex-col">
      <h2 className="text-lg font-bold text-radar-green mb-6 flex items-center gap-2">
        <Radio size={20} />
        ANTENNA ARRAY
      </h2>

      {/* 4-element array visualization */}
      <div className="flex-1 flex items-center justify-center mb-6">
        <svg className="w-40 h-40" viewBox="0 0 200 200">
          {/* Background circle */}
          <circle cx="100" cy="100" r="90" fill="none" stroke="rgba(0, 255, 65, 0.1)" strokeWidth="1" />

          {/* Antenna positions (square configuration) */}
          {antennas.map((ant, idx) => {
            const positions = [
              { x: 60, y: 60 },
              { x: 140, y: 60 },
              { x: 140, y: 140 },
              { x: 60, y: 140 },
            ];
            const pos = positions[idx];
            const signalIntensity = ant.signal * 100;

            return (
              <g key={ant.id}>
                {/* Signal circle */}
                <circle
                  cx={pos.x}
                  cy={pos.y}
                  r={20 + signalIntensity * 0.2}
                  fill="none"
                  stroke={`rgba(0, 255, 65, ${ant.signal * 0.5})`}
                  strokeWidth="1"
                  opacity={ant.signal}
                />

                {/* Antenna marker */}
                <circle cx={pos.x} cy={pos.y} r="8" fill="#00ff41" />
                <text
                  x={pos.x}
                  y={pos.y + 4}
                  textAnchor="middle"
                  fill="#0a0e27"
                  fontSize="10"
                  fontWeight="bold"
                >
                  {ant.id}
                </text>

                {/* Label */}
                <text
                  x={pos.x}
                  y={pos.y + 35}
                  textAnchor="middle"
                  fill="#00ff41"
                  fontSize="8"
                >
                  {(ant.signal * 100).toFixed(0)}%
                </text>
              </g>
            );
          })}

          {/* Center reference point */}
          <circle cx="100" cy="100" r="3" fill="#00ffff" />
        </svg>
      </div>

      {/* Antenna details grid */}
      <div className="grid grid-cols-2 gap-2">
        {antennas.map((ant) => (
          <motion.div
            key={ant.id}
            className="bg-black/50 rounded p-2 border border-radar-green/20"
            whileHover={{ borderColor: '#00ff41' }}
          >
            <div className="text-xs font-bold text-radar-green mb-1">{ant.label}</div>
            <div className="space-y-1 text-xs">
              <div className="flex justify-between">
                <span className="text-gray-400">Phase:</span>
                <span className="text-neon-cyan font-mono">{ant.phase.toFixed(3)}rad</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Signal:</span>
                <span className="text-neon-cyan font-mono">{(ant.signal * 100).toFixed(1)}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Delay:</span>
                <span className="text-neon-cyan font-mono">{ant.delay.toFixed(3)}μs</span>
              </div>
              {/* Signal bar */}
              <div className="w-full h-2 bg-black/50 rounded mt-1 overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-radar-green to-neon-cyan"
                  initial={{ width: 0 }}
                  animate={{ width: `${ant.signal * 100}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Array configuration info */}
      <div className="text-xs text-gray-500 mt-4 p-2 bg-black/50 rounded border border-gray-700">
        <div className="font-bold text-gray-400 mb-1">Configuration:</div>
        <div>Type: Phased Array | Elements: 4 | Spacing: λ/2 | Pattern: Square</div>
      </div>
    </div>
  );
};

export default AntennaArrayPanel;
