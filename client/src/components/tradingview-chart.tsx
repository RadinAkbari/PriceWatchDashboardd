import { useEffect, useRef, memo } from 'react';

interface TradingViewChartProps {
  symbol: string;
}

export const TradingViewChart = memo(function TradingViewChart({ symbol }: TradingViewChartProps) {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!container.current) return;

    const tradingViewSymbol = getTradingViewSymbol(symbol);
    
    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js";
    script.type = "text/javascript";
    script.async = true;
    script.innerHTML = `
      {
        "allow_symbol_change": false,
        "calendar": false,
        "details": false,
        "hide_side_toolbar": true,
        "hide_top_toolbar": true,
        "hide_legend": false,
        "hide_volume": true,
        "hotlist": false,
        "interval": "D",
        "locale": "en",
        "save_image": false,
        "style": "3",
        "symbol": "${tradingViewSymbol}",
        "theme": "dark",
        "timezone": "Etc/UTC",
        "backgroundColor": "transparent",
        "gridColor": "rgba(242, 242, 242, 0)",
        "watchlist": [],
        "withdateranges": false,
        "compareSymbols": [],
        "studies": [],
        "autosize": true
      }`;
    
    container.current.appendChild(script);

    return () => {
      if (container.current) {
        container.current.innerHTML = '';
      }
    };
  }, [symbol]);

  return (
    <div 
      className="tradingview-widget-container h-full w-full" 
      ref={container}
    >
      <div className="tradingview-widget-container__widget h-full w-full"></div>
    </div>
  );
});

function getTradingViewSymbol(symbol: string): string {
  const symbolMap: Record<string, string> = {
    'EURUSD': 'FX:EURUSD',
    'XAUUSD': 'TVC:GOLD',
    'BTCUSD': 'BITSTAMP:BTCUSD',
    'WTI': 'TVC:UKOIL',
    'NSXUSD': 'PEPPERSTONE:NAS100',
    'DJI': 'PEPPERSTONE:US30',
    'USDJPY': 'FX:USDJPY',
    'TSLA': 'NASDAQ:TSLA',
    'AAPL': 'NASDAQ:AAPL',
  };
  
  return symbolMap[symbol] || symbol;
}
