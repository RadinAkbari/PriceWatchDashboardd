interface TradingViewChartProps {
  symbol: string;
}

export function TradingViewChart({ symbol }: TradingViewChartProps) {
  const tradingViewSymbol = getTradingViewSymbol(symbol);
  
  const iframeSrc = `https://s.tradingview.com/widgetembed/?frameElementId=tradingview_${symbol.toLowerCase()}&symbol=${encodeURIComponent(tradingViewSymbol)}&interval=D&hidesidetoolbar=1&hidetoptoolbar=1&symboledit=0&saveimage=0&toolbarbg=f1f3f6&studies=%5B%5D&hideideas=1&theme=dark&style=3&timezone=Etc%2FUTC&studies_overrides=%7B%7D&overrides=%7B"volumePaneSize"%3A"hide"%7D&enabled_features=%5B%5D&disabled_features=%5B"left_toolbar"%2C"header_widget_dom_node"%2C"header_widget"%2C"header_symbol_search"%2C"symbol_search_hot_key"%2C"header_resolutions"%2C"header_chart_type"%2C"header_settings"%2C"header_indicators"%2C"header_compare"%2C"header_undo_redo"%2C"header_screenshot"%2C"header_fullscreen_button"%2C"volume_force_overlay"%2C"create_volume_indicator_by_default"%2C"timeframes_toolbar"%2C"edit_buttons_in_legend"%2C"context_menus"%2C"control_bar"%2C"border_around_the_chart"%2C"header_saveload"%2C"study_templates"%2C"snapshot_trading_drawings"%2C"source_selection_markers"%2C"go_to_date"%2C"adaptive_logo"%2C"show_logo_on_all_charts"%2C"display_market_status"%5D&locale=en&utm_source=&utm_medium=widget&utm_campaign=chart&utm_term=${encodeURIComponent(tradingViewSymbol)}`;

  return (
    <iframe
      src={iframeSrc}
      className="w-full h-full border-0"
      style={{ minHeight: '100%' }}
      frameBorder={0}
      allow="fullscreen"
      scrolling="no"
    />
  );
}

function getTradingViewSymbol(symbol: string): string {
  const symbolMap: Record<string, string> = {
    'EURUSD': 'FX:EURUSD',
    'XAUUSD': 'TVC:GOLD',
    'BTCUSD': 'BITSTAMP:BTCUSD',
    'WTI': 'TVC:UKOIL',
    'NSXUSD': 'PEPPERSTONE:NAS100',
    'DJI': 'PEPPERSTONE:US30',
    'USDJPY': 'FX:USDJPY',
    'TSLA': 'NASDAQ:TSLA',
    'AAPL': 'NASDAQ:AAPL',
  };
  
  return symbolMap[symbol] || symbol;
}
