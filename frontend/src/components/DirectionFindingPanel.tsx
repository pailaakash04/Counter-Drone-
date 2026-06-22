/**
 * Direction Finding Panel Component
 */

import React from 'react';
import { useDashboardStore } from '@/context/store';
import { formatBearing, formatConfidence } from '@/utils';
import { Compass } from 'lucide-react';
import { motion } from 'framer-motion';

export const DirectionFindingPanel: React.FC = () => {
  const { detections } = useDashboardStore();
  const latestDetection = detections[0];

  const azimuth = latestDetection?.azimuth ?? 0;
  const elevation = latestDetection?.elevation ?? 0;
  const confidence = latestDetection?.confidence ?? 0;
  const bearing = formatBearing(azimuth);

  return (
    <div className="h-full bg-military-navy rounded border border-neon-cyan/40 p-6 flex flex-col">
      <h2 className="text-lg font-bold text-neon-cyan mb-6 flex items-center gap-2">
        <Compass size={20} />
        DIRECTION FINDING
      </h2>

      {/* Main compass display */}
      <div className="flex-1 flex items-center justify-center mb-6">
        <div className="relative w-48 h-48">
          {/* Compass circle */}
          <svg className="w-full h-full" viewBox="0 0 200 200">
            {/* Background */}
            <circle cx="100" cy="100" r="95" fill="none" stroke="rgba(0, 255, 255, 0.1)" strokeWidth="2" />

            {/* Cardinal directions */}
            <text x="100" y="20" textAnchor="middle" fill="#00ffff" fontSize="12" fontWeight="bold">
              N
            </text>
            <text x="180" y="105" textAnchor="start" fill="#00ffff" fontSize="12" fontWeight="bold">
              E
            </text>
            <text x="100" y="190" textAnchor="middle" fill="#00ffff" fontSize="12" fontWeight="bold">
              S
            </text>
            <text x="20" y="105" textAnchor="end" fill="#00ffff" fontSize="12" fontWeight="bold">
              W
            </text>

            {/* Degree markers */}
            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
              const rad = (angle * Math.PI) / 180;
              const x1 = 100 + 90 * Math.cos(rad - Math.PI / 2);
              const y1 = 100 + 90 * Math.sin(rad - Math.PI / 2);
              const x2 = 100 + 85 * Math.cos(rad - Math.PI / 2);
              const y2 = 100 + 85 * Math.sin(rad - Math.PI / 2);
              return (
                <line
                  key={`mark-${angle}`}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="rgba(0, 255, 255, 0.3)"
                  strokeWidth="1"
                />
              );
            })}

            {/* Azimuth needle */}
            <g transform={`rotate(${azimuth} 100 100)`}>
              <line x1="100" y1="100" x2="100" y2="30" stroke="#00ff41" strokeWidth="3" />
              <polygon points="100,25 95,35 105,35" fill="#00ff41" />
            </g>

            {/* Center dot */}
            <circle cx="100" cy="100" r="4" fill="#00ffff" />
          </svg>

          {/* Current azimuth text in center */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center flex-col"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="text-3xl font-bold text-radar-green">{azimuth.toFixed(1)}°</div>
            <div className="text-sm text-neon-cyan">{bearing}</div>
          </motion.div>
        </div>
      </div>

      {/* Metrics grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-black/50 rounded p-3 border border-neon-cyan/20">
          <div className="text-xs text-gray-400 mb-1">AZIMUTH</div>
          <div className="text-xl font-mono text-neon-cyan">{azimuth.toFixed(2)}°</div>
        </div>
        <div className="bg-black/50 rounded p-3 border border-neon-cyan/20">
          <div className="text-xs text-gray-400 mb-1">ELEVATION</div>
          <div className="text-xl font-mono text-neon-cyan">{elevation.toFixed(2)}°</div>
        </div>
        <div className="bg-black/50 rounded p-3 border border-neon-cyan/20">
          <div className="text-xs text-gray-400 mb-1">BEARING</div>
          <div className="text-xl font-mono text-radar-green">{bearing}</div>
        </div>
        <div className="bg-black/50 rounded p-3 border border-neon-cyan/20">
          <div className="text-xs text-gray-400 mb-1">CONFIDENCE</div>
          <div className="text-xl font-mono text-radar-green">{formatConfidence(confidence)}</div>
        </div>
      </div>
    </div>
  );
};

export default DirectionFindingPanel;
