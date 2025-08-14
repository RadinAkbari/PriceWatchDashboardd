import { type Asset, type InsertAsset } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getAsset(symbol: string): Promise<Asset | undefined>;
  getAllAssets(): Promise<Asset[]>;
  updateAsset(symbol: string, data: Partial<InsertAsset>): Promise<Asset | undefined>;
  createAsset(asset: InsertAsset): Promise<Asset>;
}

export class MemStorage implements IStorage {
  private assets: Map<string, Asset>;

  constructor() {
    this.assets = new Map();
    this.initializeDefaultAssets();
  }

  private initializeDefaultAssets() {
    const defaultAssets: InsertAsset[] = [
      // Main dashboard assets
      { symbol: "EURUSD", name: "Euro / U.S. Dollar", price: 1.0847, change: -0.0023, changePercent: -0.21 },
      { symbol: "XAUUSD", name: "Gold Spot / U.S. Dollar", price: 2048.50, change: 12.30, changePercent: 0.60 },
      { symbol: "BTCUSD", name: "Bitcoin / U.S. Dollar", price: 42850, change: -1245, changePercent: -2.82 },
      { symbol: "WTI", name: "Light Crude Oil", price: 78.45, change: 1.23, changePercent: 1.59 },
      { symbol: "NSXUSD", name: "US 100 Cash CFD", price: 15245, change: 85, changePercent: 0.56 },
      { symbol: "DJI", name: "Dow Jones Industrial Average", price: 35890, change: -125, changePercent: -0.35 },
      { symbol: "USDJPY", name: "U.S. Dollar / Japanese Yen", price: 149.85, change: 0.45, changePercent: 0.30 },
      { symbol: "TSLA", name: "Tesla Inc.", price: 245.67, change: -8.23, changePercent: -3.24 },
      { symbol: "AAPL", name: "Apple Inc.", price: 175.43, change: 2.15, changePercent: 1.24 },
      
      // Top 10 Cryptocurrencies
      { symbol: "ETHUSD", name: "Ethereum", price: 2456.78, change: 89.45, changePercent: 3.78 },
      { symbol: "ADAUSD", name: "Cardano", price: 0.4523, change: -0.0234, changePercent: -4.92 },
      { symbol: "SOLUSD", name: "Solana", price: 98.67, change: 4.23, changePercent: 4.48 },
      { symbol: "DOTUSD", name: "Polkadot", price: 6.89, change: 0.34, changePercent: 5.19 },
      { symbol: "LINKUSD", name: "Chainlink", price: 14.56, change: -0.78, changePercent: -5.09 },
      { symbol: "MATICUSD", name: "Polygon", price: 0.8945, change: 0.0456, changePercent: 5.37 },
      { symbol: "AVAXUSD", name: "Avalanche", price: 38.45, change: -2.13, changePercent: -5.25 },
      { symbol: "ATOMUSD", name: "Cosmos", price: 11.23, change: 0.67, changePercent: 6.34 },
      { symbol: "NEARUSD", name: "NEAR Protocol", price: 2.78, change: -0.15, changePercent: -5.12 },
      { symbol: "APTUSD", name: "Aptos", price: 8.92, change: 0.43, changePercent: 5.07 },
      
      // Precious Metals
      { symbol: "XAGUSD", name: "Silver Spot", price: 23.45, change: 0.67, changePercent: 2.94 },
      
      // Major Indices
      { symbol: "SPX", name: "S&P 500", price: 4567.89, change: 23.45, changePercent: 0.52 },
      { symbol: "FTSE", name: "FTSE 100", price: 7834.56, change: -45.67, changePercent: -0.58 },
      { symbol: "DAX", name: "DAX 40", price: 16234.78, change: 89.23, changePercent: 0.55 },
      { symbol: "NIKKEI", name: "Nikkei 225", price: 28934.56, change: -234.67, changePercent: -0.80 },
      
      // Major Forex Pairs
      { symbol: "GBPUSD", name: "British Pound / U.S. Dollar", price: 1.2567, change: 0.0045, changePercent: 0.36 },
      { symbol: "USDCHF", name: "U.S. Dollar / Swiss Franc", price: 0.8967, change: -0.0023, changePercent: -0.26 },
      { symbol: "AUDUSD", name: "Australian Dollar / U.S. Dollar", price: 0.6789, change: 0.0034, changePercent: 0.50 },
      { symbol: "NZDUSD", name: "New Zealand Dollar / U.S. Dollar", price: 0.6234, change: -0.0012, changePercent: -0.19 },
      { symbol: "USDCAD", name: "U.S. Dollar / Canadian Dollar", price: 1.3456, change: 0.0067, changePercent: 0.50 },
    ];

    defaultAssets.forEach(asset => {
      const id = randomUUID();
      const fullAsset: Asset = { 
        ...asset, 
        id, 
        lastUpdated: new Date() 
      };
      this.assets.set(asset.symbol, fullAsset);
    });
  }

  async getAsset(symbol: string): Promise<Asset | undefined> {
    return this.assets.get(symbol);
  }

  async getAllAssets(): Promise<Asset[]> {
    return Array.from(this.assets.values());
  }

  async updateAsset(symbol: string, data: Partial<InsertAsset>): Promise<Asset | undefined> {
    const existing = this.assets.get(symbol);
    if (!existing) return undefined;

    const updated: Asset = {
      ...existing,
      ...data,
      lastUpdated: new Date(),
    };
    
    this.assets.set(symbol, updated);
    return updated;
  }

  async createAsset(insertAsset: InsertAsset): Promise<Asset> {
    const id = randomUUID();
    const asset: Asset = { 
      ...insertAsset, 
      id,
      lastUpdated: new Date() 
    };
    this.assets.set(insertAsset.symbol, asset);
    return asset;
  }
}

export const storage = new MemStorage();
