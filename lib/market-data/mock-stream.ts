import type {
  MarketDataListener,
  MarketQuote,
  MarketSnapshot,
  MarketStreamStatus,
} from "@/types/market";
import { DEMO_TICK_INTERVAL_MS } from "@/lib/config/trading-mode";
import {
  MOCK_NOW,
  createQuote,
  getInitialMarketSnapshot,
  getInstrumentById,
} from "./mock-data";

type MockMarketStreamOptions = {
  initialSnapshot?: MarketSnapshot;
  intervalMs?: number;
  seed?: number;
};

function mulberry32(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

/**
 * A local, deterministic-ish random walk that behaves like a market feed.
 *
 * It emits the same `MarketSnapshot` shape a Sahi WebSocket provider will emit
 * later, so components can switch providers without knowing where ticks come
 * from. No network access or broker credentials are involved.
 */
export class MockMarketStream {
  private quotes: MarketQuote[];
  private status: MarketStreamStatus;
  private sequence: number;
  private updatedAt: number;
  private readonly source: string;
  private readonly mode: "demo" | "live";
  private readonly intervalMs: number;
  private readonly rng: () => number;
  private readonly listeners = new Set<MarketDataListener>();
  private timer: ReturnType<typeof setInterval> | null = null;

  constructor({
    initialSnapshot = getInitialMarketSnapshot(),
    intervalMs = DEMO_TICK_INTERVAL_MS,
    seed = 0x51ed270b,
  }: MockMarketStreamOptions = {}) {
    this.quotes = initialSnapshot.quotes.map((quote) => ({ ...quote }));
    this.status = initialSnapshot.status;
    this.sequence = initialSnapshot.sequence;
    this.updatedAt = initialSnapshot.updatedAt;
    this.source = initialSnapshot.source;
    this.mode = initialSnapshot.mode;
    this.intervalMs = intervalMs;
    this.rng = mulberry32(seed);
  }

  getSnapshot(): MarketSnapshot {
    return {
      mode: this.mode,
      source: this.source,
      status: this.status,
      sequence: this.sequence,
      updatedAt: this.updatedAt,
      quotes: this.quotes,
    };
  }

  subscribe(listener: MarketDataListener) {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  start() {
    if (this.timer) return;
    this.setStatus("live");
    this.timer = setInterval(() => this.tick(), this.intervalMs);
  }

  stop() {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
    this.setStatus("idle");
  }

  private tick() {
    this.sequence += 1;
    this.updatedAt += this.intervalMs / 1000;
    this.quotes = this.quotes.map((quote) => this.nextQuote(quote));
    this.emit();
  }

  private nextQuote(quote: MarketQuote): MarketQuote {
    const instrument = getInstrumentById(quote.id);
    const isIndex = (instrument?.kind ?? quote.kind) === "index";
    const tickSize = isIndex ? 0.01 : 0.05;
    const volatility = isIndex ? 0.0007 : 0.0018;
    const meanReversion =
      quote.prevClose === 0 ? 0 : ((quote.prevClose - quote.ltp) / quote.prevClose) * 0.06;
    const shock = (this.rng() - 0.5) * 2 * volatility;
    const band = isIndex ? 0.015 : 0.03;
    const next = clamp(
      quote.ltp * (1 + shock + meanReversion),
      quote.prevClose * (1 - band),
      quote.prevClose * (1 + band),
    );
    const ltp = Math.round(next / tickSize) * tickSize;
    const volume = isIndex
      ? 0
      : quote.volume +
        Math.max(
          1,
          Math.round((quote.volume || 1_000_000) * (0.0001 + this.rng() * 0.0002)),
        );

    const updated = createQuote(quote, ltp, this.updatedAt);
    return {
      ...updated,
      high: Math.max(quote.high, ltp),
      low: Math.min(quote.low, ltp),
      volume,
    };
  }

  private setStatus(status: MarketStreamStatus) {
    this.status = status;
    this.emit();
  }

  private emit() {
    const snapshot = this.getSnapshot();
    for (const listener of this.listeners) listener(snapshot);
  }
}

export { MOCK_NOW };
