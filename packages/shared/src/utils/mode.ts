import type { TradingMode } from "../types/account";

export const isLiveMode = (mode: TradingMode): boolean => mode === "LIVE";

export const isDemoMode = (mode: TradingMode): boolean => mode === "DEMO";

export const getModeLabel = (mode: TradingMode): string =>
  mode === "LIVE" ? "Live Trading" : "Demo Trading";
