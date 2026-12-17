"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Info, Radio, SearchX } from "lucide-react";
import { MockCandlestickChart } from "@/components/charts/mock-candlestick-chart";
import { PriceChange } from "@/components/market/price-change";
import { useMarketData } from "@/components/providers/market-data-provider";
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
  formatTimeSeconds,
  formatVolume,
} from "@/lib/format";
import { TIMEFRAMES } from "@/lib/market-data/mock-data";
import type { Timeframe } from "@/types/trading";
import { cn } from "@/lib/utils";

const TIMEFRAME_OPTIONS: SegmentedOption<Timeframe>[] = TIMEFRAMES.map((item) => ({
  value: item.value,
  label: item.label,
}));

export function ChartWorkspace() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    snapshot,
    instruments,
    watchlist,
    getQuote,
    getCandles,
  } = useMarketData();
  const paramSymbol = searchParams.get("symbol");
  const paramInstrument = paramSymbol ? getQuote(paramSymbol) : undefined;
  const invalidSymbol = paramSymbol !== null && !paramInstrument;

  const [selection, setSelection] = useState<{
    param: string | null;
    id: number;
  } | null>(null);
  const [timeframe, setTimeframe] = useState<Timeframe>("3m");

  const defaultId = instruments[0]?.id ?? 12027;
  const selectedId =
    selection && selection.param === paramSymbol
      ? selection.id
      : (paramInstrument?.id ?? defaultId);
  const instrument = getQuote(selectedId) ?? snapshot.quotes[0];

  const candles = useMemo(
    () => getCandles(selectedId, timeframe, 96),
    [getCandles, selectedId, timeframe],
  );
  const lastCandle = candles[candles.length - 1];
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

  if (!instrument || !lastCandle) return null;

  const { change, changePercent } = instrument;
  const details = [
    { label: "Open", value: formatPrice(instrument.open) },
    { label: "High", value: formatPrice(instrument.high) },
    { label: "Low", value: formatPrice(instrument.low) },
    { label: "Prev close", value: formatPrice(instrument.prevClose) },
    { label: "Volume", value: formatVolume(instrument.volume) },
    { label: "Instrument ID", value: `${instrument.id} (placeholder)` },
  ];
  const feedLive = snapshot.status === "live";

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
              {instruments.map((item) => (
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
              <PriceChange change={change} changePercent={changePercent} />
            </div>
          </CardHeader>
          <CardContent className="pt-3 sm:pt-4">
            <div className="mb-2 flex flex-col gap-1.5 text-[11px] tabular-nums text-muted sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4 sm:gap-y-1">
              <span className="font-medium text-amber-300/90">
                {timeframeLabel} · {candles.length} candles · demo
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
              Preview rendered from the demo market-data provider. The same component
              consumes normalized Sahi candles once the live provider is enabled.
            </span>
          </CardFooter>
        </Card>

        <div className="min-w-0 space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface-2/70 text-amber-300">
                  <Radio className="h-4 w-4" aria-hidden />
                </span>
                <div>
                  <CardTitle>Simulated market feed</CardTitle>
                  <CardDescription>Demo stream · local provider</CardDescription>
                </div>
              </div>
              <Badge variant={feedLive ? "success" : "warning"}>
                {feedLive ? "Streaming" : "Starting"}
              </Badge>
            </CardHeader>
            <CardContent className="space-y-3 pt-3">
              <div className="flex items-start gap-2.5 rounded-lg border border-amber-400/20 bg-amber-400/[0.06] p-3 text-[11px] leading-relaxed text-amber-200/90">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
                <p>
                  Demo mode updates LTPs and the active candle every few seconds. The
                  same provider contract will accept Sahi REST and WebSocket data in
                  later phases.
                </p>
              </div>
              <dl className="space-y-2 text-xs">
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-muted">Feed status</dt>
                  <dd
                    className={cn(
                      "flex items-center gap-1.5 font-medium",
                      feedLive ? "text-up" : "text-amber-300",
                    )}
                  >
                    <span
                      className={cn(
                        "h-1.5 w-1.5 rounded-full",
                        feedLive ? "bg-emerald-400" : "bg-amber-400",
                      )}
                      aria-hidden
                    />
                    {feedLive ? "Streaming" : "Starting"}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-muted">Last update</dt>
                  <dd className="font-medium tabular-nums text-zinc-300">
                    {formatTimeSeconds(snapshot.updatedAt)}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-muted">Subscription</dt>
                  <dd className="font-medium text-zinc-300">
                    {snapshot.quotes.length} instruments
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-muted">Candle updates</dt>
                  <dd className="font-medium text-zinc-300">Simulated</dd>
                </div>
              </dl>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div>
                <CardTitle>Instrument details</CardTitle>
                <CardDescription>Latest demo quote snapshot</CardDescription>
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
              {watchlist.slice(0, 6).map((item) => {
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
                          item.direction === "up"
                            ? "text-up"
                            : item.direction === "down"
                              ? "text-down"
                              : "text-muted",
                        )}
                      >
                        {formatSignedPercent(item.changePercent)}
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
