# Project structure

Artsyx Trading Desk uses the Next.js App Router with TypeScript and Tailwind CSS 4.
This document describes the conventions established in Phase 1–2 so later phases
(Sahi integration, charts, WebSocket worker, database) slot in cleanly.

## Top-level layout

```text
app/                        App Router routes (Server Components by default)
  layout.tsx                Root layout: fonts, metadata, AppShell
  globals.css               Tailwind import, dark theme tokens, base styles
  page.tsx                  /            Dashboard
  loading.tsx               Route-level loading skeleton
  error.tsx                 Route-level error boundary (client)
  not-found.tsx             404 screen
  charts/
    page.tsx                /charts      Chart workspace (Suspense boundary)
  strategies/
    page.tsx                /strategies  Strategies, signals, execution logs
  trading/
    layout.tsx              Shared trading sub-navigation
    page.tsx                Redirects /trading -> /trading/paper
    paper/page.tsx          /trading/paper
    live/page.tsx           /trading/live
    orders/page.tsx         /trading/orders
    positions/page.tsx      /trading/positions
    history/page.tsx        /trading/history
  team/
    page.tsx                /team        Team, roles, broker, settings

components/
  layout/                   AppShell, Sidebar, Topbar, DemoBanner
  ui/                       Small shadcn-style primitives (Card, Badge, Button,
                            Input, Select, Table, Progress, Skeleton, Segmented,
                            PageHeader, EmptyState)
  dashboard/                Dashboard widgets (StatCard, AccountSummary, ...)
  market/                   Market components (WatchlistTable, Sparkline, ...)
  charts/                   MockCandlestickChart, ChartWorkspace, ChartSkeleton
  strategies/               StrategiesBoard (client filters + cards/tables)
  trading/                  TradingSubnav, OrderTicket, PositionsTable,
                            OrdersTable, TradeHistoryTable
  team/                     TeamWorkspace (tabbed members/roles/broker/settings)

lib/
  constants.ts              Navigation groups, page titles
  format.ts                 INR currency/number, IST date/time formatters
  status.ts                 Badge variants/labels for order/signal/strategy status
  utils.ts                  `cn()` helper (clsx + tailwind-merge)
  mock/
    market.ts               Instruments, timeframes, deterministic candle generator
    account.ts              Paper account, positions, orders, trades, derived totals
    strategies.ts           Strategy configs, signals, execution logs
    team.ts                 Team members, permission matrix, live readiness checks

types/
  trading.ts                Shared domain types (Candle, Instrument, Order, ...)

docs/
  project-structure.md      This document

public/
  docs/
    trading-platform-integration-plan.md   Integration plan and roadmap
```

## Conventions

- **Server Components by default.** Add `"use client"` only to components that need
  state, event handlers or browser hooks (sidebar/topbar, chart workspace, filters,
  order ticket, team tabs, `error.tsx`).
- **Data flow.** Pages are Server Components that import mock data and pass plain
  serializable props to client components. Mock modules under `lib/mock/` are pure
  and safe to import from either environment.
- **Deterministic mock data.** `MOCK_NOW` (17 Dec 2026, 09:45 IST) is fixed and the
  candle generator is seeded, so server and client render identical markup. Replace
  these modules with real server-side Sahi calls in Phases 3–4 instead of mutating
  them in place.
- **Formatting lives in `lib/format.ts`.** Currency is INR, dates use an explicit
  `Asia/Kolkata` timezone to avoid hydration mismatches, and all storage values are
  in rupees (never paise). The eventual Sahi normalization layer must convert units
  once on the server before data reaches the UI.
- **UI primitives mirror shadcn/ui APIs** (`Card`, `Badge`, `Button`, `Input`,
  `Select`, `Table`, `EmptyState`, ...) with Tailwind tokens from `app/globals.css`.
  They are hand-rolled to avoid extra dependencies and can be replaced by generated
  shadcn components later without touching screen code.
- **Theme tokens.** Colours (`bg`, `surface`, `surface-2`, `border`, `muted`, `up`,
  `down`, `accent`) are defined in `app/globals.css` via Tailwind 4 `@theme inline`.
  Prefer tokens over raw hex values in components.
- **Mock screens are labelled.** The shell shows a global "Demo data" banner and each
  route states which phase will wire real behaviour. Buttons whose backend does not
  exist yet are disabled with an explanatory note rather than silently failing.
- **Trading safety.** Paper and live UI paths are separate components/routes.
  `/trading/live` is visibly locked until Phase 10; the live order ticket cannot
  submit. Keep this separation when execution is implemented.

## Where later phases go

| Phase | Likely additions |
| --- | --- |
| 3 — Sahi auth | `lib/sahi/` server-only client, route handlers under `app/api/`, `.env.local` |
| 4 — Market data | Server APIs for LTP + historical candles; replace `lib/mock/` readers |
| 5 — Lightweight Charts | `tradingview-lightweight-charts` in `components/charts/` |
| 6 — WebSocket worker | Separate long-running Node service (outside Next.js runtime) |
| 7 — PostgreSQL & auth | Database schema/migrations, auth routes, server-side authorization |
| 8 — Strategy engine | Strategy evaluation service, indicator modules, risk checks |
| 9 — Paper trading | Simulated execution engine, ledger, P&L accounting |
| 10 — Live trading | Broker order client, reconciliation, confirmation, emergency stop |
| 11 — Deployment | Web app + worker + managed PostgreSQL, monitoring and backups |
