import { useEffect, useRef } from 'react';

interface SimpleLineChartProps {
  symbol: string;
  isNegative: boolean;
  height?: number;
}

export function SimpleLineChart({ symbol, isNegative, height = 120 }: SimpleLineChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    canvas.width = canvas.offsetWidth * 2;
    canvas.height = height * 2;
    ctx.scale(2, 2);

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Generate sample price data with a downward trend for negative assets
    const dataPoints = 50;
    const data: number[] = [];
    const basePrice = 100;
    
    for (let i = 0; i < dataPoints; i++) {
      const noise = (Math.random() - 0.5) * 10;
      const trend = isNegative ? -i * 0.5 : i * 0.3;
      data.push(basePrice + trend + noise);
    }

    // Find min and max for scaling
    const minPrice = Math.min(...data);
    const maxPrice = Math.max(...data);
    const priceRange = maxPrice - minPrice || 1;

    // Draw the line
    ctx.strokeStyle = isNegative ? '#ef4444' : '#22c55e';
    ctx.lineWidth = 2;
    ctx.beginPath();

    data.forEach((price, index) => {
      const x = (index / (dataPoints - 1)) * canvas.offsetWidth;
      const y = height - ((price - minPrice) / priceRange) * height;
      
      if (index === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    });

    ctx.stroke();

    // Add a subtle gradient fill under the line
    ctx.globalAlpha = 0.1;
    ctx.fillStyle = isNegative ? '#ef4444' : '#22c55e';
    
    // Create gradient fill
    data.forEach((price, index) => {
      const x = (index / (dataPoints - 1)) * canvas.offsetWidth;
      const y = height - ((price - minPrice) / priceRange) * height;
      
      if (index === 0) {
        ctx.beginPath();
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    });
    
    ctx.lineTo(canvas.offsetWidth, height);
    ctx.lineTo(0, height);
    ctx.closePath();
    ctx.fill();

  }, [symbol, isNegative, height]);

  return (
    <div className="w-full h-full flex items-end">
      <canvas
        ref={canvasRef}
        className="w-full"
        style={{ height: `${height}px` }}
      />
    </div>
  );
}