"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { createMarketDataProvider } from "@/lib/market-data/market-provider";
import type {
  MarketDataProvider as MarketDataProviderContract,
  MarketQuote,
  MarketSnapshot,
} from "@/types/market";
import type { Candle, Instrument, Timeframe } from "@/types/trading";

type MarketDataContextValue = {
  snapshot: MarketSnapshot;
  quotes: MarketQuote[];
  indices: MarketQuote[];
  watchlist: MarketQuote[];
  instruments: Instrument[];
  getQuote: (symbolOrId: string | number) => MarketQuote | undefined;
  getCandles: (
    instrumentId: number,
    timeframe: Timeframe,
    count?: number,
  ) => Candle[];
  getSparkline: (instrumentId: number, points?: number) => number[];
  isDemo: boolean;
};

const MarketDataContext = createContext<MarketDataContextValue | null>(null);

/**
 * Client-side bridge between the market-data provider and the dashboard UI.
 *
 * The server supplies a deterministic initial snapshot for SSR/hydration. On
 * mount, the provider starts streaming ticks and every subscribed widget
 * re-renders without knowing whether the source is demo or Sahi.
 */
export function MarketDataProvider({
  initialSnapshot,
  children,
}: {
  initialSnapshot: MarketSnapshot;
  children: React.ReactNode;
}) {
  const [provider] = useState<MarketDataProviderContract>(() =>
    createMarketDataProvider({ initialSnapshot }),
  );
  const [snapshot, setSnapshot] = useState<MarketSnapshot>(initialSnapshot);

  useEffect(() => {
    const unsubscribe = provider.subscribe(setSnapshot);
    provider.start();

    const handleVisibility = () => {
      if (document.hidden) provider.stop();
      else provider.start();
    };
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
      unsubscribe();
      provider.stop();
    };
  }, [provider]);

  const value = useMemo<MarketDataContextValue>(
    () => ({
      snapshot,
      quotes: snapshot.quotes,
      indices: provider.getIndices(),
      watchlist: provider.getWatchlist(),
      instruments: provider.getInstruments(),
      getQuote: (symbolOrId) => provider.getQuote(symbolOrId),
      getCandles: (instrumentId, timeframe, count) =>
        provider.getCandles(instrumentId, timeframe, count),
      getSparkline: (instrumentId, points) =>
        provider.getSparkline(instrumentId, points),
      isDemo: snapshot.mode === "demo",
    }),
    [snapshot, provider],
  );

  return (
    <MarketDataContext.Provider value={value}>{children}</MarketDataContext.Provider>
  );
}

export function useMarketData() {
  const context = useContext(MarketDataContext);
  if (!context) {
    throw new Error("useMarketData must be used inside MarketDataProvider.");
  }
  return context;
}
