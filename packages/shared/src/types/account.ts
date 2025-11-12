export type TradingMode = "DEMO" | "LIVE";

export interface AccountSummary {
  id: string;
  userId: string;
  name: string;
  mode: TradingMode;
  equity: number;
  startEquity: number;
  allowNewPositions: boolean;
  strategies: StrategyConfigReference[];
}

export interface FeeStructure {
  maker: number;
  taker: number;
}

export interface StrategyConfigReference {
  id: string;
  name: string;
  version: string;
  weight: number;
  isActive: boolean;
}
