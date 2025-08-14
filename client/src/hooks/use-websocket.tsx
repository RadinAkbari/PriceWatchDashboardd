import { useState, useEffect, useRef } from 'react';
import { PriceUpdate, Asset } from '../types/financial';

interface WebSocketMessage {
  type: 'initial' | 'update';
  data: Asset[] | PriceUpdate;
}

export function useWebSocket() {
  const [assets, setAssets] = useState<Map<string, Asset>>(new Map());
  const [isConnected, setIsConnected] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());
  const wsRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
    const wsUrl = `${protocol}//${window.location.host}/ws`;
    
    const connectWebSocket = () => {
      try {
        const ws = new WebSocket(wsUrl);
        wsRef.current = ws;

        ws.onopen = () => {
          setIsConnected(true);
          console.log('WebSocket connected');
        };

        ws.onmessage = (event) => {
          try {
            const message: WebSocketMessage = JSON.parse(event.data);
            
            if (message.type === 'initial') {
              const initialAssets = message.data as Asset[];
              const assetMap = new Map();
              initialAssets.forEach(asset => {
                assetMap.set(asset.symbol, asset);
              });
              setAssets(assetMap);
              setLastUpdated(new Date());
            } else if (message.type === 'update') {
              const update = message.data as PriceUpdate;
              setAssets(prev => {
                const newAssets = new Map(prev);
                const existing = newAssets.get(update.symbol);
                if (existing) {
                  newAssets.set(update.symbol, {
                    ...existing,
                    price: update.price,
                    change: update.change,
                    changePercent: update.changePercent,
                    lastUpdated: new Date(update.timestamp),
                  });
                }
                return newAssets;
              });
              setLastUpdated(new Date());
            }
          } catch (error) {
            console.error('Error parsing WebSocket message:', error);
          }
        };

        ws.onclose = () => {
          setIsConnected(false);
          console.log('WebSocket disconnected, attempting to reconnect...');
          setTimeout(connectWebSocket, 3000); // Reconnect after 3 seconds
        };

        ws.onerror = (error) => {
          console.error('WebSocket error:', error);
          setIsConnected(false);
        };
      } catch (error) {
        console.error('Failed to create WebSocket connection:', error);
        setTimeout(connectWebSocket, 3000);
      }
    };

    connectWebSocket();

    return () => {
      if (wsRef.current) {
        wsRef.current.close();
      }
    };
  }, []);

  return {
    assets: Array.from(assets.values()),
    getAsset: (symbol: string) => assets.get(symbol),
    isConnected,
    lastUpdated,
  };
}
