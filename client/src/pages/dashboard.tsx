import { TradingViewChart } from '../components/tradingview-chart';
import { TradingViewTicker } from '../components/tradingview-ticker';
import TradingViewMarketOverview from '../components/tradingview-market-overview';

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
    <div className="h-screen bg-dashboard-bg flex flex-col relative">
      {/* Background Watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
        <div className="text-6xl md:text-8xl lg:text-9xl font-bold text-gray-800/10 select-none transform -rotate-12">
          Cafetrade TV
        </div>
      </div>
      <div className="flex flex-1 min-h-0 relative z-10">
        {/* Main Charts Section - Left Side */}
        <div className="flex-1 p-4 min-h-0">
          <div className="grid grid-cols-2 gap-4 h-full">
            {MAIN_ASSETS.map((asset) => (
              <div key={asset.symbol} className="bg-widget-bg/95 backdrop-blur-sm rounded-lg overflow-hidden h-full">
                <TradingViewChart symbol={asset.symbol} />
              </div>
            ))}
          </div>
        </div>

        {/* Market Overview Widget - Right Side */}
        <div className="w-80 lg:w-96 xl:w-80 bg-sidebar-bg/95 backdrop-blur-sm flex flex-col min-h-0">
          <div className="flex-1 p-3">
            <div className="h-full bg-widget-bg/95 backdrop-blur-sm rounded-lg overflow-hidden">
              <TradingViewMarketOverview />
            </div>
          </div>
          
          
        </div>
      </div>
      
      {/* Footer Price Ticker */}
      <div className="flex-shrink-0 relative z-10">
        <TradingViewTicker />
      </div>
    </div>
  );
}
