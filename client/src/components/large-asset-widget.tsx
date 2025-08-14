import { Asset } from '../types/financial';
import { SimpleLineChart } from './simple-line-chart';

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
    <div className="bg-widget-bg rounded-lg p-4 h-full flex flex-col">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-white font-medium text-base">{asset.symbol}</h3>
          <p className="text-gray-400 text-xs">{asset.name}</p>
        </div>
        <div className="text-right">
          <div className="text-white text-lg font-semibold">
            {formatPrice(asset.price, asset.symbol)}
          </div>
          <div className={`text-sm font-medium ${changeColor}`}>
            {changePrefix}{asset.changePercent.toFixed(2)}% ({changePrefix}{formatChange(asset.change, asset.symbol)})
          </div>
        </div>
      </div>
      <div className="flex-1 min-h-0">
        <SimpleLineChart symbol={asset.symbol} isNegative={!isPositive} height={120} />
      </div>
    </div>
  );
}
