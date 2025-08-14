import { Asset } from '../types/financial';
import { TradingViewChart } from './tradingview-chart';

interface LargeAssetWidgetProps {
  asset: Asset;
}

export function LargeAssetWidget({ asset }: LargeAssetWidgetProps) {
  const isPositive = asset.change >= 0;
  const changeColor = isPositive ? 'text-positive' : 'text-negative';
  const changePrefix = isPositive ? '+' : '';

  const formatPrice = (price: number, symbol: string) => {
    if (symbol === 'BTCUSD') {
      return price.toLocaleString('en-US', { maximumFractionDigits: 0 });
    }
    if (symbol === 'XAUUSD' || symbol === 'WTI') {
      return price.toFixed(2);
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
    return change.toFixed(4);
  };

  return (
    <div className="bg-medium-blue rounded-xl p-4 border border-gray-700 hover:border-gray-600 transition-colors">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h3 className="text-lg font-semibold text-white">{asset.symbol}</h3>
          <p className="text-sm text-gray-400">{asset.name}</p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-white">
            {formatPrice(asset.price, asset.symbol)}
          </div>
          <div className={`text-sm ${changeColor}`}>
            {changePrefix}{formatChange(asset.change, asset.symbol)} ({changePrefix}{asset.changePercent.toFixed(2)}%)
          </div>
        </div>
      </div>
      <div className="h-48">
        <TradingViewChart symbol={asset.symbol} height={192} />
      </div>
    </div>
  );
}
