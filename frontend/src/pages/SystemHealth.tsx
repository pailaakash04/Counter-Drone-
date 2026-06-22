import React, { useState, useEffect } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { useDashboardStore } from '@/context/store';
import { Activity, Zap, Database, Network, Cpu } from 'lucide-react';

export const SystemHealthPage: React.FC = () => {
  const { detections, systemStatus, connectionStatus } = useDashboardStore();
  const [systemMetrics, setSystemMetrics] = useState<any>(null);
  const [performanceHistory, setPerformanceHistory] = useState<any[]>([]);

  useEffect(() => {
    // Simulate system metrics
    const metrics = {
      cpuUsage: Math.random() * 80 + 10,
      memoryUsage: Math.random() * 70 + 20,
      diskUsage: Math.random() * 60 + 15,
      networkLatency: Math.random() * 150 + 10,
      apiResponseTime: Math.random() * 500 + 100,
      databaseConnections: Math.floor(Math.random() * 10 + 5),
      uptime: systemStatus?.uptime_seconds || 0,
      detectionRate: detections.length > 0 ? (detections.length / 10).toFixed(1) : 0,
    };

    setSystemMetrics(metrics);

    // Build performance history
    const history = Array.from({ length: 20 }, (_, i) => ({
      index: i,
      cpu: Math.random() * 80 + 10,
      memory: Math.random() * 70 + 20,
      latency: Math.random() * 150 + 10,
    }));
    setPerformanceHistory(history);
  }, [detections, systemStatus]);

  const formatUptime = (seconds: number) => {
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    return `${days}d ${hours}h ${mins}m`;
  };

  const getHealthStatus = (usage: number): { status: string; color: string } => {
    if (usage > 80) return { status: 'CRITICAL', color: '#ff1744' };
    if (usage > 60) return { status: 'WARNING', color: '#ffc107' };
    return { status: 'HEALTHY', color: '#00ff41' };
  };

  return (
    <div className="p-6 h-full overflow-auto">
      <h1 className="text-3xl font-bold text-radar-green mb-6 flex items-center gap-2">
        <Activity className="w-8 h-8" />
        SYSTEM HEALTH MONITORING
      </h1>

      {systemMetrics && (
        <>
          {/* System Status Grid */}
          <div className="grid grid-cols-4 gap-4 mb-6">
            <div className="bg-military-navy rounded border border-radar-green/30 p-4">
              <p className="text-gray-400 text-sm">UPTIME</p>
              <p className="text-xl font-bold text-radar-green">{formatUptime(systemMetrics.uptime)}</p>
            </div>
            <div className="bg-military-navy rounded border border-neon-cyan/30 p-4">
              <p className="text-gray-400 text-sm">DETECTIONS/MIN</p>
              <p className="text-xl font-bold text-neon-cyan">{systemMetrics.detectionRate}</p>
            </div>
            <div className="bg-military-navy rounded border border-warning-red/30 p-4">
              <p className="text-gray-400 text-sm">DB CONNECTIONS</p>
              <p className="text-xl font-bold text-warning-red">{systemMetrics.databaseConnections}</p>
            </div>
            <div className="bg-military-navy rounded border border-success-green/30 p-4">
              <p className="text-gray-400 text-sm">API RESPONSE</p>
              <p className="text-xl font-bold text-success-green">{systemMetrics.apiResponseTime.toFixed(0)}ms</p>
            </div>
          </div>

          {/* Resource Gauges */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            {/* CPU */}
            <div className="bg-military-navy rounded border border-radar-green/30 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-radar-green font-bold flex items-center gap-2">
                  <Cpu className="w-5 h-5" />
                  CPU USAGE
                </h3>
                <span className="text-2xl font-bold" style={{ color: getHealthStatus(systemMetrics.cpuUsage).color }}>
                  {systemMetrics.cpuUsage.toFixed(1)}%
                </span>
              </div>
              <div className="w-full bg-military-black rounded border border-radar-green/20 h-4 overflow-hidden">
                <div
                  className="h-full bg-radar-green transition-all"
                  style={{ width: `${systemMetrics.cpuUsage}%` }}
                />
              </div>
              <p className="text-xs text-gray-500 mt-2 text-right">{getHealthStatus(systemMetrics.cpuUsage).status}</p>
            </div>

            {/* Memory */}
            <div className="bg-military-navy rounded border border-neon-cyan/30 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-neon-cyan font-bold flex items-center gap-2">
                  <Zap className="w-5 h-5" />
                  MEMORY
                </h3>
                <span className="text-2xl font-bold" style={{ color: getHealthStatus(systemMetrics.memoryUsage).color }}>
                  {systemMetrics.memoryUsage.toFixed(1)}%
                </span>
              </div>
              <div className="w-full bg-military-black rounded border border-neon-cyan/20 h-4 overflow-hidden">
                <div
                  className="h-full bg-neon-cyan transition-all"
                  style={{ width: `${systemMetrics.memoryUsage}%` }}
                />
              </div>
              <p className="text-xs text-gray-500 mt-2 text-right">{getHealthStatus(systemMetrics.memoryUsage).status}</p>
            </div>

            {/* Disk */}
            <div className="bg-military-navy rounded border border-warning-red/30 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-warning-red font-bold flex items-center gap-2">
                  <Database className="w-5 h-5" />
                  DISK
                </h3>
                <span className="text-2xl font-bold" style={{ color: getHealthStatus(systemMetrics.diskUsage).color }}>
                  {systemMetrics.diskUsage.toFixed(1)}%
                </span>
              </div>
              <div className="w-full bg-military-black rounded border border-warning-red/20 h-4 overflow-hidden">
                <div
                  className="h-full bg-warning-red transition-all"
                  style={{ width: `${systemMetrics.diskUsage}%` }}
                />
              </div>
              <p className="text-xs text-gray-500 mt-2 text-right">{getHealthStatus(systemMetrics.diskUsage).status}</p>
            </div>
          </div>

          {/* Performance Timeline */}
          <div className="bg-military-navy rounded border border-radar-green/30 p-6 mb-6">
            <h2 className="text-radar-green font-bold mb-4 flex items-center gap-2">
              <Network className="w-5 h-5" />
              PERFORMANCE HISTORY
            </h2>
            {performanceHistory.length > 0 ? (
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={performanceHistory}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1a1f3a" />
                  <XAxis dataKey="index" stroke="#888" />
                  <YAxis stroke="#888" label={{ value: 'Usage (%)', angle: -90, position: 'insideLeft' }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0a0e27', border: '1px solid #00ff41' }}
                    labelStyle={{ color: '#00ff41' }}
                  />
                  <Line type="monotone" dataKey="cpu" stroke="#ff1744" dot={false} strokeWidth={2} name="CPU" />
                  <Line type="monotone" dataKey="memory" stroke="#ffc107" dot={false} strokeWidth={2} name="Memory" />
                  <Line type="monotone" dataKey="latency" stroke="#00ff41" dot={false} strokeWidth={2} name="Latency (ms)" />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-gray-500 text-center py-16">No performance data available.</p>
            )}
          </div>

          {/* Connection Status */}
          <div className="bg-military-navy rounded border border-neon-cyan/30 p-6">
            <h2 className="text-neon-cyan font-bold mb-4">SERVICE CONNECTIONS</h2>
            <div className="grid grid-cols-5 gap-3">
              {connectionStatus && Object.entries(connectionStatus).map(([service, status]) => (
                <div key={service} className="bg-military-black rounded p-3 border border-neon-cyan/20">
                  <p className="text-gray-400 text-xs capitalize mb-1">{service.replace(/_/g, ' ')}</p>
                  <div className="flex items-center gap-2">
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{
                        backgroundColor: status === 'ONLINE' ? '#00ff41' : status === 'WARNING' ? '#ffc107' : '#ff1744',
                        boxShadow: status === 'ONLINE' ? '0 0 10px #00ff41' : 'none',
                      }}
                    />
                    <span className="text-xs text-gray-300">{status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default SystemHealthPage;
