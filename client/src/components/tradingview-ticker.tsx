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
        { proName: "BINANCE:AVAXUSDT", title: "Avalanche" },
        { proName: "BINANCE:ATOMUSDT", title: "Cosmos" },
        { proName: "BINANCE:ARBUSDT", title: "Arbitrum" },
        { proName: "BINANCE:OPUSDT", title: "Optimism" },
        { proName: "TVC:GOLD", title: "Gold" },
        { proName: "TVC:SILVER", title: "Silver" },
        { proName: "TVC:UKOIL", title: "Oil" },
        { proName: "CURRENCYCOM:US500", title: "S&P 500" },
        { proName: "PEPPERSTONE:US30", title: "Dow Jones" },
        { proName: "PEPPERSTONE:NAS100", title: "NASDAQ" },
        { proName: "CURRENCYCOM:UK100", title: "FTSE 100" },
        { proName: "CURRENCYCOM:GER40", title: "DAX" },
        { proName: "CURRENCYCOM:JPN225", title: "Nikkei" },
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