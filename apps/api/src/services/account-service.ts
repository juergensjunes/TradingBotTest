import type { AccountSummary, TradingMode } from "@tradingbot/shared";

interface AccountState extends AccountSummary {
  positions: string[];
}

class AccountService {
  private readonly accounts = new Map<string, AccountState>();

  constructor() {
    const demoAccount: AccountState = {
      id: "demo",
      userId: "user-1",
      name: "Demo Trading",
      mode: "DEMO",
      equity: 1000,
      startEquity: 1000,
      allowNewPositions: true,
      strategies: [],
      positions: []
    };

    this.accounts.set(demoAccount.id, demoAccount);
  }

  listAccounts(): AccountSummary[] {
    return Array.from(this.accounts.values()).map(({ positions, ...account }) => account);
  }

  getAccount(id: string): AccountState | undefined {
    return this.accounts.get(id);
  }

  createAccount(payload: AccountSummary): AccountSummary {
    const account: AccountState = { ...payload, positions: [] };
    this.accounts.set(account.id, account);
    return payload;
  }

  resetAccount(id: string): AccountSummary | undefined {
    const account = this.accounts.get(id);
    if (!account) {
      return undefined;
    }

    account.equity = 100;
    account.startEquity = 100;
    account.positions = [];
    return this.toSummary(account);
  }

  updateMode(id: string, mode: TradingMode): AccountSummary | undefined {
    const account = this.accounts.get(id);
    if (!account) {
      return undefined;
    }

    account.mode = mode;
    return this.toSummary(account);
  }

  toggleNewPositions(id: string): AccountSummary | undefined {
    const account = this.accounts.get(id);
    if (!account) {
      return undefined;
    }

    account.allowNewPositions = !account.allowNewPositions;
    return this.toSummary(account);
  }

  closeAllPositions(id: string): { closed: string[] } | undefined {
    const account = this.accounts.get(id);
    if (!account) {
      return undefined;
    }

    const closed = [...account.positions];
    account.positions = [];
    return { closed };
  }

  addPosition(accountId: string, positionId: string) {
    const account = this.accounts.get(accountId);
    if (!account) {
      return;
    }

    account.positions.push(positionId);
  }

  removePosition(accountId: string, positionId: string) {
    const account = this.accounts.get(accountId);
    if (!account) {
      return;
    }

    account.positions = account.positions.filter((id) => id !== positionId);
  }

  private toSummary(account: AccountState): AccountSummary {
    const { positions: _positions, ...summary } = account;
    return summary;
  }
}

export const accountService = new AccountService();
