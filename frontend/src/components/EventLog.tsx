/**
 * Event Log Component - Real-time event stream
 */

import React, { useState, useEffect } from 'react';
import { useDashboardStore } from '@/context/store';
import { formatTimestamp } from '@/utils';
import { AlertCircle, Target, Radio, TrendingUp } from 'lucide-react';

interface EventLogEntry {
  id: string;
  timestamp: string;
  type: 'detection' | 'track' | 'signal' | 'system';
  message: string;
  severity: 'info' | 'warning' | 'alert';
  droneId?: string;
}

export const EventLog: React.FC = () => {
  const { detections } = useDashboardStore();
  const [events, setEvents] = useState<EventLogEntry[]>([]);

  useEffect(() => {
    if (detections.length > 0) {
      const latestDetection = detections[0];
      const newEvent: EventLogEntry = {
        id: `${Date.now()}`,
        timestamp: latestDetection.timestamp,
        type: 'detection',
        message: `Drone ${latestDetection.drone_id} detected at Az: ${latestDetection.azimuth.toFixed(1)}°, El: ${latestDetection.elevation.toFixed(1)}°`,
        severity: latestDetection.confidence > 0.8 ? 'alert' : 'warning',
        droneId: latestDetection.drone_id,
      };
      setEvents([newEvent, ...events].slice(0, 50));
    }
  }, [detections]);

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'detection':
        return <AlertCircle size={16} className="text-warning-red" />;
      case 'track':
        return <Target size={16} className="text-neon-cyan" />;
      case 'signal':
        return <Radio size={16} className="text-radar-green" />;
      case 'system':
        return <TrendingUp size={16} className="text-gray-400" />;
      default:
        return <AlertCircle size={16} />;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'alert':
        return '#ff1744';
      case 'warning':
        return '#ffc107';
      case 'info':
      default:
        return '#00ff41';
    }
  };

  return (
    <div className="h-full bg-military-navy rounded border border-radar-green/20 p-4 flex flex-col">
      <h2 className="text-lg font-bold text-radar-green mb-4 flex items-center gap-2">
        <LogSquareIcon size={20} />
        EVENT LOG
      </h2>

      {/* Log entries */}
      <div className="flex-1 overflow-y-auto space-y-2">
        {events.length === 0 ? (
          <div className="text-gray-500 text-sm text-center py-8">
            Waiting for events...
          </div>
        ) : (
          events.map((event) => (
            <div
              key={event.id}
              className="text-xs p-2 bg-black/50 rounded border-l-2"
              style={{ borderColor: getSeverityColor(event.severity) }}
            >
              <div className="flex items-start gap-2">
                {getEventIcon(event.type)}
                <div className="flex-1">
                  <div className="text-gray-400">{formatTimestamp(event.timestamp)}</div>
                  <div className="text-gray-300">{event.message}</div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

function LogSquareIcon(props: any) {
  return <LogSquare {...props} />;
}

export default EventLog;
