import type { Order, Position, Trade } from "@/types/trading";
import type { MarketQuote } from "@/types/market";
import { MOCK_NOW, getInstrumentBySymbol } from "@/lib/market-data/mock-data";

export const PAPER_ACCOUNT = {
  startingCapital: 1_000_000,
  availableCash: 786_440.2,
  usedMargin: 498_210.2,
} as const;

export const POSITIONS: Position[] = [
  {
    symbol: "RELIANCE",
    qty: 200,
    avgPrice: 1244.2,
    ltp: 1269.4,
    mode: "PAPER",
    product: "MIS",
  },
  {
    symbol: "HDFCBANK",
    qty: 80,
    avgPrice: 1762.4,
    ltp: 1742.6,
    mode: "PAPER",
    product: "MIS",
  },
  {
    symbol: "TCS",
    qty: 25,
    avgPrice: 4098.1,
    ltp: 4128.75,
    mode: "PAPER",
    product: "CNC",
  },
  {
    symbol: "ICICIBANK",
    qty: 150,
    avgPrice: 1322.5,
    ltp: 1344.85,
    mode: "PAPER",
    product: "MIS",
  },
  {
    symbol: "INFY",
    qty: 60,
    avgPrice: 1899.8,
    ltp: 1886.2,
    mode: "PAPER",
    product: "CNC",
  },
  {
    symbol: "TATAMOTORS",
    qty: 200,
    avgPrice: 779.4,
    ltp: 785.25,
    mode: "PAPER",
    product: "MIS",
  },
];

export const ORDERS: Order[] = [
  {
    id: "ORD-261217-001",
    placedAt: MOCK_NOW - 25 * 60,
    symbol: "RELIANCE",
    side: "BUY",
    type: "LIMIT",
    qty: 200,
    filledQty: 200,
    price: 1244.2,
    status: "FILLED",
    mode: "PAPER",
    source: "strategy",
    strategy: "Opening Range Breakout",
  },
  {
    id: "ORD-261217-002",
    placedAt: MOCK_NOW - 18 * 60,
    symbol: "ICICIBANK",
    side: "BUY",
    type: "MARKET",
    qty: 150,
    filledQty: 150,
    price: 1322.5,
    status: "FILLED",
    mode: "PAPER",
    source: "manual",
  },
  {
    id: "ORD-261217-003",
    placedAt: MOCK_NOW - 9 * 60,
    symbol: "TATAMOTORS",
    side: "BUY",
    type: "LIMIT",
    qty: 200,
    filledQty: 200,
    price: 779.4,
    status: "FILLED",
    mode: "PAPER",
    source: "strategy",
    strategy: "VWAP Mean Reversion",
  },
  {
    id: "ORD-261217-004",
    placedAt: MOCK_NOW - 3 * 60,
    symbol: "RELIANCE",
    side: "SELL",
    type: "LIMIT",
    qty: 50,
    filledQty: 0,
    price: 1284.0,
    status: "OPEN",
    mode: "PAPER",
    source: "manual",
  },
  {
    id: "ORD-261217-005",
    placedAt: MOCK_NOW - 45 * 60,
    symbol: "LT",
    side: "SELL",
    type: "MARKET",
    qty: 40,
    filledQty: 40,
    price: 3761.1,
    status: "FILLED",
    mode: "PAPER",
    source: "strategy",
    strategy: "EMA Crossover (3m)",
  },
  {
    id: "ORD-261217-006",
    placedAt: MOCK_NOW - 2 * 60,
    symbol: "MARUTI",
    side: "BUY",
    type: "LIMIT",
    qty: 10,
    filledQty: 4,
    price: 12118.0,
    status: "PARTIAL",
    mode: "PAPER",
    source: "strategy",
    strategy: "Liquidity Sweep Reversal",
  },
  {
    id: "ORD-261217-007",
    placedAt: MOCK_NOW - 70 * 60,
    symbol: "AXISBANK",
    side: "BUY",
    type: "LIMIT",
    qty: 100,
    filledQty: 0,
    price: 1138.0,
    status: "CANCELLED",
    mode: "PAPER",
    source: "manual",
  },
  {
    id: "ORD-261217-008",
    placedAt: MOCK_NOW - 55 * 60,
    symbol: "BHARTIARTL",
    side: "SELL",
    type: "LIMIT",
    qty: 80,
    filledQty: 80,
    price: 1652.4,
    status: "FILLED",
    mode: "PAPER",
    source: "manual",
  },
];

export const TRADES: Trade[] = [
  {
    id: "TRD-261217-001",
    executedAt: MOCK_NOW - 80 * 60,
    symbol: "SBIN",
    side: "BUY",
    qty: 100,
    price: 832.4,
    mode: "PAPER",
    pnl: null,
    strategy: "Opening Range Breakout",
  },
  {
    id: "TRD-261217-002",
    executedAt: MOCK_NOW - 65 * 60,
    symbol: "SBIN",
    side: "SELL",
    qty: 100,
    price: 839.1,
    mode: "PAPER",
    pnl: 670,
    strategy: "Opening Range Breakout",
  },
  {
    id: "TRD-261217-003",
    executedAt: MOCK_NOW - 50 * 60,
    symbol: "LT",
    side: "BUY",
    qty: 40,
    price: 3730.1,
    mode: "PAPER",
    pnl: null,
    strategy: "EMA Crossover (3m)",
  },
  {
    id: "TRD-261217-004",
    executedAt: MOCK_NOW - 45 * 60,
    symbol: "LT",
    side: "SELL",
    qty: 40,
    price: 3761.1,
    mode: "PAPER",
    pnl: 1240,
    strategy: "EMA Crossover (3m)",
  },
  {
    id: "TRD-261217-005",
    executedAt: MOCK_NOW - 25 * 60,
    symbol: "RELIANCE",
    side: "BUY",
    qty: 200,
    price: 1244.2,
    mode: "PAPER",
    pnl: null,
    strategy: "Opening Range Breakout",
  },
  {
    id: "TRD-261217-006",
    executedAt: MOCK_NOW - 18 * 60,
    symbol: "ICICIBANK",
    side: "BUY",
    qty: 150,
    price: 1322.5,
    mode: "PAPER",
    pnl: null,
  },
  {
    id: "TRD-261217-007",
    executedAt: MOCK_NOW - 9 * 60,
    symbol: "TATAMOTORS",
    side: "BUY",
    qty: 200,
    price: 779.4,
    mode: "PAPER",
    pnl: null,
    strategy: "VWAP Mean Reversion",
  },
];

export function getPositionMetrics(position: Position) {
  const invested = position.qty * position.avgPrice;
  const current = position.qty * position.ltp;
  const pnl = current - invested;
  const pnlPercent = invested === 0 ? 0 : (pnl / invested) * 100;
  return { invested, current, pnl, pnlPercent };
}

/** Mark stored paper positions to the latest quotes from the market provider. */
export function applyMarketQuotes(
  positions: readonly Position[],
  quotes: readonly MarketQuote[],
): Position[] {
  if (quotes.length === 0) return [...positions];
  const ltpBySymbol = new Map(quotes.map((quote) => [quote.symbol, quote.ltp]));
  return positions.map((position) => {
    const ltp = ltpBySymbol.get(position.symbol);
    return ltp === undefined ? { ...position } : { ...position, ltp };
  });
}

export function getPositionsSummary(positions: readonly Position[] = POSITIONS) {
  return positions.reduce(
    (acc, position) => {
      const metrics = getPositionMetrics(position);
      acc.invested += metrics.invested;
      acc.current += metrics.current;
      acc.pnl += metrics.pnl;
      return acc;
    },
    { invested: 0, current: 0, pnl: 0 },
  );
}

export function getRealisedPnl() {
  return TRADES.reduce((sum, trade) => sum + (trade.pnl ?? 0), 0);
}

export function getAccountSummary(quotes?: readonly MarketQuote[]) {
  const livePositions = quotes?.length
    ? applyMarketQuotes(POSITIONS, quotes)
    : POSITIONS;
  const positions = getPositionsSummary(livePositions);
  const unrealisedPnl = positions.pnl;
  const realisedPnl = getRealisedPnl();
  const totalEquity = PAPER_ACCOUNT.availableCash + PAPER_ACCOUNT.usedMargin;
  return {
    totalEquity,
    availableCash: PAPER_ACCOUNT.availableCash,
    usedMargin: PAPER_ACCOUNT.usedMargin,
    marginUtilisation:
      totalEquity === 0 ? 0 : (PAPER_ACCOUNT.usedMargin / totalEquity) * 100,
    unrealisedPnl,
    realisedPnl,
    dayPnl: unrealisedPnl + realisedPnl,
    investedValue: positions.invested,
    currentValue: positions.current,
    openPositions: livePositions.length,
  };
}

export function getInstrumentName(symbol: string) {
  return getInstrumentBySymbol(symbol)?.name ?? symbol;
}
