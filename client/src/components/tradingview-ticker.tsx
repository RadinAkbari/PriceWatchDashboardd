import { useEffect, useRef } from 'react';

export function TradingViewTicker() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Clear previous content
    containerRef.current.innerHTML = '';

    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-ticker-tape.js';
    script.async = true;

    const config = {
      symbols: [
        { proName: "BITSTAMP:BTCUSD", title: "Bitcoin" },
        { proName: "BITSTAMP:ETHUSD", title: "Ethereum" },
        { proName: "BINANCE:ADAUSDT", title: "Cardano" },
        { proName: "BINANCE:SOLUSDT", title: "Solana" },
        { proName: "BINANCE:DOTUSDT", title: "Polkadot" },
        { proName: "BINANCE:LINKUSDT", title: "Chainlink" },
        { proName: "BINANCE:MATICUSDT", title: "Polygon" },
        { proName: "BINANCE:AVAXUSDT", title: "Avalanche" },
        { proName: "BINANCE:ATOMUSDT", title: "Cosmos" },
        { proName: "BINANCE:NEARUSDT", title: "NEAR" },
        { proName: "TVC:GOLD", title: "Gold" },
        { proName: "TVC:SILVER", title: "Silver" },
        { proName: "NYMEX:CL1!", title: "Oil" },
        { proName: "SP:SPX", title: "S&P 500" },
        { proName: "DJ:DJI", title: "Dow Jones" },
        { proName: "NASDAQ:NDX", title: "NASDAQ" },
        { proName: "TVC:UKX", title: "FTSE 100" },
        { proName: "TVC:DEU40", title: "DAX" },
        { proName: "TVC:NI225", title: "Nikkei" },
        { proName: "FX:EURUSD", title: "EUR/USD" },
        { proName: "FX:GBPUSD", title: "GBP/USD" },
        { proName: "FX:USDJPY", title: "USD/JPY" },
        { proName: "FX:USDCHF", title: "USD/CHF" },
        { proName: "FX:AUDUSD", title: "AUD/USD" },
        { proName: "FX:NZDUSD", title: "NZD/USD" },
        { proName: "FX:USDCAD", title: "USD/CAD" }
      ],
      showSymbolLogo: true,
      colorTheme: "dark",
      isTransparent: true,
      displayMode: "adaptive",
      locale: "en"
    };

    script.innerHTML = JSON.stringify(config);
    containerRef.current.appendChild(script);

    return () => {
      if (containerRef.current) {
        containerRef.current.innerHTML = '';
      }
    };
  }, []);

  return (
    <div className="bg-widget-bg border-t border-gray-600 h-12">
      <div 
        ref={containerRef}
        className="tradingview-widget-container h-full"
      />
    </div>
  );
}