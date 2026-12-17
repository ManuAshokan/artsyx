/**
 * Backward-compatible re-export.
 *
 * Market data now lives in `lib/market-data/mock-data.ts` and is served to the
 * UI through the `MarketDataProvider` contract in `lib/market-data/market-provider.ts`.
 */
export * from "@/lib/market-data/mock-data";
