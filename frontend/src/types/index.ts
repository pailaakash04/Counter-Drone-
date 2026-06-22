/**
 * Types for the Counter Drone RF Detection System
 */

export interface DetectionData {
  id?: number;
  timestamp: string;
  drone_id: string;
  detected: boolean;
  frequency: number;
  azimuth: number;
  elevation: number;
  distance?: number;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  rssi: number;
  snr: number;
  confidence: number;
  source: string;
  system_status: string;
  antenna_phases?: number[];
  antenna_signals?: number[];
}

export interface DroneData {
  drone_id: string;
  position: {
    x: number;
    y: number;
    z: number;
  };
  velocity: {
    x: number;
    y: number;
    z: number;
  };
  frequency: number;
  active: boolean;
  power?: number;
}

export interface SignalMetrics {
  rssi: number;
  snr: number;
  noise_floor: number;
  signal_quality: string;
  bandwidth?: number;
  frequency?: number;
}

export interface AntennaData {
  antenna_a: AntennaElement;
  antenna_b: AntennaElement;
  antenna_c: AntennaElement;
  antenna_d: AntennaElement;
  azimuth: number;
  elevation: number;
}

export interface AntennaElement {
  phase: number;
  signal: number;
  delay: number;
}

export interface SystemStatus {
  name: string;
  version: string;
  status: 'ONLINE' | 'OFFLINE' | 'WARNING';
  uptime_seconds: number;
  timestamp: string;
}

export interface ConnectionStatus {
  matlab: 'ONLINE' | 'OFFLINE' | 'WARNING';
  gnu_radio: 'ONLINE' | 'OFFLINE' | 'WARNING';
  sdr: 'ONLINE' | 'OFFLINE' | 'WARNING';
  raspberry_pi: 'ONLINE' | 'OFFLINE' | 'WARNING';
  database: 'ONLINE' | 'OFFLINE' | 'WARNING';
}

export interface WebSocketMessage {
  type: 'detection' | 'simulation_status' | 'drone_spawned' | 'simulation_step' | 'ping' | 'pong';
  data?: any;
  timestamp?: string;
  status?: string;
  step?: number;
}
