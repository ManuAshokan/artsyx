import type { Candle, Timeframe } from "@/types/trading";
import type {
  MarketDataProvider,
  MarketQuote,
  MarketSnapshot,
} from "@/types/market";
import { TRADING_MODE } from "@/lib/config/trading-mode";
import {
  INSTRUMENTS,
  WATCHLIST_SYMBOLS,
  generateCandles,
  getInitialMarketSnapshot,
  getSparkline,
} from "./mock-data";
import { MockMarketStream } from "./mock-stream";

type CreateProviderOptions = {
  initialSnapshot?: MarketSnapshot;
  intervalMs?: number;
};

/**
 * Demo provider backed by a local simulated stream.
 *
 * Phase 4 can add `SahiRestMarketDataProvider` and
 * `SahiWebSocketMarketDataProvider` implementing the same `MarketDataProvider`
 * interface, then switch the factory below. Dashboard components stay unchanged.
 */
export class MockMarketDataProvider implements MarketDataProvider {
  readonly id = "demo-mock";
  readonly mode = "demo" as const;
  private readonly stream: MockMarketStream;

  constructor({ initialSnapshot, intervalMs }: CreateProviderOptions = {}) {
    this.stream = new MockMarketStream({ initialSnapshot, intervalMs });
  }

  getSnapshot(): MarketSnapshot {
    return this.stream.getSnapshot();
  }

  getInstruments() {
    return INSTRUMENTS;
  }

  getQuote(symbolOrId: string | number): MarketQuote | undefined {
    const quotes = this.stream.getSnapshot().quotes;
    if (typeof symbolOrId === "number") {
      return quotes.find((quote) => quote.id === symbolOrId);
    }
    const numeric = Number(symbolOrId);
    if (Number.isFinite(numeric)) {
      return quotes.find((quote) => quote.id === numeric);
    }
    const symbol = symbolOrId.toUpperCase();
    return quotes.find((quote) => quote.symbol.toUpperCase() === symbol);
  }

  getWatchlist(): MarketQuote[] {
    const quotes = this.stream.getSnapshot().quotes;
    return WATCHLIST_SYMBOLS.map((symbol) =>
      quotes.find((quote) => quote.symbol === symbol),
    ).filter((quote): quote is MarketQuote => Boolean(quote));
  }

  getIndices(): MarketQuote[] {
    return this.stream.getSnapshot().quotes.filter((quote) => quote.kind === "index");
  }

  getCandles(instrumentId: number, timeframe: Timeframe, count = 96): Candle[] {
    const quote = this.getQuote(instrumentId);
    return generateCandles(instrumentId, timeframe, count, quote?.ltp);
  }

  getSparkline(instrumentId: number, points = 24): number[] {
    const quote = this.getQuote(instrumentId);
    return getSparkline(instrumentId, points, quote?.ltp);
  }

  subscribe(listener: (snapshot: MarketSnapshot) => void) {
    return this.stream.subscribe(listener);
  }

  start() {
    this.stream.start();
  }

  stop() {
    this.stream.stop();
  }
}

/**
 * Single entry point for market data.
 *
 * Demo mode is the only implemented source today. When Sahi integration lands,
 * return a REST/WebSocket-backed provider here; no dashboard component needs to
 * change because they all consume the `MarketDataProvider` contract.
 */
export function createMarketDataProvider(
  options: CreateProviderOptions = {},
): MarketDataProvider {
  if (TRADING_MODE === "live") {
    // Keep the app usable while the live provider is not implemented.
    console.warn(
      "[market-data] Live Sahi provider is not implemented yet; using the demo provider.",
    );
  }
  return new MockMarketDataProvider({
    initialSnapshot: options.initialSnapshot ?? getInitialMarketSnapshot(),
    intervalMs: options.intervalMs,
  });
}
