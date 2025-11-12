import type { Application, Request, Response } from "express";
import { accountSummarySchema, tradingModeSchema } from "@tradingbot/shared";

import { accountService } from "../services/account-service";

export function registerAccountRoutes(app: Application) {
  app.get("/api/accounts", (_req: Request, res: Response) => {
    const accounts = accountService.listAccounts();
    res.json(accounts);
  });

  app.post("/api/accounts", (req: Request, res: Response) => {
    const parseResult = accountSummarySchema.safeParse(req.body);
    if (!parseResult.success) {
      return res.status(400).json({ error: parseResult.error.flatten() });
    }

    const account = accountService.createAccount(parseResult.data);
    return res.status(201).json(account);
  });

  app.post("/api/accounts/:id/reset", (req: Request, res: Response) => {
    const account = accountService.resetAccount(req.params.id);
    if (!account) {
      return res.status(404).json({ error: "Account not found" });
    }

    return res.json(account);
  });

  app.patch("/api/accounts/:id/mode", (req: Request, res: Response) => {
    const modeParse = tradingModeSchema.safeParse(req.body.mode);
    if (!modeParse.success) {
      return res.status(400).json({ error: modeParse.error.flatten() });
    }

    const account = accountService.updateMode(req.params.id, modeParse.data);
    if (!account) {
      return res.status(404).json({ error: "Account not found" });
    }

    return res.json(account);
  });

  app.patch("/api/accounts/:id/toggle-new-positions", (req: Request, res: Response) => {
    const account = accountService.toggleNewPositions(req.params.id);
    if (!account) {
      return res.status(404).json({ error: "Account not found" });
    }

    return res.json(account);
  });

  app.post("/api/accounts/:id/close-all", (req: Request, res: Response) => {
    const result = accountService.closeAllPositions(req.params.id);
    if (!result) {
      return res.status(404).json({ error: "Account not found" });
    }

    return res.json(result);
  });
}
