/**
 * Main App Component
 */

import React, { useEffect } from 'react';
import { Header } from '@/components/Header';
import { Sidebar } from '@/components/Sidebar';
import { Dashboard } from '@/pages/Dashboard';
import { RFDetectionPage } from '@/pages/RFDetection';
import { DirectionFindingPage } from '@/pages/DirectionFinding';
import { AirspaceVisualization } from '@/pages/AirspaceVisualization';
import { TrackingPage } from '@/pages/Tracking';
import { SignalAnalysisPage } from '@/pages/SignalAnalysis';
import { AntennaArrayPage } from '@/pages/AntennaArray';
import { TelemetryPage } from '@/pages/Telemetry';
import { SystemHealthPage } from '@/pages/SystemHealth';
import { EventLogsPage } from '@/pages/EventLogs';
import { useDashboardStore } from '@/context/store';
import { wsService } from '@/services/websocket';
import { apiService } from '@/services/api';

const App: React.FC = () => {
  const {
    selectedPanel,
    setConnectionStatus,
    setSystemStatus,
    setWsConnected,
    addDetection,
    setSimulationStep,
  } = useDashboardStore();

  useEffect(() => {
    // Connect to WebSocket
    wsService.connect().catch((e) => {
      console.error('Failed to connect to WebSocket:', e);
    });

    // WebSocket message handlers
    const unsubscribeDetection = wsService.on('detection', (message) => {
      if (message.data) {
        addDetection(message.data);
      }
    });

    const unsubscribeSimStep = wsService.on('simulation_step', (message) => {
      if (message.step) {
        setSimulationStep(message.step);
      }
    });

    const unsubscribeConnection = wsService.onConnectionChange((connected) => {
      setWsConnected(connected);
    });

    // Fetch system status
    const fetchStatus = async () => {
      try {
        const [systemRes, connRes] = await Promise.all([
          apiService.system.getStatus(),
          apiService.system.getConnections(),
        ]);
        setSystemStatus(systemRes.data);
        setConnectionStatus(connRes.data);
      } catch (e) {
        console.error('Failed to fetch system status:', e);
      }
    };

    fetchStatus();
    const statusInterval = setInterval(fetchStatus, 5000);

    return () => {
      unsubscribeDetection();
      unsubscribeSimStep();
      unsubscribeConnection();
      clearInterval(statusInterval);
      wsService.disconnect();
    };
  }, []);

  const renderPage = () => {
    switch (selectedPanel) {
      case 'dashboard':
        return <Dashboard />;
      case 'rf-detection':
        return <RFDetectionPage />;
      case 'direction-finding':
        return <DirectionFindingPage />;
      case '3d-airspace':
        return <AirspaceVisualization />;
      case 'tracking':
        return <TrackingPage />;
      case 'signal-analysis':
        return <SignalAnalysisPage />;
      case 'antenna-array':
        return <AntennaArrayPage />;
      case 'telemetry':
        return <TelemetryPage />;
      case 'system-health':
        return <SystemHealthPage />;
      case 'logs':
        return <EventLogsPage />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="h-screen w-screen bg-military-black flex flex-col overflow-hidden">
      {/* Header */}
      <Header />

      {/* Main content area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <Sidebar />

        {/* Main panel */}
        <div className="flex-1 overflow-auto">
          {renderPage()}
        </div>
      </div>
    </div>
  );
};

export default App;
