import { z } from "zod";

export const indicatorSettingsSchema = z.record(z.union([z.string(), z.number(), z.boolean()]));

export const indicatorSchema = z.object({
  id: z.string(),
  type: z.enum(["EMA", "RSI", "MACD", "ATR", "CUSTOM"]),
  settings: indicatorSettingsSchema.default({}),
  weight: z.number().min(0).default(1)
});

export const strategyRuleSchema = z.object({
  id: z.string(),
  name: z.string(),
  expression: z.string().min(1),
  type: z.enum(["ENTRY", "EXIT", "FILTER"])
});

export const riskParametersSchema = z.object({
  riskPercent: z.number().positive().max(1),
  maxExposurePercent: z.number().optional(),
  maxConcurrentPositions: z.number().int().nonnegative().optional()
});

export const strategyDefinitionSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string().optional(),
  indicators: z.array(indicatorSchema),
  entryRules: z.array(strategyRuleSchema),
  exitRules: z.array(strategyRuleSchema),
  risk: riskParametersSchema,
  performance: z
    .object({
      totalTrades: z.number().int().nonnegative(),
      winRate: z.number().min(0).max(1),
      profitFactor: z.number().nonnegative(),
      lastUpdated: z.string()
    })
    .optional()
});

export type StrategyDefinitionInput = z.infer<typeof strategyDefinitionSchema>;
