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

  useEffect(() => {
    if (!containerRef.current) return;

    // Create unique container ID
    const containerId = `tradingview_${symbol.toLowerCase()}_${Date.now()}`;
    
    // Clear previous content
    containerRef.current.innerHTML = `<div id="${containerId}" style="height: ${height}px;"></div>`;

    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-mini-symbol-overview.js';
    script.async = true;

    const config = {
      symbol: getTradingViewSymbol(symbol),
      width: "100%",
      height: height,
      locale: "en",
      dateRange: "12M",
      colorTheme: "dark",
      trendLineColor: "rgba(41, 98, 255, 1)",
      underLineColor: "rgba(41, 98, 255, 0.3)",
      underLineBottomColor: "rgba(41, 98, 255, 0)",
      isTransparent: true,
      autosize: true,
      largeChartUrl: "",
      chartOnly: false,
      hideDateRanges: true,
      hideMarketStatus: true,
      hideSymbolLogo: true,
      scalePosition: "right",
      scaleMode: "Normal",
      fontFamily: "-apple-system, BlinkMacSystemFont, Trebuchet MS, Roboto, Ubuntu, sans-serif",
      fontSize: "10",
      noTimeScale: false,
      valuesTracking: "1",
      changeMode: "price-and-percent",
      chartType: "area",
      container_id: containerId
    };

    script.innerHTML = JSON.stringify(config);
    containerRef.current.appendChild(script);

    return () => {
      if (containerRef.current) {
        containerRef.current.innerHTML = '';
      }
    };
  }, [symbol, height]);

  return (
    <div 
      ref={containerRef}
      className="tradingview-widget-container w-full"
      style={{ height: `${height}px` }}
    />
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
