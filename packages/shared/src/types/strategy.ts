export type IndicatorType =
  | "EMA"
  | "RSI"
  | "MACD"
  | "ATR"
  | "CUSTOM";

export interface IndicatorConfig {
  id: string;
  type: IndicatorType;
  settings: Record<string, number | string | boolean>;
  weight: number;
}

export interface RiskParameters {
  riskPercent: number;
  maxExposurePercent?: number;
  maxConcurrentPositions?: number;
}

export interface StrategyPerformanceSnapshot {
  totalTrades: number;
  winRate: number;
  profitFactor: number;
  lastUpdated: string;
}

export interface StrategyDefinition {
  id: string;
  name: string;
  description?: string;
  indicators: IndicatorConfig[];
  entryRules: StrategyRule[];
  exitRules: StrategyRule[];
  risk: RiskParameters;
  performance?: StrategyPerformanceSnapshot;
}

export interface StrategyRule {
  id: string;
  name: string;
  expression: string;
  type: "ENTRY" | "EXIT" | "FILTER";
}
