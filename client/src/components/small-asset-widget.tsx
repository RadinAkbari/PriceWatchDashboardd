import { Asset, AssetIconConfig } from '../types/financial';

interface SmallAssetWidgetProps {
  asset: Asset;
  onClick?: () => void;
}

const ASSET_ICONS: AssetIconConfig[] = [
  { symbol: 'NSXUSD', icon: 'US', color: 'bg-blue-600' },
  { symbol: 'DJI', icon: 'DJ', color: 'bg-indigo-600' },
  { symbol: 'WTI', icon: 'OIL', color: 'bg-yellow-600' },
  { symbol: 'XAUUSD', icon: 'AU', color: 'bg-yellow-500' },
  { symbol: 'EURUSD', icon: 'EUR', color: 'bg-blue-500' },
  { symbol: 'USDJPY', icon: 'JPY', color: 'bg-red-600' },
  { symbol: 'TSLA', icon: 'T', color: 'bg-red-500' },
  { symbol: 'BTCUSD', icon: '₿', color: 'bg-orange-500' },
  { symbol: 'AAPL', icon: '🍎', color: 'bg-gray-600' },
];

export function SmallAssetWidget({ asset, onClick }: SmallAssetWidgetProps) {
  const isPositive = asset.change >= 0;
  const changeColor = isPositive ? 'text-positive' : 'text-negative';
  const changePrefix = isPositive ? '+' : '';

  const iconConfig = ASSET_ICONS.find(config => config.symbol === asset.symbol);
  const icon = iconConfig?.icon || asset.symbol.slice(0, 2);
  const iconColor = iconConfig?.color || 'bg-gray-500';

  const formatPrice = (price: number, symbol: string) => {
    if (symbol === 'BTCUSD') {
      return price.toLocaleString('en-US', { maximumFractionDigits: 0 });
    }
    if (symbol === 'XAUUSD' || symbol === 'WTI') {
      return price.toFixed(2);
    }
    if (symbol === 'NSXUSD' || symbol === 'DJI') {
      return price.toLocaleString('en-US', { maximumFractionDigits: 0 });
    }
    return price.toFixed(4);
  };

  const formatChange = (change: number, symbol: string) => {
    if (symbol === 'BTCUSD') {
      return change.toLocaleString('en-US', { maximumFractionDigits: 0 });
    }
    if (symbol === 'XAUUSD' || symbol === 'WTI') {
      return change.toFixed(2);
    }
    if (symbol === 'NSXUSD' || symbol === 'DJI') {
      return change.toLocaleString('en-US', { maximumFractionDigits: 0 });
    }
    return change.toFixed(4);
  };

  const getShortName = (name: string, symbol: string) => {
    const shortNames: Record<string, string> = {
      'NSXUSD': 'US 100 Cash CFD',
      'DJI': 'Dow Jones Industrial',
      'WTI': 'Crude Oil',
      'XAUUSD': 'Gold Spot',
      'EURUSD': 'Euro/USD',
      'USDJPY': 'USD/Japanese Yen',
      'TSLA': 'Tesla Inc.',
      'BTCUSD': 'Bitcoin/USD',
      'AAPL': 'Apple Inc.',
    };
    return shortNames[symbol] || name;
  };

  return (
    <div 
      className="flex items-center justify-between p-3 bg-light-blue rounded-lg hover:bg-gray-700 transition-colors cursor-pointer"
      onClick={onClick}
    >
      <div className="flex items-center space-x-3">
        <div className={`w-8 h-8 ${iconColor} rounded-full flex items-center justify-center text-xs font-bold text-white`}>
          {icon}
        </div>
        <div>
          <div className="text-sm font-semibold text-white">{asset.symbol}</div>
          <div className="text-xs text-gray-400">{getShortName(asset.name, asset.symbol)}</div>
        </div>
      </div>
      <div className="text-right">
        <div className="text-sm font-semibold text-white">
          {formatPrice(asset.price, asset.symbol)}
        </div>
        <div className={`text-xs ${changeColor}`}>
          {changePrefix}{formatChange(asset.change, asset.symbol)} ({changePrefix}{asset.changePercent.toFixed(2)}%)
        </div>
      </div>
    </div>
  );
}
