/**
 * Sidebar Navigation Component
 */

import React from 'react';
import { useDashboardStore } from '@/context/store';
import {
  Radar,
  Compass,
  Cube,
  Target,
  Activity,
  BarChart3,
  Radio,
  Gauge,
  LogSquare,
  Settings,
  Home,
} from 'lucide-react';
import { motion } from 'framer-motion';

interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  description: string;
}

const navItems: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: <Home size={20} />, description: 'Main Overview' },
  { id: 'rf-detection', label: 'RF Detection', icon: <Radar size={20} />, description: 'Signal Detector' },
  { id: 'direction-finding', label: 'Direction Finding', icon: <Compass size={20} />, description: 'DF Analysis' },
  { id: '3d-airspace', label: '3D Airspace', icon: <Cube size={20} />, description: '3D Monitor' },
  { id: 'tracking', label: 'Tracking', icon: <Target size={20} />, description: 'Track Mgmt' },
  { id: 'signal-analysis', label: 'Signal Analysis', icon: <BarChart3 size={20} />, description: 'Spectrum' },
  { id: 'antenna-array', label: 'Antenna Array', icon: <Radio size={20} />, description: 'Array Status' },
  { id: 'telemetry', label: 'Telemetry', icon: <Activity size={20} />, description: 'Metrics' },
  { id: 'system-health', label: 'System Health', icon: <Gauge size={20} />, description: 'Health Check' },
  { id: 'logs', label: 'Event Logs', icon: <LogSquare size={20} />, description: 'Log Stream' },
];

export const Sidebar: React.FC = () => {
  const { selectedPanel, setSelectedPanel } = useDashboardStore();

  return (
    <div className="w-64 bg-military-navy border-r border-radar-green/20 flex flex-col h-full">
      {/* Navigation Items */}
      <nav className="flex-1 overflow-y-auto py-4 space-y-1">
        {navItems.map((item) => (
          <motion.button
            key={item.id}
            onClick={() => setSelectedPanel(item.id)}
            className={`w-full px-4 py-3 flex items-center gap-3 text-left transition-all duration-200 ${
              selectedPanel === item.id
                ? 'bg-radar-green/20 border-l-2 border-radar-green text-radar-green'
                : 'text-gray-400 hover:text-radar-green hover:bg-radar-green/10'
            }`}
            whileHover={{ x: 4 }}
          >
            <div className="flex-shrink-0">{item.icon}</div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium truncate">{item.label}</div>
              <div className="text-xs text-gray-500">{item.description}</div>
            </div>
          </motion.button>
        ))}
      </nav>

      {/* Settings Button */}
      <div className="border-t border-radar-green/20 p-4">
        <button className="w-full px-4 py-2 flex items-center gap-2 justify-center text-gray-400 hover:text-neon-cyan transition-colors">
          <Settings size={18} />
          <span className="text-sm">Settings</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
