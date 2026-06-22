/**
 * Dashboard Page - Main overview
 */

import React, { useEffect, useState } from 'react';
import { useDashboardStore } from '@/context/store';
import { apiService } from '@/services/api';
import { wsService } from '@/services/websocket';
import { motion } from 'framer-motion';
import { Play, Pause, RotateCcw, Plus } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export const Dashboard: React.FC = () => {
  const {
    detections,
    simulationRunning,
    setSimulationRunning,
    activeDrones,
    setActiveDrones,
  } = useDashboardStore();
  const [chartData, setChartData] = useState<any[]>([]);
  const [stats, setStats] = useState({ total: 0, active: 0, confidence: 0 });

  useEffect(() => {
    // Fetch initial data
    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Update chart data
    if (detections.length > 0) {
      const newData = detections.slice(0, 20).map((d, idx) => ({
        time: idx,
        rssi: d.rssi,
        snr: d.snr,
        confidence: d.confidence * 100,
      }));
      setChartData(newData.reverse());

      const avgConfidence =
        detections.reduce((sum, d) => sum + d.confidence, 0) / detections.length;
      setStats({
        total: detections.length,
        active: activeDrones.length,
        confidence: avgConfidence * 100,
      });
    }
  }, [detections, activeDrones]);

  const fetchData = async () => {
    try {
      const [drones, stats] = await Promise.all([
        apiService.simulation.getAll(),
        apiService.detection.getStats(),
      ]);
      setActiveDrones(drones.data.drones);
    } catch (e) {
      console.error('Failed to fetch data:', e);
    }
  };

  const handleStartSimulation = () => {
    wsService.send({ action: 'start_simulation' });
    setSimulationRunning(true);
  };

  const handleStopSimulation = () => {
    wsService.send({ action: 'stop_simulation' });
    setSimulationRunning(false);
  };

  const handleSpawnDrone = () => {
    wsService.send({
      action: 'spawn_drone',
      drone_id: `DRONE_${Date.now()}`,
      x: Math.random() * 200 - 100,
      y: Math.random() * 200 - 100,
      z: Math.random() * 100 + 50,
      vx: Math.random() * 20 - 10,
      vy: Math.random() * 20 - 10,
      vz: 0,
      frequency: 2.4e9 + Math.random() * 1e9,
    });
  };

  return (
    <div className="h-full overflow-auto p-6 space-y-6">
      {/* Top stats row */}
      <div className="grid grid-cols-4 gap-4">
        <motion.div
          className="bg-military-navy rounded border border-radar-green/30 p-6 glow"
          whileHover={{ scale: 1.05 }}
        >
          <div className="text-gray-400 text-sm mb-2">TOTAL DETECTIONS</div>
          <div className="text-4xl font-bold text-radar-green">{stats.total}</div>
        </motion.div>

        <motion.div
          className="bg-military-navy rounded border border-neon-cyan/30 p-6 glow-cyan"
          whileHover={{ scale: 1.05 }}
        >
          <div className="text-gray-400 text-sm mb-2">ACTIVE DRONES</div>
          <div className="text-4xl font-bold text-neon-cyan">{stats.active}</div>
        </motion.div>

        <motion.div
          className="bg-military-navy rounded border border-radar-green/30 p-6 glow"
          whileHover={{ scale: 1.05 }}
        >
          <div className="text-gray-400 text-sm mb-2">AVG CONFIDENCE</div>
          <div className="text-4xl font-bold text-radar-green">
            {stats.confidence.toFixed(1)}%
          </div>
        </motion.div>

        <motion.div
          className="bg-military-navy rounded border border-neon-cyan/30 p-6 glow-cyan"
          whileHover={{ scale: 1.05 }}
        >
          <div className="text-gray-400 text-sm mb-2">SIMULATION</div>
          <div className="text-2xl font-bold text-neon-cyan">
            {simulationRunning ? 'RUNNING' : 'STOPPED'}
          </div>
        </motion.div>
      </div>

      {/* Control panel */}
      <div className="bg-military-navy rounded border border-radar-green/30 p-6">
        <h3 className="text-lg font-bold text-radar-green mb-4">SIMULATION CONTROL</h3>
        <div className="flex gap-4">
          <button
            onClick={handleStartSimulation}
            disabled={simulationRunning}
            className="flex items-center gap-2 px-4 py-2 bg-radar-green/20 border border-radar-green text-radar-green rounded hover:bg-radar-green/30 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Play size={18} />
            Start
          </button>

          <button
            onClick={handleStopSimulation}
            disabled={!simulationRunning}
            className="flex items-center gap-2 px-4 py-2 bg-warning-red/20 border border-warning-red text-warning-red rounded hover:bg-warning-red/30 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Pause size={18} />
            Stop
          </button>

          <button
            onClick={handleSpawnDrone}
            className="flex items-center gap-2 px-4 py-2 bg-neon-cyan/20 border border-neon-cyan text-neon-cyan rounded hover:bg-neon-cyan/30"
          >
            <Plus size={18} />
            Spawn Drone
          </button>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-2 gap-6">
        {/* RSSI Chart */}
        <div className="bg-military-navy rounded border border-radar-green/30 p-6">
          <h3 className="text-lg font-bold text-radar-green mb-4">RSSI TREND</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0, 255, 65, 0.1)" />
              <XAxis stroke="rgba(0, 255, 65, 0.3)" />
              <YAxis stroke="rgba(0, 255, 65, 0.3)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0a0e27',
                  border: '1px solid #00ff41',
                }}
                labelStyle={{ color: '#00ff41' }}
              />
              <Line
                type="monotone"
                dataKey="rssi"
                stroke="#00ff41"
                dot={false}
                isAnimationActive={true}
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Confidence Chart */}
        <div className="bg-military-navy rounded border border-neon-cyan/30 p-6">
          <h3 className="text-lg font-bold text-neon-cyan mb-4">CONFIDENCE TREND</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0, 255, 255, 0.1)" />
              <XAxis stroke="rgba(0, 255, 255, 0.3)" />
              <YAxis stroke="rgba(0, 255, 255, 0.3)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0a0e27',
                  border: '1px solid #00ffff',
                }}
                labelStyle={{ color: '#00ffff' }}
              />
              <Line
                type="monotone"
                dataKey="confidence"
                stroke="#00ffff"
                dot={false}
                isAnimationActive={true}
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent detections */}
      <div className="bg-military-navy rounded border border-radar-green/30 p-6">
        <h3 className="text-lg font-bold text-radar-green mb-4">RECENT DETECTIONS</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-gray-300">
            <thead>
              <tr className="border-b border-radar-green/20 text-radar-green">
                <th className="text-left py-2 px-3">Drone ID</th>
                <th className="text-left py-2 px-3">Frequency</th>
                <th className="text-left py-2 px-3">Azimuth</th>
                <th className="text-left py-2 px-3">Elevation</th>
                <th className="text-left py-2 px-3">RSSI</th>
                <th className="text-left py-2 px-3">Confidence</th>
              </tr>
            </thead>
            <tbody>
              {detections.slice(0, 5).map((d, idx) => (
                <tr key={idx} className="border-b border-radar-green/10 hover:bg-radar-green/5">
                  <td className="py-2 px-3">{d.drone_id}</td>
                  <td className="py-2 px-3">{(d.frequency / 1e9).toFixed(2)} GHz</td>
                  <td className="py-2 px-3">{d.azimuth.toFixed(1)}°</td>
                  <td className="py-2 px-3">{d.elevation.toFixed(1)}°</td>
                  <td className="py-2 px-3 text-neon-cyan">{d.rssi.toFixed(2)} dBm</td>
                  <td className="py-2 px-3 text-radar-green">
                    {(d.confidence * 100).toFixed(1)}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
