import { LargeAssetWidget } from '../components/large-asset-widget';
import { SmallAssetWidget } from '../components/small-asset-widget';
import { PriceTicker } from '../components/price-ticker';
import { useWebSocket } from '../hooks/use-websocket';

const MAIN_ASSETS = ['EURUSD', 'XAUUSD', 'BTCUSD', 'WTI'];
const SIDEBAR_ASSETS = ['NSXUSD', 'DJI', 'WTI', 'XAUUSD', 'EURUSD', 'USDJPY', 'TSLA', 'BTCUSD', 'AAPL'];

export default function Dashboard() {
  const { assets, getAsset, isConnected, lastUpdated } = useWebSocket();

  const mainAssets = MAIN_ASSETS.map(symbol => getAsset(symbol)).filter(Boolean);
  const sidebarAssets = SIDEBAR_ASSETS.map(symbol => getAsset(symbol)).filter(Boolean);

  const formatLastUpdated = (date: Date) => {
    return date.toISOString().replace('T', ' ').substring(0, 19) + ' UTC';
  };

  return (
    <div className="h-screen bg-dashboard-bg flex flex-col">
      <div className="flex flex-1 min-h-0">
        {/* Main Charts Section - Left Side */}
        <div className="flex-1 p-4 min-h-0">
          <div className="grid grid-cols-2 gap-4 h-full">
            {mainAssets.map((asset) => (
              <LargeAssetWidget 
                key={asset!.symbol} 
                asset={asset!} 
              />
            ))}
          </div>
        </div>

        {/* Sidebar Asset List - Right Side */}
        <div className="w-80 lg:w-96 xl:w-80 bg-sidebar-bg flex flex-col min-h-0">
          <div className="flex-1 p-3 overflow-y-auto">
            <div className="space-y-1">
              {sidebarAssets.map((asset) => (
                <SmallAssetWidget 
                  key={asset!.symbol} 
                  asset={asset!} 
                />
              ))}
            </div>
          </div>
          
          {/* Connection Status */}
          <div className="p-4 border-t border-gray-600 text-center bg-sidebar-bg">
            <div className={`w-2 h-2 rounded-full mx-auto ${isConnected ? 'bg-positive animate-pulse' : 'bg-negative'}`}></div>
            <p className="text-xs text-gray-400 mt-1">
              {isConnected ? 'Live' : 'Disconnected'}
            </p>
          </div>
        </div>
      </div>
      
      {/* Footer Price Ticker */}
      <div className="flex-shrink-0">
        <PriceTicker assets={assets} />
      </div>
    </div>
  );
}
