import type { Express } from "express";
import { createServer, type Server } from "http";
import { WebSocketServer, WebSocket } from "ws";
import { storage } from "./storage";
import { PriceUpdate } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // API route to get all assets
  app.get("/api/assets", async (req, res) => {
    try {
      const assets = await storage.getAllAssets();
      res.json(assets);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch assets" });
    }
  });

  // API route to get specific asset
  app.get("/api/assets/:symbol", async (req, res) => {
    try {
      const asset = await storage.getAsset(req.params.symbol);
      if (!asset) {
        return res.status(404).json({ error: "Asset not found" });
      }
      res.json(asset);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch asset" });
    }
  });

  const httpServer = createServer(app);

  // WebSocket server for real-time price updates
  const wss = new WebSocketServer({ server: httpServer, path: '/ws' });

  wss.on('connection', (ws) => {
    console.log('Client connected to WebSocket');

    // Send initial data
    storage.getAllAssets().then(assets => {
      if (ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify({ type: 'initial', data: assets }));
      }
    });

    ws.on('close', () => {
      console.log('Client disconnected from WebSocket');
    });
  });

  // Simulate real-time price updates
  const simulatePriceUpdates = () => {
    const symbols = ['EURUSD', 'XAUUSD', 'BTCUSD', 'WTI', 'NSXUSD', 'DJI', 'USDJPY', 'TSLA', 'AAPL', 
                     'ETHUSD', 'ADAUSD', 'SOLUSD', 'DOTUSD', 'LINKUSD', 'MATICUSD', 'AVAXUSD', 'ATOMUSD', 'NEARUSD', 'APTUSD',
                     'XAGUSD', 'SPX', 'FTSE', 'DAX', 'NIKKEI', 'GBPUSD', 'USDCHF', 'AUDUSD', 'NZDUSD', 'USDCAD'];
    
    setInterval(async () => {
      const symbol = symbols[Math.floor(Math.random() * symbols.length)];
      const asset = await storage.getAsset(symbol);
      
      if (asset) {
        // Generate realistic price movement (±2% max change)
        const maxChange = asset.price * 0.02;
        const priceChange = (Math.random() - 0.5) * maxChange;
        const newPrice = asset.price + priceChange;
        const newChange = priceChange;
        const newChangePercent = (priceChange / asset.price) * 100;

        const updatedAsset = await storage.updateAsset(symbol, {
          price: newPrice,
          change: newChange,
          changePercent: newChangePercent,
        });

        if (updatedAsset) {
          const update: PriceUpdate = {
            symbol: updatedAsset.symbol,
            price: updatedAsset.price,
            change: updatedAsset.change,
            changePercent: updatedAsset.changePercent,
            timestamp: Date.now(),
          };

          // Broadcast to all connected clients
          wss.clients.forEach(client => {
            if (client.readyState === WebSocket.OPEN) {
              client.send(JSON.stringify({ type: 'update', data: update }));
            }
          });
        }
      }
    }, 2000); // Update every 2 seconds
  };

  // Start price simulation
  simulatePriceUpdates();

  return httpServer;
}
