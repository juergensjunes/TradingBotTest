import { randomUUID } from "node:crypto";

import type { AccountSummary } from "@tradingbot/shared";

import { accountService } from "./account-service";

export interface Position {
  id: string;
  accountId: string;
  symbol: string;
  side: "LONG" | "SHORT";
  size: number;
  entryPrice: number;
  status: "OPEN" | "CLOSED";
  openedAt: string;
  closedAt?: string;
}

class PositionService {
  private readonly positions = new Map<string, Position>();

  listByAccount(accountId: string): Position[] {
    return Array.from(this.positions.values()).filter((position) => position.accountId === accountId);
  }

  openMockPosition(account: AccountSummary, payload: Partial<Position>): Position {
    const id = randomUUID();
    const position: Position = {
      id,
      accountId: account.id,
      symbol: payload.symbol ?? "BTC/USDT",
      side: payload.side ?? "LONG",
      size: payload.size ?? 0.01,
      entryPrice: payload.entryPrice ?? 50000,
      status: "OPEN",
      openedAt: new Date().toISOString()
    };

    this.positions.set(id, position);
    accountService.addPosition(account.id, id);
    return position;
  }

  closePosition(id: string): Position | undefined {
    const position = this.positions.get(id);
    if (!position) {
      return undefined;
    }

    position.status = "CLOSED";
    position.closedAt = new Date().toISOString();
    accountService.removePosition(position.accountId, id);
    return position;
  }
}

export const positionService = new PositionService();
