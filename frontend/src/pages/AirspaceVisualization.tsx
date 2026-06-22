import React, { useEffect, useRef } from 'react';
import { useDashboardStore } from '@/context/store';
import { Cube } from 'lucide-react';

export const AirspaceVisualization: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { detections, activeDrones } = useDashboardStore();

  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    // Clear canvas
    ctx.fillStyle = '#0a0e27';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const scale = 2;

    // Draw 3D grid floor
    ctx.strokeStyle = 'rgba(0, 255, 65, 0.1)';
    ctx.lineWidth = 1;
    for (let i = -500; i <= 500; i += 100) {
      ctx.beginPath();
      ctx.moveTo(centerX + i * scale, centerY - 500 * scale);
      ctx.lineTo(centerX + i * scale, centerY + 500 * scale);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(centerX - 500 * scale, centerY + i * scale);
      ctx.lineTo(centerX + 500 * scale, centerY + i * scale);
      ctx.stroke();
    }

    // Draw axes
    ctx.strokeStyle = '#00ff41';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.lineTo(centerX + 150, centerY); // X axis
    ctx.stroke();

    ctx.strokeStyle = '#00ffff';
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.lineTo(centerX, centerY - 150); // Z axis (up)
    ctx.stroke();

    ctx.strokeStyle = '#ff1744';
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.lineTo(centerX - 100, centerY + 80); // Y axis (perspective)
    ctx.stroke();

    // Draw antenna array at origin (ground station)
    const drawAntenna = (x: number, y: number, size: number) => {
      ctx.fillStyle = 'rgba(0, 255, 255, 0.8)';
      ctx.fillRect(x - size / 2, y - size / 2, size, size);
      ctx.strokeStyle = '#00ffff';
      ctx.lineWidth = 2;
      ctx.strokeRect(x - size / 2, y - size / 2, size, size);
    };

    drawAntenna(centerX, centerY, 20);

    // Draw detection points with connecting lines
    if (detections.length > 0) {
      detections.slice(-20).forEach((det, i) => {
        const opacity = (1 - i / 20) * 0.6;
        const x = centerX + det.x * scale;
        const y = centerY - det.z * scale + det.y * scale * 0.3; // 3D perspective

        // Draw connecting line from antenna
        ctx.strokeStyle = `rgba(0, 255, 65, ${opacity * 0.5})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(x, y);
        ctx.stroke();

        // Draw detection point
        const confidence = det.confidence / 100;
        const size = 4 + confidence * 4;
        ctx.fillStyle = `rgba(0, 255, 65, ${opacity})`;
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();

        // Draw glow
        ctx.strokeStyle = `rgba(0, 255, 65, ${opacity * 0.3})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(x, y, size + 3, 0, Math.PI * 2);
        ctx.stroke();
      });
    }

    // Draw drone models (simplified)
    if (activeDrones.length > 0) {
      activeDrones.forEach((drone, i) => {
        // This would be populated by your drone data
        const x = centerX + Math.random() * 200 - 100;
        const y = centerY + Math.random() * 200 - 100;
        
        ctx.fillStyle = 'rgba(255, 23, 68, 0.7)';
        ctx.beginPath();
        ctx.arc(x, y, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ff1744';
        ctx.lineWidth = 2;
        ctx.stroke();
      });
    }

    // Draw RF signal emanation (animated circles)
    const time = Date.now() / 1000;
    const radius = (Math.sin(time) + 1) * 30 + 50;
    ctx.strokeStyle = `rgba(0, 255, 255, ${0.3 - radius / 200})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
    ctx.stroke();

    // Legend
    ctx.fillStyle = '#00ff41';
    ctx.font = 'bold 12px JetBrains Mono';
    ctx.fillText('Antenna Array (Ground Station)', 20, 20);
    ctx.fillStyle = '#00ff41';
    ctx.fillRect(10, 8, 8, 8);
    
    ctx.fillStyle = '#00ff41';
    ctx.fillText('Detection Points', 20, 45);
    ctx.beginPath();
    ctx.arc(14, 37, 3, 0, Math.PI * 2);
    ctx.fill();
  }, [detections, activeDrones]);

  return (
    <div className="p-6 h-full flex flex-col">
      <h1 className="text-3xl font-bold text-radar-green mb-6 flex items-center gap-2">
        <Cube className="w-8 h-8" />
        3D AIRSPACE MONITOR
      </h1>
      <div className="flex-1 bg-military-navy rounded border border-radar-green/30 overflow-hidden relative">
        <canvas
          ref={canvasRef}
          className="w-full h-full"
          style={{ display: 'block', background: '#0a0e27' }}
        />
        <div className="absolute top-4 left-4 bg-military-black/80 p-3 rounded border border-radar-green/30 text-xs">
          <p className="text-radar-green mb-2">3D AIRSPACE VISUALIZATION</p>
          <p className="text-gray-400 text-xs">Green: Detections | Red: Drones</p>
          <p className="text-gray-400 text-xs">Cyan: RF Propagation</p>
        </div>
      </div>
    </div>
  );
};

export default AirspaceVisualization;
