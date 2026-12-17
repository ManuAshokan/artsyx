import type { Candle, Instrument, Timeframe } from "@/types/trading";
import type { MarketQuote, MarketSnapshot } from "@/types/market";
import { DEMO_MARKET_SOURCE } from "@/lib/config/trading-mode";

/**
 * Fixed reference time for deterministic demo data:
 * 17 Dec 2026, 09:45 IST (04:15 UTC).
 *
 * The stream advances a logical demo clock from this point so server and client
 * render the same initial markup, then live ticks update the UI after hydration.
 */
export const MOCK_NOW = 1797480900;

export const TIMEFRAME_SECONDS: Record<Timeframe, number> = {
  "1m": 60,
  "3m": 180,
  "5m": 300,
  "15m": 900,
  "30m": 1800,
  "1h": 3600,
  "1d": 86_400,
};

export const TIMEFRAMES: { value: Timeframe; label: string }[] = [
  { value: "1m", label: "1m" },
  { value: "3m", label: "3m" },
  { value: "5m", label: "5m" },
  { value: "15m", label: "15m" },
  { value: "30m", label: "30m" },
  { value: "1h", label: "1H" },
  { value: "1d", label: "1D" },
];

export const INSTRUMENTS: Instrument[] = [
  {
    id: 12027,
    symbol: "RELIANCE",
    name: "Reliance Industries",
    exchange: "NSE",
    kind: "equity",
    sector: "Energy",
    ltp: 1269.4,
    prevClose: 1258.6,
    open: 1262.1,
    high: 1274.8,
    low: 1256.3,
    volume: 8_412_300,
  },
  {
    id: 26000,
    symbol: "NIFTY 50",
    name: "Nifty 50 Index",
    exchange: "NSE",
    kind: "index",
    sector: "Index",
    ltp: 24812.35,
    prevClose: 24715.8,
    open: 24740.25,
    high: 24865.1,
    low: 24701.4,
    volume: 0,
  },
  {
    id: 26009,
    symbol: "BANKNIFTY",
    name: "Nifty Bank Index",
    exchange: "NSE",
    kind: "index",
    sector: "Index",
    ltp: 55420.1,
    prevClose: 55210.45,
    open: 55265.0,
    high: 55518.7,
    low: 55192.3,
    volume: 0,
  },
  {
    id: 26037,
    symbol: "SENSEX",
    name: "BSE Sensex",
    exchange: "BSE",
    kind: "index",
    sector: "Index",
    ltp: 81240.55,
    prevClose: 80912.2,
    open: 80980.1,
    high: 81390.4,
    low: 80912.2,
    volume: 0,
  },
  {
    id: 26025,
    symbol: "INDIAVIX",
    name: "India VIX",
    exchange: "NSE",
    kind: "index",
    sector: "Volatility",
    ltp: 13.42,
    prevClose: 13.85,
    open: 13.74,
    high: 13.9,
    low: 13.36,
    volume: 0,
  },
  {
    id: 3045,
    symbol: "HDFCBANK",
    name: "HDFC Bank",
    exchange: "NSE",
    kind: "equity",
    sector: "Banking",
    ltp: 1742.6,
    prevClose: 1731.2,
    open: 1735.5,
    high: 1750.4,
    low: 1728.1,
    volume: 5_120_400,
  },
  {
    id: 11536,
    symbol: "TCS",
    name: "Tata Consultancy Services",
    exchange: "NSE",
    kind: "equity",
    sector: "IT",
    ltp: 4128.75,
    prevClose: 4102.3,
    open: 4110.0,
    high: 4145.25,
    low: 4095.6,
    volume: 1_842_100,
  },
  {
    id: 1594,
    symbol: "INFY",
    name: "Infosys",
    exchange: "NSE",
    kind: "equity",
    sector: "IT",
    ltp: 1886.2,
    prevClose: 1894.1,
    open: 1892.0,
    high: 1898.5,
    low: 1879.3,
    volume: 2_963_800,
  },
  {
    id: 4963,
    symbol: "ICICIBANK",
    name: "ICICI Bank",
    exchange: "NSE",
    kind: "equity",
    sector: "Banking",
    ltp: 1344.85,
    prevClose: 1336.9,
    open: 1338.2,
    high: 1349.6,
    low: 1334.1,
    volume: 6_218_900,
  },
  {
    id: 1333,
    symbol: "SBIN",
    name: "State Bank of India",
    exchange: "NSE",
    kind: "equity",
    sector: "Banking",
    ltp: 842.55,
    prevClose: 836.25,
    open: 838.0,
    high: 846.7,
    low: 835.4,
    volume: 9_884_200,
  },
  {
    id: 1660,
    symbol: "ITC",
    name: "ITC",
    exchange: "NSE",
    kind: "equity",
    sector: "FMCG",
    ltp: 468.3,
    prevClose: 470.15,
    open: 470.0,
    high: 471.2,
    low: 467.1,
    volume: 7_142_600,
  },
  {
    id: 11483,
    symbol: "LT",
    name: "Larsen & Toubro",
    exchange: "NSE",
    kind: "equity",
    sector: "Infrastructure",
    ltp: 3765.9,
    prevClose: 3742.1,
    open: 3748.2,
    high: 3779.8,
    low: 3740.5,
    volume: 1_238_700,
  },
  {
    id: 5900,
    symbol: "AXISBANK",
    name: "Axis Bank",
    exchange: "NSE",
    kind: "equity",
    sector: "Banking",
    ltp: 1168.4,
    prevClose: 1161.3,
    open: 1162.8,
    high: 1173.5,
    low: 1159.6,
    volume: 4_402_100,
  },
  {
    id: 10604,
    symbol: "BHARTIARTL",
    name: "Bharti Airtel",
    exchange: "NSE",
    kind: "equity",
    sector: "Telecom",
    ltp: 1642.15,
    prevClose: 1650.7,
    open: 1649.1,
    high: 1654.3,
    low: 1637.8,
    volume: 3_098_400,
  },
  {
    id: 10999,
    symbol: "MARUTI",
    name: "Maruti Suzuki",
    exchange: "NSE",
    kind: "equity",
    sector: "Auto",
    ltp: 12140.5,
    prevClose: 12022.8,
    open: 12050.0,
    high: 12188.0,
    low: 12031.5,
    volume: 412_900,
  },
  {
    id: 3456,
    symbol: "TATAMOTORS",
    name: "Tata Motors",
    exchange: "NSE",
    kind: "equity",
    sector: "Auto",
    ltp: 785.25,
    prevClose: 789.6,
    open: 789.0,
    high: 792.4,
    low: 781.8,
    volume: 10_224_500,
  },
  {
    id: 2885,
    symbol: "SUNPHARMA",
    name: "Sun Pharmaceutical",
    exchange: "NSE",
    kind: "equity",
    sector: "Pharma",
    ltp: 1812.3,
    prevClose: 1806.4,
    open: 1807.8,
    high: 1818.9,
    low: 1803.2,
    volume: 1_506_800,
  },
  {
    id: 7229,
    symbol: "HINDUNILVR",
    name: "Hindustan Unilever",
    exchange: "NSE",
    kind: "equity",
    sector: "FMCG",
    ltp: 2368.75,
    prevClose: 2376.2,
    open: 2374.5,
    high: 2380.1,
    low: 2362.4,
    volume: 1_102_300,
  },
];

export const WATCHLIST_SYMBOLS = [
  "RELIANCE",
  "HDFCBANK",
  "TCS",
  "INFY",
  "ICICIBANK",
  "SBIN",
  "LT",
  "AXISBANK",
  "TATAMOTORS",
  "MARUTI",
];

const INSTRUMENT_BY_ID = new Map(INSTRUMENTS.map((item) => [item.id, item]));
const INSTRUMENT_BY_SYMBOL = new Map(
  INSTRUMENTS.map((item) => [item.symbol.toUpperCase(), item]),
);

export function getInstrumentById(id: number): Instrument | undefined {
  return INSTRUMENT_BY_ID.get(id);
}

export function getInstrumentBySymbol(symbol: string): Instrument | undefined {
  return INSTRUMENT_BY_SYMBOL.get(symbol.toUpperCase());
}

export function getInstrument(symbolOrId: string | number): Instrument | undefined {
  if (typeof symbolOrId === "number") return getInstrumentById(symbolOrId);
  const numeric = Number(symbolOrId);
  if (Number.isFinite(numeric)) return getInstrumentById(numeric);
  return getInstrumentBySymbol(symbolOrId);
}

export function getWatchlist(): Instrument[] {
  return WATCHLIST_SYMBOLS.map((symbol) => INSTRUMENT_BY_SYMBOL.get(symbol)).filter(
    (item): item is Instrument => Boolean(item),
  );
}

export function getMarketIndices(): Instrument[] {
  return INSTRUMENTS.filter((item) => item.kind === "index");
}

export function getChange(instrument: Pick<Instrument, "ltp" | "prevClose">) {
  const change = instrument.ltp - instrument.prevClose;
  const changePercent =
    instrument.prevClose === 0 ? 0 : (change / instrument.prevClose) * 100;
  return {
    change,
    changePercent,
    direction: change > 0 ? "up" : change < 0 ? "down" : "flat",
  } as const;
}

/** Build a normalized quote from an instrument's latest price. */
export function createQuote(
  instrument: Instrument,
  ltp = instrument.ltp,
  updatedAt = MOCK_NOW,
): MarketQuote {
  const { change, changePercent, direction } = getChange({
    ltp,
    prevClose: instrument.prevClose,
  });
  return {
    ...instrument,
    ltp,
    change,
    changePercent,
    direction,
    updatedAt,
  };
}

export function getInitialQuotes(): MarketQuote[] {
  return INSTRUMENTS.map((instrument) => createQuote(instrument));
}

/** Deterministic initial snapshot used for server rendering and hydration. */
export function getInitialMarketSnapshot(): MarketSnapshot {
  return {
    mode: "demo",
    source: DEMO_MARKET_SOURCE,
    status: "idle",
    sequence: 0,
    updatedAt: MOCK_NOW,
    quotes: getInitialQuotes(),
  };
}

function round2(value: number) {
  return Math.round(value * 100) / 100;
}

function mulberry32(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Deterministic demo OHLCV series ending at the instrument's current LTP.
 * A Sahi historical-candle provider can return the same Candle[] shape later.
 */
export function generateCandles(
  instrumentId: number,
  timeframe: Timeframe,
  count = 96,
  lastPrice?: number,
): Candle[] {
  const instrument = getInstrumentById(instrumentId) ?? INSTRUMENTS[0];
  const step = TIMEFRAME_SECONDS[timeframe];
  const rng = mulberry32(instrumentId * 7919 + step);
  const volatility =
    timeframe === "1d"
      ? 0.011
      : timeframe === "1h"
        ? 0.0055
        : timeframe === "30m"
          ? 0.004
          : timeframe === "15m"
            ? 0.003
            : timeframe === "5m"
              ? 0.002
              : 0.0014;

  const anchor = Math.floor(MOCK_NOW / step) * step;
  const closes = new Array<number>(count);
  // History stays anchored to the instrument's reference price; only the active
  // (last) candle is marked to the live quote passed in by the provider.
  let close = instrument.ltp;
  for (let i = count - 1; i >= 0; i--) {
    closes[i] = close;
    const drift = (rng() - 0.5) * 2 * volatility;
    close = close / (1 + drift);
  }

  const candles: Candle[] = [];
  const baseVolume = instrument.volume > 0 ? instrument.volume : 1_200_000;
  const volumeDivisor = timeframe === "1d" ? 1 : timeframe === "1h" ? 8 : 26;

  for (let i = 0; i < count; i++) {
    const open = round2(
      i === 0 ? closes[0] * (1 - (rng() - 0.5) * volatility) : closes[i - 1],
    );
    const closePrice = round2(closes[i]);
    const high = round2(Math.max(open, closePrice) * (1 + rng() * volatility * 0.6));
    const low = round2(Math.min(open, closePrice) * (1 - rng() * volatility * 0.6));
    const volume = Math.max(
      1,
      Math.round((baseVolume / volumeDivisor) * (0.4 + rng() * 1.2)),
    );
    candles.push({
      time: anchor - (count - 1 - i) * step,
      open,
      high,
      low,
      close: closePrice,
      volume,
    });
  }

  const last = candles[candles.length - 1];
  last.close = lastPrice ?? instrument.ltp;
  last.high = Math.max(last.high, last.open, last.close);
  last.low = Math.min(last.low, last.open, last.close);

  return candles;
}

export function getSparkline(
  instrumentId: number,
  points = 24,
  lastPrice?: number,
): number[] {
  return generateCandles(instrumentId, "15m", points, lastPrice).map(
    (candle) => candle.close,
  );
}
