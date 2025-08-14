import { LargeAssetWidget } from '../components/large-asset-widget';
import { SmallAssetWidget } from '../components/small-asset-widget';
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
    <div className="min-h-screen p-4 bg-gradient-to-br from-dark-blue to-medium-blue">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="mb-6">
          <h1 className="text-2xl font-bold text-white mb-2">Live Asset Price Dashboard</h1>
          <div className="text-sm text-gray-400 flex items-center gap-2">
            Real-time market data powered by TradingView
            <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-400 animate-pulse' : 'bg-red-400'}`}></div>
            <span className="text-xs">
              {isConnected ? 'Connected' : 'Disconnected'}
            </span>
          </div>
        </header>

        <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
          {/* Main Charts Section */}
          <div className="xl:col-span-3">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {mainAssets.map((asset) => (
                <LargeAssetWidget 
                  key={asset!.symbol} 
                  asset={asset!} 
                />
              ))}
            </div>
          </div>

          {/* Sidebar Asset List */}
          <div className="xl:col-span-1">
            <div className="bg-medium-blue rounded-xl p-4 border border-gray-700">
              <h2 className="text-lg font-semibold text-white mb-4">Market Overview</h2>
              <div className="space-y-3">
                {sidebarAssets.map((asset) => (
                  <SmallAssetWidget 
                    key={asset!.symbol} 
                    asset={asset!} 
                  />
                ))}
              </div>
              
              {/* Last Updated Indicator */}
              <div className="mt-4 pt-4 border-t border-gray-600 text-center">
                <p className="text-xs text-gray-500">
                  Last updated: <span>{formatLastUpdated(lastUpdated)}</span>
                </p>
                <div className={`w-2 h-2 rounded-full mx-auto mt-2 ${isConnected ? 'bg-green-400 animate-pulse' : 'bg-red-400'}`}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
