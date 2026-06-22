import React from 'react';
import { DirectionFindingPanel } from '@/components/DirectionFindingPanel';

export const DirectionFindingPage: React.FC = () => {
  return (
    <div className="p-6 h-full">
      <h1 className="text-3xl font-bold text-radar-green mb-6">DIRECTION FINDING</h1>
      <div className="h-[calc(100%-60px)]">
        <DirectionFindingPanel />
      </div>
    </div>
  );
};

export default DirectionFindingPage;
