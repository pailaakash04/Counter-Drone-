import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ScatterChart, Scatter } from 'recharts';
import { useDashboardStore } from '@/context/store';
import { Navigation, MapPin, Zap } from 'lucide-react';

export const TrackingPage: React.FC = () => {
  const { detections, activeDetections, selectedDrone } = useDashboardStore();
  const [trajectoryData, setTrajectoryData] = useState<any[]>([]);
  const [velocityData, setVelocityData] = useState<any[]>([]);
  const [trajectoryHistory, setTrajectoryHistory] = useState<any[]>([]);

  // Build trajectory from detection history
  useEffect(() => {
    if (detections.length > 0) {
      // Position trajectory (X, Y, Z)
      const trajectory = detections.slice(-50).map((d, i) => ({
        index: i,
        x: d.x.toFixed(1),
        y: d.y.toFixed(1),
        z: d.z.toFixed(1),
        distance: Math.sqrt(d.x ** 2 + d.y ** 2 + d.z ** 2).toFixed(1),
        timestamp: new Date(d.timestamp).toLocaleTimeString(),
      }));
      setTrajectoryData(trajectory);

      // Velocity magnitude over time
      const velocity = detections.slice(-30).map((d, i) => ({
        time: i,
        vx: Math.abs(d.vx).toFixed(2),
        vy: Math.abs(d.vy).toFixed(2),
        vz: Math.abs(d.vz).toFixed(2),
        magnitude: Math.sqrt(d.vx ** 2 + d.vy ** 2 + d.vz ** 2).toFixed(2),
        timestamp: new Date(d.timestamp).toLocaleTimeString(),
      }));
      setVelocityData(velocity);

      // 3D scatter plot data (X vs Y plane)
      const scatter = detections.slice(-100).map((d, i) => ({
        x: d.x,
        y: d.y,
        z: d.z,
        index: i,
        timestamp: new Date(d.timestamp).toLocaleTimeString(),
      }));
      setTrajectoryHistory(scatter);
    }
  }, [detections]);

  // Calculate trajectory statistics
  const stats = detections.length > 0
    ? {
        totalPoints: detections.length,
        totalDistance: (detections.slice(-100).reduce((sum, d) => {
          const prev = detections[detections.indexOf(d) - 1];
          if (!prev) return sum;
          return sum + Math.sqrt(
            (d.x - prev.x) ** 2 +
            (d.y - prev.y) ** 2 +
            (d.z - prev.z) ** 2
          );
        }, 0)).toFixed(1),
        avgVelocity: (detections.slice(-30).reduce((sum, d) => sum + Math.sqrt(d.vx ** 2 + d.vy ** 2 + d.vz ** 2), 0) / 30).toFixed(2),
        maxVelocity: Math.max(...detections.map(d => Math.sqrt(d.vx ** 2 + d.vy ** 2 + d.vz ** 2))).toFixed(2),
      }
    : { totalPoints: 0, totalDistance: 0, avgVelocity: 0, maxVelocity: 0 };

  return (
    <div className="p-6 h-full overflow-auto">
      <h1 className="text-3xl font-bold text-radar-green mb-6 flex items-center gap-2">
        <Navigation className="w-8 h-8" />
        TARGET TRACKING
      </h1>

      {/* Tracking Statistics */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bg-military-navy rounded border border-radar-green/30 p-4">
          <p className="text-gray-400 text-sm">TOTAL POINTS</p>
          <p className="text-2xl font-bold text-radar-green">{stats.totalPoints}</p>
        </div>
        <div className="bg-military-navy rounded border border-neon-cyan/30 p-4">
          <p className="text-gray-400 text-sm">TOTAL DISTANCE</p>
          <p className="text-2xl font-bold text-neon-cyan">{stats.totalDistance} m</p>
        </div>
        <div className="bg-military-navy rounded border border-warning-red/30 p-4">
          <p className="text-gray-400 text-sm">AVG VELOCITY</p>
          <p className="text-2xl font-bold text-warning-red">{stats.avgVelocity} m/s</p>
        </div>
        <div className="bg-military-navy rounded border border-success-green/30 p-4">
          <p className="text-gray-400 text-sm">MAX VELOCITY</p>
          <p className="text-2xl font-bold text-success-green">{stats.maxVelocity} m/s</p>
        </div>
      </div>

      {/* 3D Position Trajectory (XY Plane) */}
      <div className="bg-military-navy rounded border border-radar-green/30 p-6 mb-6">
        <div className="flex items-center gap-2 mb-4">
          <MapPin className="w-5 h-5 text-radar-green" />
          <h2 className="text-radar-green font-bold">POSITION TRAJECTORY (XY Plane)</h2>
        </div>
        {trajectoryHistory.length > 0 ? (
          <ResponsiveContainer width="100%" height={300}>
            <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1a1f3a" />
              <XAxis type="number" dataKey="x" stroke="#888" label={{ value: 'X Position (m)', position: 'insideBottomRight', offset: -10, fill: '#888' }} />
              <YAxis type="number" dataKey="y" stroke="#888" label={{ value: 'Y Position (m)', angle: -90, position: 'insideLeft' }} />
              <Tooltip
                contentStyle={{ backgroundColor: '#0a0e27', border: '1px solid #00ff41' }}
                labelStyle={{ color: '#00ff41' }}
                cursor={{ fill: 'rgba(0, 255, 65, 0.1)' }}
              />
              <Scatter name="Trajectory" data={trajectoryHistory} fill="#00ff41" />
            </ScatterChart>
          </ResponsiveContainer>
        ) : (
          <p className="text-gray-500 text-center py-20">No trajectory data available.</p>
        )}
      </div>

      {/* Position over Time */}
      <div className="bg-military-navy rounded border border-neon-cyan/30 p-6 mb-6">
        <h2 className="text-neon-cyan font-bold mb-4">POSITION OVER TIME</h2>
        {trajectoryData.length > 0 ? (
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={trajectoryData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1a1f3a" />
              <XAxis
                dataKey="index"
                stroke="#888"
                label={{ value: 'Sample Index', position: 'insideBottomRight', offset: -10, fill: '#888' }}
              />
              <YAxis stroke="#888" label={{ value: 'Position (m)', angle: -90, position: 'insideLeft' }} />
              <Tooltip
                contentStyle={{ backgroundColor: '#0a0e27', border: '1px solid #00ffff' }}
                labelStyle={{ color: '#00ffff' }}
              />
              <Legend wrapperStyle={{ color: '#00ffff' }} />
              <Line type="monotone" dataKey="x" stroke="#ff1744" dot={false} name="X Position" strokeWidth={2} />
              <Line type="monotone" dataKey="y" stroke="#ffc107" dot={false} name="Y Position" strokeWidth={2} />
              <Line type="monotone" dataKey="z" stroke="#00ff41" dot={false} name="Z Position" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <p className="text-gray-500 text-center py-16">No position data available.</p>
        )}
      </div>

      {/* Velocity Magnitude */}
      <div className="bg-military-navy rounded border border-warning-red/30 p-6">
        <div className="flex items-center gap-2 mb-4">
          <Zap className="w-5 h-5 text-warning-red" />
          <h2 className="text-warning-red font-bold">VELOCITY MAGNITUDE</h2>
        </div>
        {velocityData.length > 0 ? (
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={velocityData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1a1f3a" />
              <XAxis
                dataKey="time"
                stroke="#888"
                label={{ value: 'Time Sample', position: 'insideBottomRight', offset: -10, fill: '#888' }}
              />
              <YAxis stroke="#888" label={{ value: 'Velocity (m/s)', angle: -90, position: 'insideLeft' }} />
              <Tooltip
                contentStyle={{ backgroundColor: '#0a0e27', border: '1px solid #ff1744' }}
                labelStyle={{ color: '#ff1744' }}
              />
              <Legend wrapperStyle={{ color: '#ff1744' }} />
              <Line type="monotone" dataKey="magnitude" stroke="#ff1744" dot={false} name="Total Velocity" strokeWidth={2} isAnimationActive={true} />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <p className="text-gray-500 text-center py-16">No velocity data available.</p>
        )}
      </div>
    </div>
  );
};

export default TrackingPage;
