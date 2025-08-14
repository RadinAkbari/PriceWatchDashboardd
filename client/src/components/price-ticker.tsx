import { Asset } from '../types/financial';

interface PriceTickerProps {
  assets: Asset[];
}

export function PriceTicker({ assets }: PriceTickerProps) {
  // Define ticker assets in specific order: Cryptos, Metals, Indices, Forex
  const tickerOrder = [
    // Top 10 Cryptocurrencies
    'BTCUSD', 'ETHUSD', 'ADAUSD', 'SOLUSD', 'DOTUSD', 'LINKUSD', 'MATICUSD', 'AVAXUSD', 'ATOMUSD', 'NEARUSD', 'APTUSD',
    // Precious Metals
    'XAUUSD', 'XAGUSD', 'WTI',
    // Major Indices
    'SPX', 'DJI', 'NSXUSD', 'FTSE', 'DAX', 'NIKKEI',
    // Major Forex Pairs
    'EURUSD', 'GBPUSD', 'USDJPY', 'USDCHF', 'AUDUSD', 'NZDUSD', 'USDCAD'
  ];

  const tickerAssets = tickerOrder
    .map(symbol => assets.find(asset => asset.symbol === symbol))
    .filter(Boolean) as Asset[];

  const formatPrice = (price: number, symbol: string) => {
    if (symbol.includes('USD') && !['BTCUSD', 'ETHUSD'].includes(symbol)) {
      if (symbol === 'XAUUSD' || symbol === 'WTI' || symbol === 'XAGUSD') {
        return price.toFixed(2);
      }
      if (price < 1) {
        return price.toFixed(4);
      }
      return price.toFixed(2);
    }
    if (['SPX', 'DJI', 'NSXUSD', 'FTSE', 'DAX', 'NIKKEI'].includes(symbol)) {
      return price.toLocaleString('en-US', { maximumFractionDigits: 0 });
    }
    if (['BTCUSD', 'ETHUSD'].includes(symbol)) {
      return price.toLocaleString('en-US', { maximumFractionDigits: 0 });
    }
    return price.toFixed(4);
  };

  const getDisplayName = (symbol: string, name: string) => {
    const shortNames: Record<string, string> = {
      'BTCUSD': 'Bitcoin',
      'ETHUSD': 'Ethereum',
      'ADAUSD': 'Cardano',
      'SOLUSD': 'Solana',
      'DOTUSD': 'Polkadot',
      'LINKUSD': 'Chainlink',
      'MATICUSD': 'Polygon',
      'AVAXUSD': 'Avalanche',
      'ATOMUSD': 'Cosmos',
      'NEARUSD': 'NEAR',
      'APTUSD': 'Aptos',
      'XAUUSD': 'Gold',
      'XAGUSD': 'Silver',
      'WTI': 'Oil',
      'SPX': 'S&P 500',
      'DJI': 'Dow Jones',
      'NSXUSD': 'NASDAQ',
      'FTSE': 'FTSE 100',
      'DAX': 'DAX 40',
      'NIKKEI': 'Nikkei',
      'EURUSD': 'EUR/USD',
      'GBPUSD': 'GBP/USD',
      'USDJPY': 'USD/JPY',
      'USDCHF': 'USD/CHF',
      'AUDUSD': 'AUD/USD',
      'NZDUSD': 'NZD/USD',
      'USDCAD': 'USD/CAD'
    };
    return shortNames[symbol] || symbol;
  };

  // Duplicate the assets array to create seamless loop
  const duplicatedAssets = [...tickerAssets, ...tickerAssets];

  return (
    <div className="bg-widget-bg border-t border-gray-600 h-12 overflow-hidden">
      <div className="flex animate-scroll">
        {duplicatedAssets.map((asset, index) => {
          const isPositive = asset.change >= 0;
          const changeColor = isPositive ? 'text-positive' : 'text-negative';
          const changePrefix = isPositive ? '+' : '';
          
          return (
            <div 
              key={`${asset.symbol}-${index}`}
              className="flex items-center h-12 px-6 border-r border-gray-600 whitespace-nowrap"
            >
              <span className="text-white font-medium text-sm mr-2">
                {getDisplayName(asset.symbol, asset.name)}
              </span>
              <span className="text-white text-sm mr-2">
                {formatPrice(asset.price, asset.symbol)}
              </span>
              <span className={`text-xs font-medium ${changeColor}`}>
                {changePrefix}{asset.changePercent.toFixed(2)}%
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}