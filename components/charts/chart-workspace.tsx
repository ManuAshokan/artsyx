"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Info, Radio, SearchX, TriangleAlert, WifiOff } from "lucide-react";
import { MockCandlestickChart } from "@/components/charts/mock-candlestick-chart";
import { PriceChange } from "@/components/market/price-change";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Label } from "@/components/ui/input";
import { Segmented, type SegmentedOption } from "@/components/ui/segmented";
import { Select } from "@/components/ui/select";
import {
  formatPrice,
  formatSignedPercent,
  formatVolume,
} from "@/lib/format";
import {
  INSTRUMENTS,
  TIMEFRAMES,
  generateCandles,
  getChange,
  getInstrument,
  getInstrumentById,
  getWatchlist,
} from "@/lib/mock/market";
import type { Timeframe } from "@/types/trading";
import { cn } from "@/lib/utils";

const TIMEFRAME_OPTIONS: SegmentedOption<Timeframe>[] = TIMEFRAMES.map((item) => ({
  value: item.value,
  label: item.label,
}));

export function ChartWorkspace() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const paramSymbol = searchParams.get("symbol");
  const paramInstrument = paramSymbol ? getInstrument(paramSymbol) : undefined;
  const invalidSymbol = paramSymbol !== null && !paramInstrument;

  const [selection, setSelection] = useState<{
    param: string | null;
    id: number;
  } | null>(null);
  const [timeframe, setTimeframe] = useState<Timeframe>("3m");

  const selectedId =
    selection && selection.param === paramSymbol
      ? selection.id
      : (paramInstrument?.id ?? 12027);
  const instrument = getInstrumentById(selectedId) ?? INSTRUMENTS[0];

  const candles = useMemo(
    () => generateCandles(selectedId, timeframe, 96),
    [selectedId, timeframe],
  );
  const lastCandle = candles[candles.length - 1];
  const change = getChange(instrument);
  const timeframeLabel =
    TIMEFRAMES.find((item) => item.value === timeframe)?.label ?? timeframe;

  function selectInstrument(id: number) {
    setSelection({ param: paramSymbol, id });
  }

  if (invalidSymbol) {
    return (
      <Card>
        <EmptyState
          icon={SearchX}
          title="Instrument not found"
          description={`No instrument matches “${paramSymbol}”. Pick an instrument from the chart workspace instead.`}
          action={
            <button
              type="button"
              className={buttonVariants({ variant: "primary", size: "sm" })}
              onClick={() => router.replace("/charts")}
            >
              Reset to default
            </button>
          }
        />
      </Card>
    );
  }

  const details = [
    { label: "Open", value: formatPrice(instrument.open) },
    { label: "High", value: formatPrice(instrument.high) },
    { label: "Low", value: formatPrice(instrument.low) },
    { label: "Prev close", value: formatPrice(instrument.prevClose) },
    { label: "Volume", value: formatVolume(instrument.volume) },
    { label: "Instrument ID", value: `${instrument.id} (placeholder)` },
  ];

  return (
    <div className="space-y-5">
      <Card>
        <CardContent className="flex flex-col gap-4 p-4 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between sm:p-5">
          <div className="w-full sm:max-w-xs">
            <Label htmlFor="instrument-select">Instrument</Label>
            <Select
              id="instrument-select"
              value={selectedId}
              onChange={(event) => selectInstrument(Number(event.target.value))}
            >
              {INSTRUMENTS.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.symbol} · {item.name}
                </option>
              ))}
            </Select>
          </div>
          <div>
            <span className="mb-1.5 block text-[11px] font-medium uppercase tracking-wider text-muted">
              Timeframe
            </span>
            <Segmented
              options={TIMEFRAME_OPTIONS}
              value={timeframe}
              onChange={setTimeframe}
              ariaLabel="Chart timeframe"
            />
          </div>
          <Link
            href="/trading/paper"
            className={buttonVariants({ variant: "secondary", size: "sm" })}
          >
            Paper trade {instrument.symbol}
          </Link>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Card className="min-w-0 xl:col-span-2">
          <CardHeader>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <CardTitle className="text-base">{instrument.symbol}</CardTitle>
                <Badge variant="outline">{instrument.exchange}</Badge>
                <Badge variant="neutral">{instrument.sector}</Badge>
              </div>
              <p className="mt-1 text-xs text-muted">{instrument.name}</p>
            </div>
            <div className="flex flex-col items-start gap-1 sm:items-end">
              <p className="text-xl font-semibold tracking-tight tabular-nums text-zinc-50">
                ₹{formatPrice(instrument.ltp)}
              </p>
              <PriceChange
                change={change.change}
                changePercent={change.changePercent}
              />
            </div>
          </CardHeader>
          <CardContent className="pt-3 sm:pt-4">
            <div className="mb-2 flex flex-col gap-1.5 text-[11px] tabular-nums text-muted sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4 sm:gap-y-1">
              <span className="font-medium text-amber-300/90">
                {timeframeLabel} · 96 candles · simulated
              </span>
              <div className="grid grid-cols-2 gap-x-4 gap-y-1 sm:flex sm:flex-wrap sm:items-center sm:gap-x-4">
                <span>
                  O <span className="text-zinc-200">{formatPrice(lastCandle.open)}</span>
                </span>
                <span>
                  H <span className="text-zinc-200">{formatPrice(lastCandle.high)}</span>
                </span>
                <span>
                  L <span className="text-zinc-200">{formatPrice(lastCandle.low)}</span>
                </span>
                <span>
                  C <span className="text-zinc-200">{formatPrice(lastCandle.close)}</span>
                </span>
              </div>
            </div>
            <MockCandlestickChart candles={candles} timeframe={timeframe} />
          </CardContent>
          <CardFooter className="text-[11px] leading-relaxed text-muted">
            <Info className="h-3.5 w-3.5 shrink-0 text-amber-300" aria-hidden />
            <span>
              Preview rendered from deterministic mock data. Real Sahi historical candles
              arrive in Phase 4 and TradingView Lightweight Charts is integrated in Phase 5.
            </span>
          </CardFooter>
        </Card>

        <div className="min-w-0 space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface-2/70 text-amber-300">
                  <WifiOff className="h-4 w-4" aria-hidden />
                </span>
                <div>
                  <CardTitle>Live market data</CardTitle>
                  <CardDescription>Sahi WebSocket stream</CardDescription>
                </div>
              </div>
              <Badge variant="warning">Offline</Badge>
            </CardHeader>
            <CardContent className="space-y-3 pt-3">
              <div className="flex items-start gap-2.5 rounded-lg border border-amber-400/20 bg-amber-400/[0.06] p-3 text-[11px] leading-relaxed text-amber-200/90">
                <TriangleAlert className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
                <p>
                  No live feed is connected. Live LTP and active-candle updates are
                  delivered by the persistent WebSocket service in Phase 6.
                </p>
              </div>
              <dl className="space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <dt className="text-muted">Feed status</dt>
                  <dd className="flex items-center gap-1.5 font-medium text-amber-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-400" aria-hidden />
                    Offline
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-muted">Last update</dt>
                  <dd className="font-medium text-zinc-300">Never</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-muted">Subscription</dt>
                  <dd className="font-medium text-zinc-300">Inactive</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-muted">Candle updates</dt>
                  <dd className="font-medium text-zinc-300">Phase 6</dd>
                </div>
              </dl>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div>
                <CardTitle>Instrument details</CardTitle>
                <CardDescription>Mock quote snapshot</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-x-4 gap-y-3 pt-3">
              {details.map((item) => (
                <div key={item.label}>
                  <p className="text-[10px] font-medium uppercase tracking-wider text-muted">
                    {item.label}
                  </p>
                  <p className="mt-0.5 text-xs font-medium tabular-nums text-zinc-200">
                    {item.value}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div>
                <CardTitle>Quick switch</CardTitle>
                <CardDescription>Select another tracked instrument</CardDescription>
              </div>
              <Radio className="h-4 w-4 text-muted" aria-hidden />
            </CardHeader>
            <CardContent className="space-y-1 pt-3">
              {getWatchlist()
                .slice(0, 6)
                .map((item) => {
                  const itemChange = getChange(item);
                  const active = item.id === selectedId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => selectInstrument(item.id)}
                      aria-pressed={active}
                      className={cn(
                        "flex w-full items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-left text-xs transition-colors",
                        active
                          ? "bg-indigo-500/10 ring-1 ring-inset ring-indigo-400/25"
                          : "hover:bg-white/[0.04]",
                      )}
                    >
                      <span>
                        <span
                          className={cn(
                            "block font-medium",
                            active ? "text-indigo-200" : "text-zinc-200",
                          )}
                        >
                          {item.symbol}
                        </span>
                        <span className="block text-[10px] text-muted">{item.name}</span>
                      </span>
                      <span className="text-right tabular-nums">
                        <span className="block font-medium text-zinc-100">
                          {formatPrice(item.ltp)}
                        </span>
                        <span
                          className={cn(
                            "block text-[10px] font-medium",
                            itemChange.direction === "up"
                              ? "text-up"
                              : itemChange.direction === "down"
                                ? "text-down"
                                : "text-muted",
                          )}
                        >
                          {formatSignedPercent(itemChange.changePercent)}
                        </span>
                      </span>
                    </button>
                  );
                })}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
