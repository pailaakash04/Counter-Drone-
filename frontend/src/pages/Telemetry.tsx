import React, { useState, useEffect } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useDashboardStore } from '@/context/store';
import { Gauge, Radio, Battery } from 'lucide-react';

export const TelemetryPage: React.FC = () => {
  const { detections, systemStatus } = useDashboardStore();
  const [droneState, setDroneState] = useState<any>(null);
  const [telemetryHistory, setTelemetryHistory] = useState<any[]>([]);

  useEffect(() => {
    if (detections.length > 0) {
      const latest = detections[0];
      setDroneState({
        droneId: latest.drone_id,
        position: {
          x: latest.x.toFixed(2),
          y: latest.y.toFixed(2),
          z: latest.z.toFixed(2),
        },
        velocity: {
          x: latest.vx.toFixed(3),
          y: latest.vy.toFixed(3),
          z: latest.vz.toFixed(3),
        },
        speed: Math.sqrt(latest.vx ** 2 + latest.vy ** 2 + latest.vz ** 2).toFixed(2),
        frequency: (latest.frequency / 1000).toFixed(2),
        power: (Math.random() * 30 + 20).toFixed(1),
        rssi: latest.rssi.toFixed(1),
        snr: latest.snr.toFixed(1),
        confidence: latest.confidence.toFixed(1),
        timestamp: new Date(latest.timestamp).toLocaleString(),
      });

      // Build telemetry history
      const history = detections.slice(-30).map((d, i) => ({
        index: i,
        x: parseFloat(d.x.toFixed(1)),
        y: parseFloat(d.y.toFixed(1)),
        z: parseFloat(d.z.toFixed(1)),
        speed: parseFloat(Math.sqrt(d.vx ** 2 + d.vy ** 2 + d.vz ** 2).toFixed(2)),
        rssi: parseFloat(d.rssi.toFixed(1)),
        snr: parseFloat(d.snr.toFixed(1)),
      }));
      setTelemetryHistory(history);
    }
  }, [detections]);

  return (
    <div className="p-6 h-full overflow-auto">
      <h1 className="text-3xl font-bold text-radar-green mb-6 flex items-center gap-2">
        <Gauge className="w-8 h-8" />
        REAL-TIME TELEMETRY
      </h1>

      {droneState && (
        <>
          {/* Current State Card */}
          <div className="bg-military-navy rounded border border-radar-green/30 p-6 mb-6">
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-gray-400 text-sm mb-1">DRONE ID</p>
                <p className="text-xl font-bold text-radar-green">{droneState.droneId}</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm mb-1">TIMESTAMP</p>
                <p className="text-sm text-neon-cyan font-mono">{droneState.timestamp}</p>
              </div>
            </div>
          </div>

          {/* Position Metrics */}
          <div className="bg-military-navy rounded border border-neon-cyan/30 p-6 mb-6">
            <h2 className="text-neon-cyan font-bold mb-4 flex items-center gap-2">
              <Radio className="w-5 h-5" />
              POSITION
            </h2>
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-military-black rounded p-3 border border-neon-cyan/20">
                <p className="text-gray-400 text-xs">X COORDINATE</p>
                <p className="text-2xl font-bold text-neon-cyan">{droneState.position.x}</p>
                <p className="text-xs text-gray-500">meters</p>
              </div>
              <div className="bg-military-black rounded p-3 border border-neon-cyan/20">
                <p className="text-gray-400 text-xs">Y COORDINATE</p>
                <p className="text-2xl font-bold text-neon-cyan">{droneState.position.y}</p>
                <p className="text-xs text-gray-500">meters</p>
              </div>
              <div className="bg-military-black rounded p-3 border border-neon-cyan/20">
                <p className="text-gray-400 text-xs">Z COORDINATE (ALT)</p>
                <p className="text-2xl font-bold text-neon-cyan">{droneState.position.z}</p>
                <p className="text-xs text-gray-500">meters</p>
              </div>
            </div>
          </div>

          {/* Velocity Metrics */}
          <div className="bg-military-navy rounded border border-warning-red/30 p-6 mb-6">
            <h2 className="text-warning-red font-bold mb-4 flex items-center gap-2">
              <Battery className="w-5 h-5" />
              VELOCITY
            </h2>
            <div className="grid grid-cols-4 gap-4 mb-4">
              <div className="bg-military-black rounded p-3 border border-warning-red/20">
                <p className="text-gray-400 text-xs">VX</p>
                <p className="text-2xl font-bold text-warning-red">{droneState.velocity.x}</p>
                <p className="text-xs text-gray-500">m/s</p>
              </div>
              <div className="bg-military-black rounded p-3 border border-warning-red/20">
                <p className="text-gray-400 text-xs">VY</p>
                <p className="text-2xl font-bold text-warning-red">{droneState.velocity.y}</p>
                <p className="text-xs text-gray-500">m/s</p>
              </div>
              <div className="bg-military-black rounded p-3 border border-warning-red/20">
                <p className="text-gray-400 text-xs">VZ</p>
                <p className="text-2xl font-bold text-warning-red">{droneState.velocity.z}</p>
                <p className="text-xs text-gray-500">m/s</p>
              </div>
              <div className="bg-military-black rounded p-3 border border-success-green/20">
                <p className="text-gray-400 text-xs">SPEED</p>
                <p className="text-2xl font-bold text-success-green">{droneState.speed}</p>
                <p className="text-xs text-gray-500">m/s</p>
              </div>
            </div>
          </div>

          {/* RF Metrics */}
          <div className="bg-military-navy rounded border border-radar-green/30 p-6 mb-6">
            <h2 className="text-radar-green font-bold mb-4">RF TRANSMISSION</h2>
            <div className="grid grid-cols-4 gap-4">
              <div className="bg-military-black rounded p-3 border border-radar-green/20">
                <p className="text-gray-400 text-xs">FREQUENCY</p>
                <p className="text-xl font-bold text-radar-green">{droneState.frequency} GHz</p>
              </div>
              <div className="bg-military-black rounded p-3 border border-radar-green/20">
                <p className="text-gray-400 text-xs">TX POWER</p>
                <p className="text-xl font-bold text-radar-green">{droneState.power} dBm</p>
              </div>
              <div className="bg-military-black rounded p-3 border border-radar-green/20">
                <p className="text-gray-400 text-xs">RSSI</p>
                <p className="text-xl font-bold text-radar-green">{droneState.rssi} dBm</p>
              </div>
              <div className="bg-military-black rounded p-3 border border-radar-green/20">
                <p className="text-gray-400 text-xs">SNR</p>
                <p className="text-xl font-bold text-radar-green">{droneState.snr} dB</p>
              </div>
            </div>
          </div>

          {/* Multi-Parameter Timeline */}
          <div className="bg-military-navy rounded border border-neon-cyan/30 p-6 mb-6">
            <h2 className="text-neon-cyan font-bold mb-4">POSITION HISTORY</h2>
            {telemetryHistory.length > 0 ? (
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={telemetryHistory}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1a1f3a" />
                  <XAxis dataKey="index" stroke="#888" />
                  <YAxis stroke="#888" yAxisId="left" label={{ value: 'Position (m)', angle: -90, position: 'insideLeft' }} />
                  <YAxis stroke="#888" yAxisId="right" orientation="right" label={{ value: 'Speed (m/s)', angle: 90, position: 'insideRight' }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0a0e27', border: '1px solid #00ffff' }}
                    labelStyle={{ color: '#00ffff' }}
                  />
                  <Line yAxisId="left" type="monotone" dataKey="x" stroke="#ff1744" dot={false} strokeWidth={1.5} name="X Pos" />
                  <Line yAxisId="left" type="monotone" dataKey="y" stroke="#ffc107" dot={false} strokeWidth={1.5} name="Y Pos" />
                  <Line yAxisId="left" type="monotone" dataKey="z" stroke="#00ff41" dot={false} strokeWidth={1.5} name="Z Pos" />
                  <Line yAxisId="right" type="monotone" dataKey="speed" stroke="#00ffff" dot={false} strokeWidth={2} name="Speed" />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-gray-500 text-center py-16">No telemetry history available.</p>
            )}
          </div>

          {/* Signal Quality Timeline */}
          <div className="bg-military-navy rounded border border-warning-red/30 p-6">
            <h2 className="text-warning-red font-bold mb-4">SIGNAL QUALITY HISTORY</h2>
            {telemetryHistory.length > 0 ? (
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={telemetryHistory}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1a1f3a" />
                  <XAxis dataKey="index" stroke="#888" />
                  <YAxis stroke="#888" label={{ value: 'dB/dBm', angle: -90, position: 'insideLeft' }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0a0e27', border: '1px solid #ff1744' }}
                    labelStyle={{ color: '#ff1744' }}
                  />
                  <Line type="monotone" dataKey="rssi" stroke="#ff1744" dot={false} strokeWidth={2} name="RSSI" />
                  <Line type="monotone" dataKey="snr" stroke="#ffc107" dot={false} strokeWidth={2} name="SNR" />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-gray-500 text-center py-16">No signal history available.</p>
            )}
          </div>
        </>
      )}

      {!droneState && (
        <div className="bg-military-navy rounded border border-radar-green/30 p-12 text-center">
          <p className="text-gray-300">No telemetry data available. Start simulation to populate telemetry.</p>
        </div>
      )}
    </div>
  );
};

export default TelemetryPage;
