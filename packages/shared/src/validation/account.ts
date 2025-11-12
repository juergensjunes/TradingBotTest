import { z } from "zod";
import { tradingModeSchema } from "./mode";

export const accountSummarySchema = z.object({
  id: z.string().min(1),
  userId: z.string().min(1),
  name: z.string().min(1),
  mode: tradingModeSchema,
  equity: z.number().nonnegative(),
  startEquity: z.number().positive(),
  allowNewPositions: z.boolean(),
  strategies: z
    .array(
      z.object({
        id: z.string(),
        name: z.string(),
        version: z.string(),
        weight: z.number().min(0),
        isActive: z.boolean()
      })
    )
    .default([])
});

export type AccountSummaryInput = z.infer<typeof accountSummarySchema>;
