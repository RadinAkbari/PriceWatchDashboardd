interface TradingViewChartProps {
  symbol: string;
}

export function TradingViewChart({ symbol }: TradingViewChartProps) {
  const tradingViewSymbol = getTradingViewSymbol(symbol);
  
  const iframeSrc = `https://s.tradingview.com/widgetembed/?frameElementId=tradingview_${symbol.toLowerCase()}&symbol=${encodeURIComponent(tradingViewSymbol)}&interval=D&hidesidetoolbar=1&hidetoptoolbar=1&symboledit=1&saveimage=0&toolbarbg=f1f3f6&studies=%5B%5D&hideideas=1&theme=dark&style=1&timezone=Etc%2FUTC&studies_overrides=%7B%7D&overrides=%7B%7D&enabled_features=%5B%5D&disabled_features=%5B%5D&locale=en&utm_source=&utm_medium=widget&utm_campaign=chart&utm_term=${encodeURIComponent(tradingViewSymbol)}`;

  return (
    <iframe
      src={iframeSrc}
      className="w-full h-full border-0"
      style={{ minHeight: '100%' }}
      frameBorder="0"
      allowTransparency={true}
      scrolling="no"
      allowFullScreen={true}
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
