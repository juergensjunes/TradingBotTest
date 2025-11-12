export interface TradeRecord {
  strategyId: string;
  entryTimestamp: string;
  exitTimestamp: string;
  pnl: number;
  indicators: Record<string, number>;
}

export class TradeHistoryStore {
  private readonly trades: TradeRecord[] = [];

  add(record: TradeRecord) {
    this.trades.push(record);
  }

  summary(strategyId: string) {
    const filtered = this.trades.filter((trade) => trade.strategyId === strategyId);
    const wins = filtered.filter((trade) => trade.pnl > 0).length;
    const winRate = filtered.length ? wins / filtered.length : 0;

    return {
      count: filtered.length,
      winRate
    };
  }
}

export const tradeHistoryStore = new TradeHistoryStore();
