# Artsyx — Trading Desk

Team-based trading application built with Next.js 16 (App Router), TypeScript,
Tailwind CSS 4 and shadcn-style UI primitives.

This repository currently implements **Phases 1–2** of the
[integration plan](public/docs/trading-platform-integration-plan.md):

1. Next.js setup and project structure — **done**
2. Trading dashboard UI from scratch — **done** (simulated placeholder data)

Everything on screen is demo data. There is no broker connection, database, API
route or order execution yet. Phase 3 is secure server-side Sahi authentication.

## Demo mode

The dashboard runs in **DEMO MODE** by default. A centralized provider
(`lib/market-data/`) streams simulated LTP/volume updates every 3.5 seconds and
serves historical OHLC candles to the dashboard, charts, order ticket and position
views. The UI consumes the `MarketDataProvider` contract in `types/market.ts`, so
future Sahi REST/WebSocket providers can replace the demo source without changing
dashboard components. No broker credentials or real orders are used.

## Getting started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

Other scripts:

```bash
pnpm build   # production build
pnpm start   # serve the production build
pnpm lint    # eslint
```

## Screens

| Route | Screen |
| --- | --- |
| `/` | Dashboard — market overview, watchlist, featured instrument, paper account, recent orders, signals, strategy status |
| `/charts` | Charts — instrument/timeframe selectors and a simulated candlestick + volume preview |
| `/strategies` | Strategies — configuration cards, signals, execution logs |
| `/trading/paper` | Paper Trading — simulated order ticket and paper positions |
| `/trading/live` | Live Trading — locked workspace and live readiness checklist |
| `/trading/orders` | Orders — filterable, searchable order book (paper/live/status) |
| `/trading/positions` | Positions — valuation and P&L per open position |
| `/trading/history` | Trade History — filterable executions and realised P&L |
| `/team` | Team & Settings — members, roles & permissions, broker connection, settings |

## Project structure

See [docs/project-structure.md](docs/project-structure.md) for the folder layout,
conventions and where later phases (Sahi client, charts, WebSocket worker,
PostgreSQL, strategy engine, trading) fit in.

## Documentation

- [Integration plan](public/docs/trading-platform-integration-plan.md) — architecture, phases and decisions to confirm
- [Project structure](docs/project-structure.md)
