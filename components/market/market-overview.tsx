"use client";

import Link from "next/link";
import { Sparkline } from "@/components/market/sparkline";
import { useMarketData } from "@/components/providers/market-data-provider";
import { formatPrice, formatSignedPercent } from "@/lib/format";
import { cn } from "@/lib/utils";

export function MarketOverview() {
  const { indices, getSparkline } = useMarketData();

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {indices.map((instrument) => {
        const { change, changePercent, direction } = instrument;
        const positive = direction === "up";

        return (
          <Link
            key={instrument.id}
            href={`/charts?symbol=${encodeURIComponent(instrument.symbol)}`}
            className="group rounded-xl border border-border bg-surface/90 p-4 transition-colors hover:border-indigo-400/30 hover:bg-surface-2/70"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-medium text-zinc-300">{instrument.symbol}</p>
              <Sparkline
                data={getSparkline(instrument.id, 20)}
                positive={positive}
                className="h-6 w-16"
              />
            </div>
            <p className="mt-2 text-lg font-semibold tracking-tight tabular-nums text-zinc-50">
              {formatPrice(instrument.ltp)}
            </p>
            <div className="mt-1 flex items-center justify-between gap-2 text-[11px] tabular-nums">
              <span
                className={cn(
                  "font-medium",
                  positive ? "text-up" : direction === "down" ? "text-down" : "text-muted",
                )}
              >
                {formatPrice(change)} ({formatSignedPercent(changePercent)})
              </span>
              <span className="truncate text-muted/70">{instrument.name}</span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
