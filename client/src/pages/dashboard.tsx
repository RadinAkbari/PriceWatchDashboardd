import { TradingViewChart } from '../components/tradingview-chart';
import { TradingViewTicker } from '../components/tradingview-ticker';
import { TradingViewSymbolOverview } from '../components/tradingview-symbol-overview';

const MAIN_ASSETS = [
  { symbol: 'EURUSD', name: 'Euro / U.S. Dollar' },
  { symbol: 'XAUUSD', name: 'Gold Spot / U.S. Dollar' },
  { symbol: 'BTCUSD', name: 'Bitcoin / U.S. Dollar' },
  { symbol: 'WTI', name: 'Light Crude Oil' }
];

const SIDEBAR_ASSETS = [
  { symbol: 'NSXUSD', name: 'US 100 Cash CFD' },
  { symbol: 'DJI', name: 'Dow Jones Industrial' },
  { symbol: 'WTI', name: 'Crude Oil' },
  { symbol: 'XAUUSD', name: 'Gold Spot' },
  { symbol: 'EURUSD', name: 'Euro/USD' },
  { symbol: 'USDJPY', name: 'USD/Japanese Yen' },
  { symbol: 'TSLA', name: 'Tesla Inc.' },
  { symbol: 'BTCUSD', name: 'Bitcoin/USD' },
  { symbol: 'AAPL', name: 'Apple Inc.' }
];

export default function Dashboard() {
  return (
    <div className="h-screen bg-dashboard-bg flex flex-col">
      <div className="flex flex-1 min-h-0">
        {/* Main Charts Section - Left Side */}
        <div className="flex-1 p-4 min-h-0">
          <div className="grid grid-cols-2 gap-4 h-full">
            {MAIN_ASSETS.map((asset) => (
              <div key={asset.symbol} className="bg-widget-bg rounded-lg p-4 h-full flex flex-col">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-white font-medium text-base">{asset.symbol}</h3>
                    <p className="text-gray-400 text-xs">{asset.name}</p>
                  </div>
                </div>
                <div className="flex-1 min-h-0">
                  <TradingViewSymbolOverview symbol={asset.symbol} name={asset.name} height={180} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar Asset List - Right Side */}
        <div className="w-80 lg:w-96 xl:w-80 bg-sidebar-bg flex flex-col min-h-0">
          <div className="flex-1 p-3 overflow-y-auto">
            <div className="space-y-2">
              {SIDEBAR_ASSETS.map((asset) => (
                <div 
                  key={asset.symbol}
                  className="h-16 bg-widget-bg rounded-md overflow-hidden"
                >
                  <TradingViewSymbolOverview 
                    symbol={asset.symbol}
                    name={asset.name}
                    height={64}
                  />
                </div>
              ))}
            </div>
          </div>
          
          {/* Live Status */}
          <div className="p-4 border-t border-gray-600 text-center bg-sidebar-bg">
            <div className="w-2 h-2 rounded-full mx-auto bg-positive animate-pulse"></div>
            <p className="text-xs text-gray-400 mt-1">Live Data</p>
          </div>
        </div>
      </div>
      
      {/* Footer Price Ticker */}
      <div className="flex-shrink-0">
        <TradingViewTicker />
      </div>
    </div>
  );
}
