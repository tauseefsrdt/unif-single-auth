// src/types/liveStock.ts

export interface LiveStockData {
  index: string;
  current: number;
  change: number;
  percentChange: number;
  lastUpdated: string;
}
