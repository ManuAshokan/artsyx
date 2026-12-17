/**
 * Demo/live environment switch.
 *
 * The current build only ships a demo market-data provider. Sahi credentials and
 * broker calls remain server-side and are intentionally not part of this switch.
 */
export type TradingEnvironment = "demo" | "live";

export const TRADING_MODE: TradingEnvironment =
  process.env.NEXT_PUBLIC_TRADING_MODE === "live" ? "live" : "demo";

export const IS_DEMO_MODE = TRADING_MODE === "demo";

export const DEMO_MODE_LABEL = "DEMO MODE";

export const DEMO_MARKET_SOURCE = "Simulated demo feed";

/** How often the demo market stream publishes a new tick. */
export const DEMO_TICK_INTERVAL_MS = 3_500;
