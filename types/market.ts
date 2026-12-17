import type { Candle, Instrument, Timeframe } from "./trading";

/** The source of market data. `live` will be backed by Sahi in a later phase. */
export type MarketDataMode = "demo" | "live";

export type MarketStreamStatus =
  | "idle"
  | "connecting"
  | "live"
  | "offline"
  | "error";

export type MarketDirection = "up" | "down" | "flat";

/**
 * A normalized quote. Dashboard components only ever consume this shape, so a
 * Sahi REST/WebSocket provider can replace the mock provider without UI changes.
 */
export type MarketQuote = Instrument & {
  change: number;
  changePercent: number;
  direction: MarketDirection;
  updatedAt: number;
};

export type MarketSnapshot = {
  mode: MarketDataMode;
  source: string;
  status: MarketStreamStatus;
  /** Monotonically increasing tick counter, useful for memo dependencies. */
  sequence: number;
  updatedAt: number;
  quotes: MarketQuote[];
};

export type MarketDataListener = (snapshot: MarketSnapshot) => void;

/**
 * Provider contract shared by the demo stream and future Sahi implementations.
 *
 * Later phases can add:
 *  - `SahiRestMarketDataProvider` for snapshots and historical candles.
 *  - `SahiWebSocketMarketDataProvider` for streaming LTP/candle updates.
 *
 * The UI subscribes to this interface, not to any mock module.
 */
export interface MarketDataProvider {
  readonly id: string;
  readonly mode: MarketDataMode;
  getSnapshot(): MarketSnapshot;
  getInstruments(): Instrument[];
  getQuote(symbolOrId: string | number): MarketQuote | undefined;
  getWatchlist(): MarketQuote[];
  getIndices(): MarketQuote[];
  getCandles(instrumentId: number, timeframe: Timeframe, count?: number): Candle[];
  getSparkline(instrumentId: number, points?: number): number[];
  subscribe(listener: MarketDataListener): () => void;
  start(): void;
  stop(): void;
}
