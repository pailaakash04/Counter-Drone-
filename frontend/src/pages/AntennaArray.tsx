import React from 'react';
import { AntennaArrayPanel } from '@/components/AntennaArrayPanel';

export const AntennaArrayPage: React.FC = () => {
  return (
    <div className="p-6 h-full">
      <h1 className="text-3xl font-bold text-radar-green mb-6">ANTENNA ARRAY</h1>
      <div className="h-[calc(100%-70px)]">
        <AntennaArrayPanel />
      </div>
    </div>
  );
};

export default AntennaArrayPage;
