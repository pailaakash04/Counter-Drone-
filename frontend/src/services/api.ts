/**
 * API service for communicating with the FastAPI backend
 */

import axios from 'axios';
import { DetectionData, DroneData, SignalMetrics, AntennaData } from '@/types';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const apiService = {
  // Detection endpoints
  detection: {
    report: (data: any) => api.post('/detection/report', data),
    getLatest: (limit: number = 10) => api.get(`/detection/latest?limit=${limit}`),
    getDroneDetections: (droneId: string, limit: number = 100) =>
      api.get(`/detection/drone/${droneId}?limit=${limit}`),
    getActiveTracks: () => api.get('/detection/active'),
    getStats: () => api.get('/detection/stats'),
  },

  // Simulation endpoints
  simulation: {
    start: () => api.post('/simulation/start'),
    stop: () => api.post('/simulation/stop'),
    step: () => api.post('/simulation/step'),
    spawn: (drone: any) => api.post('/simulation/spawn', drone),
    update: (droneId: string, data: any) => api.put(`/simulation/drone/${droneId}`, data),
    getAll: () => api.get('/simulation/drones'),
    getStatus: () => api.get('/simulation/status'),
  },

  // Signal analysis endpoints
  signals: {
    analyze: (data: any) => api.post('/signals/analyze', data),
    getFft: (frequency: number = 2.4e9, bandwidth: number = 1e6) =>
      api.get(`/signals/fft?frequency=${frequency}&bandwidth=${bandwidth}`),
    getSpectrogram: (frequency: number = 2.4e9, duration: number = 10) =>
      api.get(`/signals/spectrogram?frequency=${frequency}&duration=${duration}`),
    getHistory: (limit: number = 100) => api.get(`/signals/history?limit=${limit}`),
  },

  // Antenna array endpoints
  antenna: {
    record: (data: any) => api.post('/antenna/record', data),
    getLatest: () => api.get('/antenna/latest'),
    getHistory: (limit: number = 100) => api.get(`/antenna/history?limit=${limit}`),
    getConfiguration: () => api.get('/antenna/configuration'),
  },

  // System endpoints
  system: {
    getStatus: () => api.get('/system/status'),
    getHealth: () => api.get('/system/health'),
    getConnections: () => api.get('/system/connections'),
    getInfo: () => api.get('/system/info'),
  },
};

export default api;
