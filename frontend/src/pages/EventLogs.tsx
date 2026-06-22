import React from 'react';
import { EventLog } from '@/components/EventLog';

export const EventLogsPage: React.FC = () => {
  return (
    <div className="p-6 h-full">
      <h1 className="text-3xl font-bold text-radar-green mb-6">EVENT LOGS</h1>
      <div className="h-[calc(100%-70px)]">
        <EventLog />
      </div>
    </div>
  );
};

export default EventLogsPage;
