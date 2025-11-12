import type { Application, Request, Response } from "express";

import { accountService } from "../services/account-service";
import { positionService } from "../services/position-service";

export function registerPositionRoutes(app: Application) {
  app.get("/api/accounts/:id/positions", (req: Request, res: Response) => {
    const positions = positionService.listByAccount(req.params.id);
    return res.json(positions);
  });

  app.post("/api/positions/:id/close", (req: Request, res: Response) => {
    const position = positionService.closePosition(req.params.id);
    if (!position) {
      return res.status(404).json({ error: "Position not found" });
    }

    return res.json(position);
  });

  app.post("/api/accounts/:id/positions", (req: Request, res: Response) => {
    const account = accountService.getAccount(req.params.id);
    if (!account) {
      return res.status(404).json({ error: "Account not found" });
    }

    const position = positionService.openMockPosition(account, req.body);
    return res.status(201).json(position);
  });
}
