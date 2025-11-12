import { getModeLabel } from "@tradingbot/shared";

const mockAccount = {
  id: "demo-account",
  name: "Primary Demo",
  mode: "DEMO" as const,
  equity: 1000,
  startEquity: 1000,
  allowNewPositions: true
};

export function AccountOverview() {
  const { name, mode, equity, startEquity, allowNewPositions } = mockAccount;
  const delta = equity - startEquity;
  const deltaColor = delta >= 0 ? "text-emerald-400" : "text-rose-400";

  return (
    <header className="flex flex-col gap-4 rounded-xl border border-slate-800 bg-slate-900/60 p-6 shadow-xl shadow-slate-950/60">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-widest text-slate-400">Active account</p>
          <h2 className="text-2xl font-semibold">{name}</h2>
        </div>
        <span className="rounded-full border border-slate-700 px-3 py-1 text-xs font-medium uppercase tracking-wide text-slate-200">
          {getModeLabel(mode)}
        </span>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <p className="text-xs uppercase text-slate-400">Equity</p>
          <p className="text-2xl font-semibold">${equity.toFixed(2)}</p>
        </div>
        <div>
          <p className="text-xs uppercase text-slate-400">P&L</p>
          <p className={`text-2xl font-semibold ${deltaColor}`}>
            {delta >= 0 ? "+" : ""}${delta.toFixed(2)}
          </p>
        </div>
        <div>
          <p className="text-xs uppercase text-slate-400">New positions</p>
          <p className="text-2xl font-semibold">{allowNewPositions ? "Allowed" : "Disabled"}</p>
        </div>
      </div>
    </header>
  );
}
