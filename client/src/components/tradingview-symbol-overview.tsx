import { useEffect, useRef } from 'react';

interface TradingViewSymbolOverviewProps {
  symbol: string;
  name: string;
  height?: number;
}

export function TradingViewSymbolOverview({ symbol, name, height = 60 }: TradingViewSymbolOverviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const getTradingViewSymbol = (symbol: string): string => {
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
      'ETHUSD': 'BITSTAMP:ETHUSD',
      'ADAUSD': 'BINANCE:ADAUSDT',
      'SOLUSD': 'BINANCE:SOLUSDT',
      'DOTUSD': 'BINANCE:DOTUSDT',
      'LINKUSD': 'BINANCE:LINKUSDT',
      'MATICUSD': 'BINANCE:MATICUSDT',
      'AVAXUSD': 'BINANCE:AVAXUSDT',
      'ATOMUSD': 'BINANCE:ATOMUSDT',
      'NEARUSD': 'BINANCE:NEARUSDT',
      'APTUSD': 'BINANCE:APTUSDT',
      'XAGUSD': 'TVC:SILVER',
      'SPX': 'SP:SPX',
      'FTSE': 'TVC:UKX',
      'DAX': 'TVC:DEU40',
      'NIKKEI': 'TVC:NI225',
      'GBPUSD': 'FX:GBPUSD',
      'USDCHF': 'FX:USDCHF',
      'AUDUSD': 'FX:AUDUSD',
      'NZDUSD': 'FX:NZDUSD',
      'USDCAD': 'FX:USDCAD',
    };
    
    return symbolMap[symbol] || symbol;
  };

  useEffect(() => {
    if (!containerRef.current) return;

    const containerId = `tv_symbol_${symbol.toLowerCase()}_${Date.now()}`;
    
    // Clear previous content
    containerRef.current.innerHTML = `<div id="${containerId}"></div>`;

    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-symbol-overview.js';
    script.async = true;

    const config = {
      symbols: [
        [
          getTradingViewSymbol(symbol) + "|1D"
        ]
      ],
      chartOnly: false,
      width: "100%",
      height: height.toString(),
      locale: "en",
      colorTheme: "dark",
      autosize: true,
      showVolume: false,
      showMA: false,
      hideDateRanges: false,
      hideMarketStatus: false,
      hideSymbolLogo: false,
      scalePosition: "right",
      scaleMode: "Normal",
      fontFamily: "-apple-system, BlinkMacSystemFont, Trebuchet MS, Roboto, Ubuntu, sans-serif",
      fontSize: "12",
      noTimeScale: false,
      valuesTracking: "1",
      changeMode: "price-and-percent",
      chartType: "area",
      maLineColor: "#2962FF",
      maLineWidth: 1,
      maLength: 9,
      lineWidth: 2,
      lineType: 0,
      dateRanges: [
        "1d|1",
        "1m|30",
        "3m|60",
        "12m|1D",
        "60m|1W",
        "all|1M"
      ],
      container_id: containerId
    };

    script.innerHTML = JSON.stringify(config);
    containerRef.current.appendChild(script);

    return () => {
      if (containerRef.current) {
        containerRef.current.innerHTML = '';
      }
    };
  }, [symbol]);

  return (
    <div 
      ref={containerRef}
      className="h-full bg-widget-bg rounded-md overflow-hidden"
    />
  );
}