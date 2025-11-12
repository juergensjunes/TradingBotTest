import { EventEmitter } from "node:events";

import type { StrategyDefinition } from "@tradingbot/shared";

import { StrategyRegistry } from "./strategy-registry";
import { riskManager } from "./risk/risk-manager";

const eventBus = new EventEmitter();
const registry = new StrategyRegistry();

function bootstrap() {
  const strategies: StrategyDefinition[] = registry.listStrategies();

  // eslint-disable-next-line no-console
  console.log(`Worker ready with ${strategies.length} strategies.`);

  eventBus.on("signal", (payload) => {
    const validation = riskManager.validate(payload.accountId, payload.signal);
    if (!validation.isAllowed) {
      return;
    }

    // eslint-disable-next-line no-console
    console.log("Executing trade", payload);
  });
}

bootstrap();
