import { z } from "zod";

export const tradingModeSchema = z.union([z.literal("DEMO"), z.literal("LIVE")]);

export type TradingModeInput = z.infer<typeof tradingModeSchema>;
