# TradingBot Monorepo

This repository contains the foundation of a multi-application trading platform that will power a rule-based bot across web, API, and worker runtimes.

## Workspace layout

- `apps/web` – Next.js powered frontend (dashboard, charts, strategy controls)
- `apps/api` – Backend API service exposing REST and WebSocket endpoints
- `apps/worker` – Strategy engine responsible for market data ingestion, signal generation, and trade execution
- `packages/shared` – Shared TypeScript utilities, validation schemas, and DTOs reused by all applications

## Tooling

- **TurboRepo** orchestrates builds, linting, and development across the workspace.
- **TypeScript** is configured via `tsconfig.base.json` and extended by each package.
- **Prettier** ensures consistent formatting across the codebase.

## Getting started

Install dependencies and run the development services using Turbo:

```bash
npm install
npm run dev
```

Each application will provide its own README with service-specific instructions as the platform matures.
