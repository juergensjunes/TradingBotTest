interface SignalPayload {
  strategyId: string;
  side: "LONG" | "SHORT";
  stopDistance: number;
  price: number;
  riskPercent?: number;
}

interface RiskValidation {
  isAllowed: boolean;
  reason?: string;
  positionSize?: number;
}

class RiskManager {
  private readonly equity = new Map<string, number>();

  constructor() {
    this.equity.set("demo", 1000);
  }

  validate(accountId: string, signal: SignalPayload): RiskValidation {
    const equity = this.equity.get(accountId);
    if (!equity) {
      return { isAllowed: false, reason: "Unknown account" };
    }

    const riskPercent = signal.riskPercent ?? 0.01;
    const riskAmount = equity * riskPercent;
    const stopDistance = Math.max(signal.stopDistance, 1);
    const positionSize = riskAmount / (stopDistance * signal.price);

    if (!Number.isFinite(positionSize) || positionSize <= 0) {
      return { isAllowed: false, reason: "Invalid position sizing" };
    }

    return { isAllowed: true, positionSize };
  }
}

export const riskManager = new RiskManager();
