export type Timeframe = "1m" | "3m" | "5m" | "15m" | "30m" | "1h" | "1d";

export type InstrumentKind = "equity" | "index";

export type Side = "BUY" | "SELL";

export type OrderType = "MARKET" | "LIMIT" | "SL";

export type OrderStatus =
  | "OPEN"
  | "PARTIAL"
  | "FILLED"
  | "REJECTED"
  | "CANCELLED";

export type TradingMode = "PAPER" | "LIVE";

export type StrategyStatus = "running" | "paused" | "draft" | "error";

export type StrategyMode = "PAPER" | "LIVE" | "BACKTEST";

export type SignalStatus =
  | "triggered"
  | "ignored"
  | "expired"
  | "risk-rejected";

export type LogLevel = "info" | "signal" | "warn" | "error";

export type TeamRole = "Owner" | "Trader" | "Viewer";

export type Candle = {
  /** Unix timestamp in seconds (chart-ready). */
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
};

export type Instrument = {
  /** Sahi instrument id. Placeholder mapping until Phase 4. */
  id: number;
  symbol: string;
  name: string;
  exchange: string;
  kind: InstrumentKind;
  sector: string;
  ltp: number;
  prevClose: number;
  open: number;
  high: number;
  low: number;
  volume: number;
};

export type Order = {
  id: string;
  placedAt: number;
  symbol: string;
  side: Side;
  type: OrderType;
  qty: number;
  filledQty: number;
  price: number;
  status: OrderStatus;
  mode: TradingMode;
  source: "manual" | "strategy";
  strategy?: string;
};

export type Position = {
  symbol: string;
  qty: number;
  avgPrice: number;
  ltp: number;
  mode: TradingMode;
  product: "MIS" | "CNC";
};

export type Trade = {
  id: string;
  executedAt: number;
  symbol: string;
  side: Side;
  qty: number;
  price: number;
  mode: TradingMode;
  /** Realised P&L when this trade closes a position; null for opening legs. */
  pnl: number | null;
  strategy?: string;
};

export type Strategy = {
  id: string;
  name: string;
  description: string;
  symbol: string;
  instrumentId: number;
  timeframe: Timeframe;
  status: StrategyStatus;
  mode: StrategyMode;
  pnlToday: number;
  winRate: number;
  tradesToday: number;
  entryRule: string;
  exitRule: string;
  stopLoss: string;
  target: string;
  qty: number;
  updatedAt: number;
  lastError?: string;
};

export type Signal = {
  id: string;
  time: number;
  strategy: string;
  symbol: string;
  side: Side;
  price: number;
  status: SignalStatus;
  reason: string;
};

export type ExecutionLog = {
  id: string;
  time: number;
  level: LogLevel;
  strategy: string;
  message: string;
};

export type TeamMember = {
  id: string;
  name: string;
  email: string;
  role: TeamRole;
  status: "active" | "invited" | "suspended";
  lastActive: number | null;
};

export type Permission = {
  label: string;
  roles: Record<TeamRole, boolean>;
};
