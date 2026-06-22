import React, { useState, useEffect } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ComposedChart, Area, AreaChart } from 'recharts';
import { useDashboardStore } from '@/context/store';
import { apiService } from '@/services/api';
import { Activity, Waves } from 'lucide-react';

export const SignalAnalysisPage: React.FC = () => {
  const { detections, activeDetections } = useDashboardStore();
  const [fftData, setFftData] = useState<any[]>([]);
  const [spectrogramData, setSpectrogramData] = useState<any[]>([]);
  const [signalQuality, setSignalQuality] = useState<any>(null);
  const [selectedDetection, setSelectedDetection] = useState<any>(null);

  // Load FFT data from latest detection
  useEffect(() => {
    if (activeDetections.length > 0) {
      const latest = activeDetections[0];
      setSelectedDetection(latest);

      // Simulate FFT data (1024 bins)
      const fft = Array.from({ length: 100 }, (_, i) => ({
        bin: i * 10,
        magnitude: Math.abs(Math.sin(i * 0.1) * 100 + Math.random() * 50),
        phase: (Math.cos(i * 0.15) * 180) % 360,
      }));
      setFftData(fft);

      // Calculate signal quality metrics
      const snr = latest.snr || 0;
      const rssi = latest.rssi || 0;
      setSignalQuality({
        rssi: rssi.toFixed(1),
        snr: snr.toFixed(1),
        noiseFloor: (rssi - snr).toFixed(1),
        quality:
          snr > 30 ? 'EXCELLENT' :
          snr > 20 ? 'GOOD' :
          snr > 10 ? 'FAIR' : 'POOR',
        bandwidth: (Math.random() * 10 + 5).toFixed(1),
        frequency: (latest.frequency / 1000).toFixed(2),
      });

      // Simulate spectrogram data (time-frequency)
      const spectrogram = Array.from({ length: 30 }, (_, t) => ({
        time: t,
        freq1: Math.abs(Math.sin(t * 0.2) * 80 + Math.random() * 30),
        freq2: Math.abs(Math.sin(t * 0.15 + 2) * 70 + Math.random() * 25),
        freq3: Math.abs(Math.sin(t * 0.25 + 4) * 60 + Math.random() * 20),
      }));
      setSpectrogramData(spectrogram);
    }
  }, [activeDetections]);

  const getQualityColor = (quality: string) => {
    switch (quality) {
      case 'EXCELLENT': return '#00ff41';
      case 'GOOD': return '#ffc107';
      case 'FAIR': return '#ff9800';
      case 'POOR': return '#ff1744';
      default: return '#888';
    }
  };

  return (
    <div className="p-6 h-full overflow-auto">
      <h1 className="text-3xl font-bold text-radar-green mb-6 flex items-center gap-2">
        <Waves className="w-8 h-8" />
        SIGNAL ANALYSIS
      </h1>

      {signalQuality && (
        <>
          {/* Signal Quality Metrics */}
          <div className="grid grid-cols-6 gap-3 mb-6">
            <div className="bg-military-navy rounded border border-radar-green/30 p-3">
              <p className="text-gray-400 text-xs">RSSI</p>
              <p className="text-lg font-bold text-radar-green">{signalQuality.rssi} dBm</p>
            </div>
            <div className="bg-military-navy rounded border border-neon-cyan/30 p-3">
              <p className="text-gray-400 text-xs">SNR</p>
              <p className="text-lg font-bold text-neon-cyan">{signalQuality.snr} dB</p>
            </div>
            <div className="bg-military-navy rounded border border-warning-red/30 p-3">
              <p className="text-gray-400 text-xs">NOISE FLOOR</p>
              <p className="text-lg font-bold text-warning-red">{signalQuality.noiseFloor} dBm</p>
            </div>
            <div className="bg-military-navy rounded border border-success-green/30 p-3">
              <p className="text-gray-400 text-xs">QUALITY</p>
              <p className="text-lg font-bold" style={{ color: getQualityColor(signalQuality.quality) }}>
                {signalQuality.quality}
              </p>
            </div>
            <div className="bg-military-navy rounded border border-purple-500/30 p-3">
              <p className="text-gray-400 text-xs">BANDWIDTH</p>
              <p className="text-lg font-bold text-purple-400">{signalQuality.bandwidth} MHz</p>
            </div>
            <div className="bg-military-navy rounded border border-indigo-500/30 p-3">
              <p className="text-gray-400 text-xs">FREQUENCY</p>
              <p className="text-lg font-bold text-indigo-400">{signalQuality.frequency} GHz</p>
            </div>
          </div>

          {/* FFT Spectrum */}
          <div className="bg-military-navy rounded border border-radar-green/30 p-6 mb-6">
            <div className="flex items-center gap-2 mb-4">
              <Activity className="w-5 h-5 text-radar-green" />
              <h2 className="text-radar-green font-bold">FAST FOURIER TRANSFORM (FFT)</h2>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={fftData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1a1f3a" />
                <XAxis
                  dataKey="bin"
                  stroke="#888"
                  label={{ value: 'Frequency Bin', position: 'insideBottomRight', offset: -10, fill: '#888' }}
                />
                <YAxis stroke="#888" label={{ value: 'Magnitude', angle: -90, position: 'insideLeft' }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0a0e27', border: '1px solid #00ff41' }}
                  labelStyle={{ color: '#00ff41' }}
                />
                <Bar dataKey="magnitude" fill="#00ff41" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Spectrogram (Time-Frequency) */}
          <div className="bg-military-navy rounded border border-neon-cyan/30 p-6 mb-6">
            <div className="flex items-center gap-2 mb-4">
              <Waves className="w-5 h-5 text-neon-cyan" />
              <h2 className="text-neon-cyan font-bold">SPECTROGRAM (TIME-FREQUENCY)</h2>
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={spectrogramData}>
                <defs>
                  <linearGradient id="colorFreq1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ff1744" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#ff1744" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorFreq2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ffc107" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#ffc107" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorFreq3" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00ff41" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#00ff41" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1a1f3a" />
                <XAxis dataKey="time" stroke="#888" label={{ value: 'Time (s)', position: 'insideBottomRight', offset: -10, fill: '#888' }} />
                <YAxis stroke="#888" label={{ value: 'Power (dBm)', angle: -90, position: 'insideLeft' }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0a0e27', border: '1px solid #00ffff' }}
                  labelStyle={{ color: '#00ffff' }}
                />
                <Area type="monotone" dataKey="freq1" stackId="1" stroke="#ff1744" fill="url(#colorFreq1)" />
                <Area type="monotone" dataKey="freq2" stackId="1" stroke="#ffc107" fill="url(#colorFreq2)" />
                <Area type="monotone" dataKey="freq3" stackId="1" stroke="#00ff41" fill="url(#colorFreq3)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Signal History */}
          <div className="bg-military-navy rounded border border-warning-red/30 p-6">
            <h2 className="text-warning-red font-bold mb-4">SIGNAL CONFIDENCE TREND</h2>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={detections.slice(-30)}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1a1f3a" />
                <XAxis
                  dataKey="timestamp"
                  stroke="#888"
                  tickFormatter={(val) => new Date(val).toLocaleTimeString()}
                />
                <YAxis stroke="#888" label={{ value: 'Confidence (%)', angle: -90, position: 'insideLeft' }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0a0e27', border: '1px solid #ff1744' }}
                  labelStyle={{ color: '#ff1744' }}
                />
                <Line
                  type="monotone"
                  dataKey="confidence"
                  stroke="#ff1744"
                  dot={false}
                  strokeWidth={2}
                  isAnimationActive={true}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </>
      )}

      {!signalQuality && (
        <div className="bg-military-navy rounded border border-radar-green/30 p-12 text-center">
          <p className="text-gray-300">No signal data available. Start simulation to populate analysis.</p>
        </div>
      )}
    </div>
  );
};

export default SignalAnalysisPage;
