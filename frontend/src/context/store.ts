/**
 * Global state management using Zustand
 */

import { create } from 'zustand';
import { DetectionData, SystemStatus, ConnectionStatus } from '@/types';

interface DashboardState {
  // Detection data
  detections: DetectionData[];
  activeDetections: DetectionData[];
  selectedDrone: DetectionData | null;

  // System status
  systemStatus: SystemStatus | null;
  connectionStatus: ConnectionStatus | null;

  // Simulation
  simulationRunning: boolean;
  simulationStep: number;
  activeDrones: any[];

  // UI state
  selectedPanel: string;
  showSettings: boolean;
  theme: 'dark' | 'light';

  // WebSocket connection
  wsConnected: boolean;

  // Actions
  setDetections: (detections: DetectionData[]) => void;
  addDetection: (detection: DetectionData) => void;
  setSelectedDrone: (drone: DetectionData | null) => void;
  setSystemStatus: (status: SystemStatus) => void;
  setConnectionStatus: (status: ConnectionStatus) => void;
  setSimulationRunning: (running: boolean) => void;
  setSimulationStep: (step: number) => void;
  setActiveDrones: (drones: any[]) => void;
  setSelectedPanel: (panel: string) => void;
  setShowSettings: (show: boolean) => void;
  setWsConnected: (connected: boolean) => void;
  clearDetections: () => void;
}

export const useDashboardStore = create<DashboardState>((set) => ({
  // Initial state
  detections: [],
  activeDetections: [],
  selectedDrone: null,
  systemStatus: null,
  connectionStatus: null,
  simulationRunning: false,
  simulationStep: 0,
  activeDrones: [],
  selectedPanel: 'dashboard',
  showSettings: false,
  theme: 'dark',
  wsConnected: false,

  // Actions
  setDetections: (detections) => set({ detections }),
  addDetection: (detection) =>
    set((state) => ({
      detections: [detection, ...state.detections].slice(0, 1000), // Keep last 1000
      activeDetections: [detection, ...state.activeDetections].slice(0, 100),
    })),
  setSelectedDrone: (drone) => set({ selectedDrone: drone }),
  setSystemStatus: (status) => set({ systemStatus: status }),
  setConnectionStatus: (status) => set({ connectionStatus: status }),
  setSimulationRunning: (running) => set({ simulationRunning: running }),
  setSimulationStep: (step) => set({ simulationStep: step }),
  setActiveDrones: (drones) => set({ activeDrones: drones }),
  setSelectedPanel: (panel) => set({ selectedPanel: panel }),
  setShowSettings: (show) => set({ showSettings: show }),
  setWsConnected: (connected) => set({ wsConnected: connected }),
  clearDetections: () =>
    set({
      detections: [],
      activeDetections: [],
      selectedDrone: null,
    }),
}));
