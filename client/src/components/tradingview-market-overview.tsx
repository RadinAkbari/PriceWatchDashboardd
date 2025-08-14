import { useEffect, useRef, memo } from 'react';

function TradingViewMarketOverview() {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!container.current) return;

    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-market-overview.js";
    script.type = "text/javascript";
    script.async = true;
    script.innerHTML = `
      {
        "colorTheme": "dark",
        "dateRange": "12M",
        "locale": "en",
        "largeChartUrl": "",
        "isTransparent": false,
        "showFloatingTooltip": false,
        "plotLineColorGrowing": "rgba(41, 98, 255, 1)",
        "plotLineColorFalling": "rgba(41, 98, 255, 1)",
        "gridLineColor": "rgba(240, 243, 250, 0)",
        "scaleFontColor": "#DBDBDB",
        "belowLineFillColorGrowing": "rgba(41, 98, 255, 0.12)",
        "belowLineFillColorFalling": "rgba(41, 98, 255, 0.12)",
        "belowLineFillColorGrowingBottom": "rgba(41, 98, 255, 0)",
        "belowLineFillColorFallingBottom": "rgba(41, 98, 255, 0)",
        "symbolActiveColor": "rgba(41, 98, 255, 0.12)",
        "tabs": [
          {
            "title": "Assets",
            "symbols": [
              {
                "s": "PEPPERSTONE:NAS100",
                "d": "US 100 Cash CFD"
              },
              {
                "s": "PEPPERSTONE:US30",
                "d": "Dow Jones Industrial"
              },
              {
                "s": "TVC:UKOIL",
                "d": "Crude Oil"
              },
              {
                "s": "TVC:GOLD",
                "d": "Gold Spot"
              },
              {
                "s": "FX:EURUSD",
                "d": "Euro/USD"
              },
              {
                "s": "FX:USDJPY",
                "d": "USD/Japanese Yen"
              },
              {
                "s": "NASDAQ:TSLA",
                "d": "Tesla Inc."
              },
              {
                "s": "BITSTAMP:BTCUSD",
                "d": "Bitcoin/USD"
              },
              {
                "s": "NASDAQ:AAPL",
                "d": "Apple Inc."
              }
            ],
            "originalTitle": "Assets"
          }
        ],
        "support_host": "https://www.tradingview.com",
        "backgroundColor": "#1e293b",
        "width": "100%",
        "height": "100%",
        "showSymbolLogo": true,
        "showChart": false
      }`;
    
    container.current.appendChild(script);

    return () => {
      if (container.current) {
        container.current.innerHTML = '';
      }
    };
  }, []);

  return (
    <div className="tradingview-widget-container h-full" ref={container}>
      <div className="tradingview-widget-container__widget h-full"></div>
    </div>
  );
}

export default memo(TradingViewMarketOverview);