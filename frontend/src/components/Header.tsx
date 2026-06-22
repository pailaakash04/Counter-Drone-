/**
 * Header Component - Top system status bar
 */

import React from 'react';
import { useDashboardStore } from '@/context/store';
import { apiService } from '@/services/api';
import { useEffect, useState } from 'react';
import { Activity, Wifi, AlertCircle, Clock } from 'lucide-react';
import { formatTimestamp } from '@/utils';

export const Header: React.FC = () => {
  const { connectionStatus, wsConnected } = useDashboardStore();
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const getConnectionColor = (status: string | undefined) => {
    if (!status) return '#666';
    switch (status) {
      case 'ONLINE':
        return '#00ff41';
      case 'WARNING':
        return '#ffc107';
      case 'OFFLINE':
        return '#ff1744';
      default:
        return '#666';
    }
  };

  return (
    <div className="h-16 bg-military-navy border-b border-radar-green/30 flex items-center px-6 gap-8">
      {/* System Name */}
      <div className="flex-1">
        <h1 className="text-xl font-bold text-radar-green animate-glow-pulse">
          ▌ COUNTER DRONE RF DETECTION SYSTEM ▌
        </h1>
      </div>

      {/* Clock */}
      <div className="flex items-center gap-2 text-neon-cyan">
        <Clock size={18} />
        <span className="font-mono">{currentTime.toLocaleTimeString()}</span>
      </div>

      {/* Connection Status */}
      <div className="flex items-center gap-4">
        {/* MATLAB */}
        <div className="flex items-center gap-1">
          <span className="text-xs text-gray-400">MATLAB</span>
          <Activity
            size={14}
            style={{ color: getConnectionColor(connectionStatus?.matlab) }}
          />
        </div>

        {/* GNU Radio */}
        <div className="flex items-center gap-1">
          <span className="text-xs text-gray-400">GNU RADIO</span>
          <Activity
            size={14}
            style={{ color: getConnectionColor(connectionStatus?.gnu_radio) }}
          />
        </div>

        {/* SDR */}
        <div className="flex items-center gap-1">
          <span className="text-xs text-gray-400">SDR</span>
          <Activity
            size={14}
            style={{ color: getConnectionColor(connectionStatus?.sdr) }}
          />
        </div>

        {/* RPI */}
        <div className="flex items-center gap-1">
          <span className="text-xs text-gray-400">RPI</span>
          <Activity
            size={14}
            style={{ color: getConnectionColor(connectionStatus?.raspberry_pi) }}
          />
        </div>

        {/* WebSocket */}
        <div className="flex items-center gap-1">
          <span className="text-xs text-gray-400">WS</span>
          <Wifi size={14} color={wsConnected ? '#00ff41' : '#ff1744'} />
        </div>
      </div>

      {/* System Status Indicator */}
      <div className="flex items-center gap-2">
        <div className="w-3 h-3 rounded-full bg-radar-green animate-pulse" />
        <span className="text-xs text-radar-green">ONLINE</span>
      </div>
    </div>
  );
};

export default Header;
