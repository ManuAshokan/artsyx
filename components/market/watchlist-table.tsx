"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Sparkline } from "@/components/market/sparkline";
import { useMarketData } from "@/components/providers/market-data-provider";
import { Table, TBody, TD, TH, THead, TR } from "@/components/ui/table";
import { formatPrice, formatSignedPercent, formatVolume } from "@/lib/format";
import { cn } from "@/lib/utils";

export function WatchlistTable() {
  const { watchlist, getSparkline } = useMarketData();

  return (
    <Table className="min-w-[600px]">
      <THead>
        <TR className="hover:bg-transparent">
          <TH>Instrument</TH>
          <TH className="text-right">LTP</TH>
          <TH className="text-right">Change</TH>
          <TH>Trend</TH>
          <TH className="text-right">Volume</TH>
          <TH className="w-8">
            <span className="sr-only">Open chart</span>
          </TH>
        </TR>
      </THead>
      <TBody>
        {watchlist.map((instrument) => {
          const { change, changePercent, direction } = instrument;
          const positive = direction === "up";
          const href = `/charts?symbol=${encodeURIComponent(instrument.symbol)}`;

          return (
            <TR key={instrument.id}>
              <TD>
                <Link href={href} className="group block">
                  <span className="block text-[13px] font-medium text-zinc-100 transition-colors group-hover:text-indigo-300">
                    {instrument.symbol}
                  </span>
                  <span className="block max-w-[200px] truncate text-[11px] text-muted">
                    {instrument.name}
                  </span>
                </Link>
              </TD>
              <TD className="text-right font-medium tabular-nums text-zinc-100">
                {formatPrice(instrument.ltp)}
              </TD>
              <TD className="text-right tabular-nums">
                <span
                  className={cn(
                    "font-medium",
                    positive ? "text-up" : direction === "down" ? "text-down" : "text-muted",
                  )}
                >
                  {formatSignedPercent(changePercent)}
                </span>
                <span className="block text-[11px] text-muted">
                  {change >= 0 ? "+" : "−"}
                  {formatPrice(Math.abs(change))}
                </span>
              </TD>
              <TD>
                <Sparkline
                  data={getSparkline(instrument.id, 24)}
                  positive={positive}
                  className="h-7 w-20"
                />
              </TD>
              <TD className="text-right text-xs tabular-nums text-muted">
                {formatVolume(instrument.volume)}
              </TD>
              <TD className="text-right">
                <Link
                  href={href}
                  aria-label={`Open ${instrument.symbol} chart`}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-muted transition-colors hover:bg-white/[0.05] hover:text-indigo-300 sm:h-auto sm:w-auto sm:p-1"
                >
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                </Link>
              </TD>
            </TR>
          );
        })}
      </TBody>
    </Table>
  );
}
