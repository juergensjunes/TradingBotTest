import type { StrategyDefinition } from "@tradingbot/shared";

const defaultStrategy: StrategyDefinition = {
  id: "trend-follow",
  name: "Trend Follow 1.0",
  description: "Baseline EMA/RSI momentum strategy",
  indicators: [
    {
      id: "ema-20",
      type: "EMA",
      settings: { period: 20 },
      weight: 1
    },
    {
      id: "ema-50",
      type: "EMA",
      settings: { period: 50 },
      weight: 1
    },
    {
      id: "rsi-14",
      type: "RSI",
      settings: { period: 14 },
      weight: 0.8
    }
  ],
  entryRules: [
    { id: "ema-cross", name: "EMA 20 > EMA 50", expression: "ema(20) > ema(50)", type: "ENTRY" },
    { id: "rsi-confirm", name: "RSI < 60", expression: "rsi(14) < 60", type: "FILTER" }
  ],
  exitRules: [
    { id: "stop-loss", name: "ATR stop", expression: "atr(14) * 1.5", type: "EXIT" }
  ],
  risk: {
    riskPercent: 0.01,
    maxExposurePercent: 0.2,
    maxConcurrentPositions: 3
  }
};

export class StrategyRegistry {
  private readonly strategies = new Map<string, StrategyDefinition>();

  constructor() {
    this.strategies.set(defaultStrategy.id, defaultStrategy);
  }

  listStrategies(): StrategyDefinition[] {
    return Array.from(this.strategies.values());
  }

  getStrategy(id: string): StrategyDefinition | undefined {
    return this.strategies.get(id);
  }
}
