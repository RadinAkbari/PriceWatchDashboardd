import { useEffect, useRef } from 'react';

interface TradingViewChartProps {
  symbol: string;
  height?: number;
}

declare global {
  interface Window {
    TradingView: any;
  }
}

export function TradingViewChart({ symbol, height = 192 }: TradingViewChartProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetRef = useRef<any>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Clean up previous widget
    if (widgetRef.current) {
      widgetRef.current.remove();
    }

    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js';
    script.async = true;

    const config = {
      autosize: true,
      symbol: getTradingViewSymbol(symbol),
      interval: "5",
      timezone: "Etc/UTC",
      theme: "dark",
      style: "2",
      locale: "en",
      toolbar_bg: "#1e293b",
      enable_publishing: false,
      hide_top_toolbar: true,
      hide_legend: true,
      hide_side_toolbar: true,
      details: false,
      hotlist: false,
      calendar: false,
      studies: [],
      backgroundColor: "#1e293b",
      gridColor: "#334155",
      container_id: `tradingview_${symbol.toLowerCase()}_${Date.now()}`,
    };

    script.innerHTML = JSON.stringify(config);
    
    // Create container div for the widget
    const widgetContainer = document.createElement('div');
    widgetContainer.className = 'tradingview-widget-container__widget';
    widgetContainer.style.height = `${height}px`;
    widgetContainer.style.width = '100%';
    
    if (containerRef.current) {
      containerRef.current.innerHTML = '';
      containerRef.current.appendChild(widgetContainer);
      containerRef.current.appendChild(script);
      widgetRef.current = widgetContainer;
    }

    return () => {
      if (widgetRef.current && widgetRef.current.parentNode) {
        widgetRef.current.parentNode.removeChild(widgetRef.current);
      }
    };
  }, [symbol, height]);

  return (
    <div 
      ref={containerRef}
      className="tradingview-widget-container"
      style={{ height: `${height}px` }}
    >
      <div className="bg-gray-800 h-full rounded flex items-center justify-center text-gray-500">
        <span>Loading {symbol} Chart...</span>
      </div>
    </div>
  );
}

function getTradingViewSymbol(symbol: string): string {
  const symbolMap: Record<string, string> = {
    'EURUSD': 'FX:EURUSD',
    'XAUUSD': 'TVC:GOLD',
    'BTCUSD': 'BITSTAMP:BTCUSD',
    'WTI': 'NYMEX:CL1!',
    'NSXUSD': 'NASDAQ:NDX',
    'DJI': 'DJ:DJI',
    'USDJPY': 'FX:USDJPY',
    'TSLA': 'NASDAQ:TSLA',
    'AAPL': 'NASDAQ:AAPL',
  };
  
  return symbolMap[symbol] || symbol;
}
