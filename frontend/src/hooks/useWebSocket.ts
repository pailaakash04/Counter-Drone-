/**
 * Custom hook for managing WebSocket connection and data
 */

import { useEffect, useState, useCallback } from 'react';
import { wsService } from '@/services/websocket';
import { useDashboardStore } from '@/context/store';
import { DetectionData, WebSocketMessage } from '@/types';

interface UseWebSocketOptions {
  autoConnect?: boolean;
  reconnectAttempts?: number;
}

export const useWebSocket = (options: UseWebSocketOptions = {}) => {
  const {
    autoConnect = true,
    reconnectAttempts = 10,
  } = options;

  const [connected, setConnected] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const { setWsConnected, addDetection } = useDashboardStore();

  useEffect(() => {
    if (!autoConnect) return;

    const connect = async () => {
      try {
        await wsService.connect();
        setConnected(true);
        setError(null);
      } catch (e) {
        const errorMsg = e instanceof Error ? e.message : 'Failed to connect';
        setError(errorMsg);
        setConnected(false);
      }
    };

    connect();

    // Subscribe to connection changes
    const unsubscribe = wsService.onConnectionChange((connected) => {
      setConnected(connected);
      setWsConnected(connected);
      if (connected) {
        setError(null);
      }
    });

    // Subscribe to detections
    const unsubscribeDetection = wsService.on('detection', (message) => {
      if (message.data) {
        addDetection(message.data);
      }
    });

    return () => {
      unsubscribe();
      unsubscribeDetection();
    };
  }, [autoConnect]);

  const send = useCallback((message: any) => {
    if (!connected) {
      setError('WebSocket not connected');
      return false;
    }
    try {
      wsService.send(message);
      return true;
    } catch (e) {
      const errorMsg = e instanceof Error ? e.message : 'Failed to send message';
      setError(errorMsg);
      return false;
    }
  }, [connected]);

  const subscribe = useCallback((type: string, handler: (msg: WebSocketMessage) => void) => {
    return wsService.on(type, handler);
  }, []);

  return {
    connected,
    error,
    send,
    subscribe,
  };
};

export default useWebSocket;
