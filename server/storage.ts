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
      { symbol: "EURUSD", name: "Euro / U.S. Dollar", price: 1.0847, change: -0.0023, changePercent: -0.21 },
      { symbol: "XAUUSD", name: "Gold Spot / U.S. Dollar", price: 2048.50, change: 12.30, changePercent: 0.60 },
      { symbol: "BTCUSD", name: "Bitcoin / U.S. Dollar", price: 42850, change: -1245, changePercent: -2.82 },
      { symbol: "WTI", name: "Light Crude Oil", price: 78.45, change: 1.23, changePercent: 1.59 },
      { symbol: "NSXUSD", name: "US 100 Cash CFD", price: 15245, change: 85, changePercent: 0.56 },
      { symbol: "DJI", name: "Dow Jones Industrial Average", price: 35890, change: -125, changePercent: -0.35 },
      { symbol: "USDJPY", name: "U.S. Dollar / Japanese Yen", price: 149.85, change: 0.45, changePercent: 0.30 },
      { symbol: "TSLA", name: "Tesla Inc.", price: 245.67, change: -8.23, changePercent: -3.24 },
      { symbol: "AAPL", name: "Apple Inc.", price: 175.43, change: 2.15, changePercent: 1.24 },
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
