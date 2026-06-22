import React, { useState, useEffect } from 'react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useDashboardStore } from '@/context/store';
import { apiService } from '@/services/api';
import { Zap, Radio, TrendingUp } from 'lucide-react';

interface FrequencyBand {
  name: string;
  min: number;
  max: number;
  color: string;
}

export const RFDetectionPage: React.FC = () => {
  const { detections, activeDetections } = useDashboardStore();
  const [frequencyData, setFrequencyData] = useState<any[]>([]);
  const [selectedBand, setSelectedBand] = useState<string>('all');
  const [detectionThreshold, setDetectionThreshold] = useState(50);

  // Military frequency bands
  const frequencyBands: FrequencyBand[] = [
    { name: '900 MHz', min: 850, max: 950, color: '#ff1744' },
    { name: '2.4 GHz', min: 2400, max: 2500, color: '#ffc107' },
    { name: '5 GHz', min: 5000, max: 6000, color: '#00ff41' },
    { name: 'X-Band', min: 8000, max: 12000, color: '#00ffff' },
  ];

  // Generate frequency spectrum from detections
  useEffect(() => {
    const spectrum: { [key: number]: number } = {};
    
    activeDetections.forEach(det => {
      const band = Math.floor(det.frequency / 100) * 100;
      spectrum[band] = (spectrum[band] || 0) + 1;
    });

    const data = Object.entries(spectrum)
      .map(([freq, count]) => ({
        frequency: parseInt(freq),
        detections: count,
        rssi: activeDetections.find(d => Math.floor(d.frequency / 100) * 100 === parseInt(freq))?.rssi || 0,
      }))
      .sort((a, b) => a.frequency - b.frequency)
      .slice(-20); // Last 20 bands

    setFrequencyData(data);
  }, [activeDetections]);

  // Filter detections by selected band
  const filteredDetections = selectedBand === 'all'
    ? detections
    : detections.filter(d => {
        const band = frequencyBands.find(b => d.frequency >= b.min && d.frequency <= b.max);
        return band?.name === selectedBand;
      });

  // Calculate statistics
  const stats = {
    totalDetections: detections.length,
    activeFrequencies: new Set(detections.map(d => Math.floor(d.frequency / 100) * 100)).size,
    avgRSSI: filteredDetections.length > 0
      ? (filteredDetections.reduce((sum, d) => sum + d.rssi, 0) / filteredDetections.length).toFixed(1)
      : 0,
    avgConfidence: filteredDetections.length > 0
      ? (filteredDetections.reduce((sum, d) => sum + d.confidence, 0) / filteredDetections.length).toFixed(1)
      : 0,
  };

  return (
    <div className="p-6 h-full overflow-auto">
      <h1 className="text-3xl font-bold text-radar-green mb-6 flex items-center gap-2">
        <Radio className="w-8 h-8" />
        RF DETECTION ANALYSIS
      </h1>

      {/* Statistics Grid */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bg-military-navy rounded border border-radar-green/30 p-4">
          <p className="text-gray-400 text-sm">TOTAL DETECTIONS</p>
          <p className="text-2xl font-bold text-radar-green">{stats.totalDetections}</p>
        </div>
        <div className="bg-military-navy rounded border border-neon-cyan/30 p-4">
          <p className="text-gray-400 text-sm">ACTIVE FREQUENCIES</p>
          <p className="text-2xl font-bold text-neon-cyan">{stats.activeFrequencies}</p>
        </div>
        <div className="bg-military-navy rounded border border-warning-red/30 p-4">
          <p className="text-gray-400 text-sm">AVG RSSI (dBm)</p>
          <p className="text-2xl font-bold text-warning-red">{stats.avgRSSI}</p>
        </div>
        <div className="bg-military-navy rounded border border-success-green/30 p-4">
          <p className="text-gray-400 text-sm">AVG CONFIDENCE</p>
          <p className="text-2xl font-bold text-success-green">{stats.avgConfidence}%</p>
        </div>
      </div>

      {/* Frequency Band Selector */}
      <div className="mb-6">
        <p className="text-radar-green text-sm mb-3 font-bold">FREQUENCY BANDS</p>
        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => setSelectedBand('all')}
            className={`px-4 py-2 rounded border transition ${
              selectedBand === 'all'
                ? 'border-radar-green bg-radar-green/10'
                : 'border-radar-green/30 hover:border-radar-green/50'
            }`}
          >
            ALL
          </button>
          {frequencyBands.map(band => (
            <button
              key={band.name}
              onClick={() => setSelectedBand(band.name)}
              className={`px-4 py-2 rounded border transition ${
                selectedBand === band.name
                  ? 'border-current bg-opacity-10'
                  : 'border-opacity-30 hover:border-opacity-50'
              }`}
              style={{
                borderColor: selectedBand === band.name ? band.color : `${band.color}4d`,
                color: band.color,
              }}
            >
              {band.name}
            </button>
          ))}
        </div>
      </div>

      {/* Detection Threshold Control */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <p className="text-radar-green text-sm font-bold">DETECTION THRESHOLD</p>
          <span className="text-neon-cyan text-sm">{detectionThreshold}%</span>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          value={detectionThreshold}
          onChange={(e) => setDetectionThreshold(Number(e.target.value))}
          className="w-full h-2 bg-military-black border border-radar-green/30 rounded cursor-pointer"
        />
      </div>

      {/* Frequency Spectrum Chart */}
      <div className="bg-military-navy rounded border border-radar-green/30 p-6 mb-6">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-5 h-5 text-radar-green" />
          <h2 className="text-radar-green font-bold">FREQUENCY SPECTRUM</h2>
        </div>
        {frequencyData.length > 0 ? (
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={frequencyData}>
              <defs>
                <linearGradient id="colorDetections" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00ff41" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#00ff41" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1a1f3a" />
              <XAxis
                dataKey="frequency"
                stroke="#888"
                label={{ value: 'Frequency (MHz)', position: 'insideBottomRight', offset: -10, fill: '#888' }}
              />
              <YAxis stroke="#888" label={{ value: 'Detections', angle: -90, position: 'insideLeft' }} />
              <Tooltip
                contentStyle={{ backgroundColor: '#0a0e27', border: '1px solid #00ff41' }}
                labelStyle={{ color: '#00ff41' }}
              />
              <Area type="monotone" dataKey="detections" stroke="#00ff41" fillOpacity={1} fill="url(#colorDetections)" />
            </AreaChart>
          </ResponsiveContainer>
        ) : (
          <p className="text-gray-500 text-center py-20">No detection data available. Start simulation to populate spectrum.</p>
        )}
      </div>

      {/* RSSI Timeline */}
      <div className="bg-military-navy rounded border border-warning-red/30 p-6">
        <h2 className="text-warning-red font-bold mb-4 flex items-center gap-2">
          <Zap className="w-5 h-5" />
          SIGNAL STRENGTH (RSSI)
        </h2>
        {filteredDetections.length > 0 ? (
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={filteredDetections.slice(-20)}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1a1f3a" />
              <XAxis
                stroke="#888"
                dataKey="timestamp"
                tickFormatter={(val) => new Date(val).toLocaleTimeString()}
              />
              <YAxis stroke="#888" label={{ value: 'RSSI (dBm)', angle: -90, position: 'insideLeft' }} />
              <Tooltip
                contentStyle={{ backgroundColor: '#0a0e27', border: '1px solid #ff1744' }}
                labelStyle={{ color: '#ff1744' }}
              />
              <Line
                type="monotone"
                dataKey="rssi"
                stroke="#ff1744"
                dot={false}
                isAnimationActive={true}
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <p className="text-gray-500 text-center py-16">No RSSI data available.</p>
        )}
      </div>
    </div>
  );
};

export default RFDetectionPage;
