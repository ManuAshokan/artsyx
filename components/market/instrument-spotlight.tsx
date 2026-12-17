"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PriceChange } from "@/components/market/price-change";
import { Sparkline } from "@/components/market/sparkline";
import { useMarketData } from "@/components/providers/market-data-provider";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatPrice, formatVolume } from "@/lib/format";

export function InstrumentSpotlight() {
  const { getQuote, getSparkline } = useMarketData();
  const instrument = getQuote("RELIANCE");
  if (!instrument) return null;

  const { change, changePercent, direction } = instrument;
  const stats = [
    { label: "Open", value: formatPrice(instrument.open) },
    { label: "High", value: formatPrice(instrument.high) },
    { label: "Low", value: formatPrice(instrument.low) },
    { label: "Prev close", value: formatPrice(instrument.prevClose) },
    { label: "Volume", value: formatVolume(instrument.volume) },
    { label: "Sahi ID", value: String(instrument.id) },
  ];

  return (
    <Card>
      <CardHeader>
        <div>
          <div className="flex items-center gap-2">
            <CardTitle>{instrument.symbol}</CardTitle>
            <Badge variant="outline">{instrument.exchange}</Badge>
          </div>
          <p className="mt-0.5 text-xs text-muted">{instrument.name}</p>
        </div>
        <Sparkline
          data={getSparkline(instrument.id, 40)}
          positive={direction === "up"}
          className="h-10 w-24"
        />
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <p className="text-3xl font-semibold tracking-tight tabular-nums text-zinc-50">
            ₹{formatPrice(instrument.ltp)}
          </p>
          <PriceChange change={change} changePercent={changePercent} />
        </div>
        <div className="grid grid-cols-3 gap-x-4 gap-y-3 rounded-lg border border-border/70 bg-surface-2/40 p-3">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="text-[10px] font-medium uppercase tracking-wider text-muted">
                {stat.label}
              </p>
              <p className="mt-0.5 text-xs font-medium tabular-nums text-zinc-200">
                {stat.value}
              </p>
            </div>
          ))}
        </div>
        <Link
          href={`/charts?symbol=${instrument.symbol}`}
          className={buttonVariants({ variant: "primary", className: "w-full" })}
        >
          Open chart
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </CardContent>
    </Card>
  );
}
