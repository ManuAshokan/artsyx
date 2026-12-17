# Trading Platform -- Integration Plan

## 1. Project objective

Build a team-based trading application using the Sahi broker API. The
Next.js application will be built in stages: a fresh project setup and
the dashboard UI first, then secure broker integration and market data,
followed by charting, live data, persistence, strategies and finally order
execution and deployment.

Planned capabilities: - Instrument search and watchlists - Historical
candlestick charts - Live market prices and candle updates - Strategy
configuration and signals - Paper trading and live trading (assuming
these are the two intended modes; confirm before implementing) - Orders,
positions, holdings, funds and trade history - Team users, roles and
permissions

## 2. Technology stack

  -----------------------------------------------------------------------
  Layer                   Technology              Responsibility
  ----------------------- ----------------------- -----------------------
  Frontend                Next.js + TypeScript    Pages, dashboard and
                                                  user interactions

  UI                      Tailwind CSS +          Components and styling
                          shadcn/ui               

  Charts                  TradingView Lightweight Candlestick and volume
                          Charts                  charts

  Broker REST             Sahi REST API           Authentication,
                                                  historical data,
                                                  quotes, orders and
                                                  account data

  Live data               Sahi WebSocket          Streaming market
                                                  updates

  Application API         Next.js Route Handlers  Secure server-side
                                                  application endpoints

  Persistent service      Node.js worker/service  Long-running WebSocket
                                                  connection and
                                                  background processing

  Strategy engine         TypeScript/Node.js      Strategy calculations,
                                                  signals and risk checks

  Database                PostgreSQL              Users, teams, settings,
                                                  strategies and trade
                                                  records
  -----------------------------------------------------------------------

**Architecture note:** Next.js can handle the web application and
request/response APIs. Run the persistent WebSocket connection and
background strategy processing in a separate long-running Node.js
service. Do not depend on short-lived serverless functions to maintain a
continuous broker connection.

## 3. High-level architecture

``` text
                         TEAM USERS
                             |
                             v
                   NEXT.JS WEB APPLICATION
                 Dashboard / Charts / Orders
                             |
                             v
                    NEXT.JS SERVER API
                 Authentication / Validation
                             |
                +------------+------------+
                |                         |
                v                         v
          POSTGRESQL DATABASE       NODE.JS WORKER
          Users and roles           Persistent process
          Strategies and settings   Sahi WebSocket
          Orders and audit logs     Strategy engine
                |                         |
                |                         v
                |                    SAHI BROKER
                |                   REST + WebSocket
                +-------------------------+
```

The browser must not call Sahi using private API credentials. Broker
credentials and authenticated broker requests stay on the server.

## 4. Sahi API integration

### Authentication

The server authenticates with Sahi and obtains an access token.

Planned flow: 1. Store API credentials in server-side environment
variables. 2. Request an access token using the currently documented
Sahi authentication flow. 3. Keep the token on the server and track its
expiry. 4. Refresh or re-authenticate according to Sahi's documented
requirements. 5. Attach the token to protected Sahi requests. 6. Never
expose API secrets, TOTP values or access tokens to the browser.

Verify the current authentication endpoint, headers, request body,
expiry and refresh behaviour against Sahi's official documentation
before implementation.

### Historical candles

A historical candle response has been received in this general format:

``` json
{
  "instrument_id": 12027,
  "size": "3m",
  "candles": [
    [1797392700000, 126850, 127200, 126610, 126940, 290831]
  ]
}
```

The array is interpreted as:

    Index Field       Meaning
  ------- ----------- -------------------------------------------
        0 Timestamp   Candle timestamp, apparently milliseconds
        1 Open        Opening price
        2 High        Highest price
        3 Low         Lowest price
        4 Close       Closing price
        5 Volume      Traded volume

The sample price values appear to be in paise based on the earlier LTP
test. Confirm price units, timestamp units, timezone and candle-boundary
rules from official documentation and actual responses before applying
conversions in production.

A single candle is not enough for a useful chart. Request a range
containing multiple candles.

Suggested normalized internal type:

``` ts
type Candle = {
  time: number; // Unix timestamp in seconds for Lightweight Charts
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
};
```

Normalize the response once on the server. If prices are returned in
paise, convert them to rupees in that same normalization layer, not
separately in chart components.

### Live market data

Use Sahi's WebSocket API for streaming updates.

Planned flow: 1. A persistent Node.js worker connects to Sahi. 2. It
authenticates and subscribes to selected instruments. 3. It receives
market updates. 4. It validates and normalizes each update. 5. It
forwards updates to the application using an authenticated real-time
channel. 6. The frontend updates the displayed LTP and active candle.

Verify Sahi's WebSocket URL, authentication message, subscription
format, event schema, heartbeat and reconnect requirements from the
official documentation.

### LTP versus candles

-   **LTP:** latest traded price; useful for the current price display.
-   **Historical candles:** Open, High, Low, Close and Volume; used for
    historical candlestick charts.
-   **WebSocket updates:** live market changes.
-   The application must update the active candle or aggregate incoming
    ticks into candles for the selected interval.

LTP alone does not provide historical OHLC data.

## 5. Chart integration

Use TradingView Lightweight Charts.

Planned sequence: 1. User selects an instrument and timeframe. 2.
Frontend requests historical candles from the application's server API.
3. Server fetches the data from Sahi and normalizes it. 4. Frontend
loads the candles into Lightweight Charts. 5. Live updates arrive
through the application's real-time service. 6. The chart updates the
active candle without reloading the full history.

Planned chart features: - Candlestick chart and volume histogram -
Instrument name and current LTP - Timeframe selector, starting with
3-minute candles - Historical range selection - Crosshair and price/time
labels - Loading, empty and error states - Live connection status and
stale-data warning

Illustrative mapping of the sample candle to Lightweight Charts:

``` ts
{
  time: 1797392700,
  open: 1268.50,
  high: 1272.00,
  low: 1266.10,
  close: 1269.40
}
```

This example assumes the timestamp is milliseconds and prices are paise.
Verify both assumptions before using this conversion. Volume can be
rendered as a separate histogram series with matching timestamps.

## 6. Strategy engine

The strategy engine should run on the server, not in the browser.

Responsibilities: - Read market data - Calculate indicators and strategy
conditions - Generate buy, sell or exit signals - Apply risk rules -
Check current order and position state - Prevent duplicate order
submissions where possible - Record decisions and execution results

Each strategy should define its instrument, candle interval, entry
rules, exit rules, stop-loss, target, quantity/exposure limits, trading
mode and enabled state.

The exact strategy rules have not yet been specified here. Implement
them from the agreed strategy specification rather than inventing rules.

Execution safeguards: - Maximum order quantity and exposure limits -
Server-side validation before order submission - Duplicate-order
prevention/idempotency where supported - Handling for rejected, pending,
partially filled and completed orders - Reconciliation with
broker-confirmed order and position state - Audit logs for strategy
decisions and broker responses - Emergency stop to disable automated
order placement

## 7. Paper and live trading

This plan assumes "both trading modes" means paper trading and live
trading. Confirm this before building execution.

**Paper trading** - Simulates orders without sending real orders to
Sahi. - Uses the selected market-data source. - Maintains simulated
cash, positions, P&L and trade history. - Clearly labels simulated
orders and results.

**Live trading** - Sends real orders to Sahi through server-side APIs. -
Requires an authenticated and authorized user. - Shows broker-confirmed
order status and execution details. - Applies risk checks before every
order.

Paper and live execution must use separate code paths. A paper-trading
action must never reach a live-order endpoint. Live trading should
require explicit mode selection and confirmation.

## 8. Team users and permissions

Suggested initial roles:

  -----------------------------------------------------------------------
  Role                                Permissions
  ----------------------------------- -----------------------------------
  Owner/Admin                         Manage team, members, broker
                                      connection and settings

  Trader                              View market data, manage permitted
                                      strategies and place authorized
                                      orders

  Viewer                              View permitted dashboards and
                                      reports; no order placement
  -----------------------------------------------------------------------

Enforce permissions on the server, not only by hiding frontend controls.

A key decision is whether the team shares one Sahi account or each user
connects their own broker account. This changes credential management,
order ownership, permissions and audit requirements.

## 9. Database plan

PostgreSQL is proposed for persistent application data.

  Table                Purpose
  -------------------- --------------------------------------
  teams                Team/workspace details
  users                User accounts
  team_members         Membership and roles
  broker_connections   Encrypted broker connection metadata
  strategies           Strategy configurations
  strategy_runs        Strategy execution history
  signals              Generated signals
  orders               Application order records
  trades               Confirmed executions
  positions            Current or recorded positions
  user_settings        User preferences
  audit_logs           Important user and system actions

Do not store raw API secrets or access tokens in plain text. Use
encrypted secret storage and restrict access to the service that
requires the credentials.

Initially, fetch candles from Sahi on demand and optionally cache them.
Confirm Sahi's data-storage and redistribution terms before retaining or
sharing market data.

## 10. Planned application modules

``` text
Dashboard
├── Market Overview
├── Watchlist
├── Live Price
└── Account Summary

Charts
├── Instrument Selector
├── Timeframe Selector
├── Historical Candles
└── Live Candle Updates

Strategies
├── Strategy List
├── Strategy Configuration
├── Signals
└── Execution Logs

Trading
├── Paper Trading
├── Live Trading
├── Orders
├── Positions
└── Trade History

Team & Settings
├── Team Members
├── Roles & Permissions
├── Broker Connection
└── Application Settings
```

These are planned modules. They do not all need to be built in the first
iteration.

## 11. Implementation phases

### Phase 1 -- Fresh Next.js setup and project structure

-   Create a clean Next.js + TypeScript project.
-   Establish the folder structure: routes, components, server-only
    libraries, shared types and configuration.
-   Configure Tailwind CSS and shadcn/ui.
-   Add linting, formatting and environment variable handling.
-   Document the structure so later phases do not drift.

**Done when:** A clean application builds and runs with an agreed,
documented folder structure.

### Phase 2 -- Trading dashboard UI

-   Build the dashboard shell: navigation, layout and theme.
-   Build the planned screens with realistic placeholder data:
    market overview, watchlist, live price, account summary, charts,
    strategies and trading views.
-   Add instrument and timeframe selectors.
-   Add loading, empty and error states.
-   Make the layout responsive and the components accessible.

**Done when:** All planned screens render with realistic placeholder data
and no dependency on the broker.

### Phase 3 -- Sahi authentication

-   Verify the current Sahi authentication documentation.
-   Configure server-only environment variables.
-   Create a server-side Sahi API client.
-   Obtain and track the access token, and handle refresh or
    re-authentication.
-   Add safe logging and error handling.

**Done when:** The server can authenticate with Sahi without exposing
credentials or tokens to the browser.

### Phase 4 -- LTP and historical candle APIs

-   Implement instrument selection backed by real data.
-   Implement LTP retrieval.
-   Implement historical candle retrieval.
-   Normalize responses on the server, including price and timestamp
    units.
-   Verify intervals and the full candle range/schema.
-   Wire the dashboard screens to real data.

**Done when:** The application retrieves real LTP values and multiple real
historical candles.

### Phase 5 -- TradingView Lightweight Charts

-   Install and configure Lightweight Charts.
-   Render historical candles and volume.
-   Connect the timeframe selector and chart states.
-   Display instrument name and current LTP.

**Done when:** Selecting an instrument displays its real historical
candlestick chart.

### Phase 6 -- Persistent Node.js WebSocket service

-   Build the persistent Node.js worker.
-   Connect to Sahi WebSocket.
-   Add subscriptions, heartbeat and reconnect handling.
-   Forward normalized updates to the frontend.
-   Update LTP and the active chart candle.
-   Show connection status and stale-data warnings.

**Done when:** The chart updates live without repeatedly reloading all
historical candles.

### Phase 7 -- PostgreSQL and team authentication

-   Add team/workspace support.
-   Implement authentication and server-side authorization.
-   Add roles and permissions.
-   Store strategies, settings, orders and audit records.
-   Decide shared versus per-user broker connections.

**Done when:** Team members can sign in and see only what their role
permits, with data persisted in PostgreSQL.

### Phase 8 -- Strategy engine

-   Implement the agreed strategy rules.
-   Add indicator calculation, signal generation and logs.
-   Add risk checks and duplicate-order prevention.
-   Record decisions and execution results.

**Done when:** The engine generates signals from live market data and
records each decision without placing orders.

### Phase 9 -- Paper trading

-   Implement simulated orders, positions, P&L and trade history.
-   Use the selected market-data source.
-   Clearly label simulated orders and results.
-   Keep paper execution on a code path that cannot reach live endpoints.

**Done when:** Strategies can trade in paper mode with accurate simulated
results and no live broker orders.

### Phase 10 -- Live trading

-   Implement order validation and submission.
-   Handle broker updates, failures and partial fills.
-   Reconcile orders and positions with broker-confirmed state.
-   Add live-mode confirmation, emergency stop and authorization.
-   Test using any safe broker-supported testing process available.

**Done when:** Authorized users can place live orders safely, with
reconciliation, safeguards and audit logs in place.

### Phase 11 -- Deployment

-   Deploy Next.js separately from the persistent worker.
-   Configure managed PostgreSQL.
-   Set up HTTPS and production secrets.
-   Add health checks, logs, monitoring and backups.
-   Test reconnect and restart behaviour.

**Done when:** The web app, worker and database run reliably in
production with monitoring and backups.

## 12. Environment variables

Illustrative names; align them with the final implementation:

``` env
DATABASE_URL=

SAHI_API_KEY=
SAHI_API_SECRET=
SAHI_ACCESS_TOKEN=

SAHI_API_BASE_URL=
SAHI_AUTH_BASE_URL=
SAHI_WEBSOCKET_URL=

APP_URL=
AUTH_SECRET=
```

Security rules: - Never prefix private broker credentials with
`NEXT_PUBLIC_`. - Never commit `.env.local` or production secrets to
Git. - Do not share tokens, API secrets or TOTP values in screenshots,
chat or logs. - Revoke or regenerate credentials if they have been
exposed. - Use separate development and production credentials where
supported.

## 13. Affordable deployment approach

For an initial team deployment, use three components:

1.  **Next.js web application:** a suitable frontend hosting platform.
2.  **Node.js worker:** a low-cost container host or VPS that supports
    persistent processes and WebSocket connections.
3.  **PostgreSQL:** a small managed database with backups and secure
    connections.

A free frontend tier may work for a prototype, but do not assume it can
run a persistent WebSocket worker continuously. Free database tiers may
have sleep, storage, connection or usage limits. Check current provider
pricing and terms before choosing.

For live trading, prioritize reliability, monitoring and recovery over a
nominally free plan.

## 14. Reliability and monitoring

-   Monitor REST and WebSocket connection status.
-   Reconnect safely after network interruptions.
-   Detect stale market data and show a warning.
-   Do not trigger strategy orders from stale or invalid data.
-   Handle rate limits and temporary broker failures.
-   Redact credentials and tokens from logs.
-   Record order requests, responses and state transitions.
-   Add health checks for the web app, worker and database.
-   Back up persistent application data.
-   Show broker and market-data connection status in the UI.

## 15. Current progress

Based on the tests completed so far:

  -----------------------------------------------------------------------
  Item                                Status
  ----------------------------------- -----------------------------------
  Next.js project setup               Done (structure documented)

  Trading dashboard UI                Done (mock data only)

  Sahi authentication                 Tested successfully; secure
                                      integration not started

  LTP endpoint                        Tested successfully

  Historical 3-minute candle response Received; full range/schema still
                                      to validate

  Multiple-candle chart               Not started

  Lightweight Charts integration      Not started

  Sahi WebSocket integration          Not started

  Persistent Node.js worker           Not started

  Database integration                Not started

  Team authentication and roles       Not started

  Strategy engine                     Not started

  Paper trading                       Not started

  Live order execution                Not started

  Production deployment               Not started
  -----------------------------------------------------------------------

Update this table as development progresses.

## 16. Decisions to confirm

1.  Are the two trading modes paper trading and live trading?
2.  Will the team share one Sahi account, or will each user connect
    their own account?
3.  What exact entry, exit, indicator and risk rules should the strategy
    engine use?
4.  Which exchanges, instruments and candle intervals are required
    first?
5.  Which roles are allowed to place live orders?
6.  What market-data storage, caching and redistribution does Sahi
    permit?
7.  What is the monthly deployment budget and expected number of
    concurrent users?

## 17. Immediate next steps

Phases 1–2 (fresh Next.js setup and the trading dashboard UI) are complete.
Continue with the corrected phase order:

1.  Add secure server-side Sahi authentication (Phase 3).
2.  Connect the LTP and historical candle APIs for instrument `12027`
    (Phase 4).
3.  Render the candles using Lightweight Charts (Phase 5).
4.  Add the persistent Node.js WebSocket service for live updates (Phase 6).
5.  Add PostgreSQL and team authentication (Phase 7).
6.  Build the strategy engine (Phase 8), then paper trading (Phase 9).
7.  Implement live trading (Phase 10) and deploy the application (Phase 11).

**Next milestone:** The dashboard displays real historical candlestick data
from Sahi for the selected instrument, replacing the current mock previews.
