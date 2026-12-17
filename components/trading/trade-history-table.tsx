"use client";

import { useMemo, useState } from "react";
import { History, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Input } from "@/components/ui/input";
import { Segmented, type SegmentedOption } from "@/components/ui/segmented";
import { Select } from "@/components/ui/select";
import { Table, TBody, TD, TH, THead, TR } from "@/components/ui/table";
import {
  formatPrice,
  formatSignedCurrency,
  formatTime,
} from "@/lib/format";
import type { Side, Trade, TradingMode } from "@/types/trading";
import { cn } from "@/lib/utils";

type ModeFilter = "ALL" | TradingMode;
type SideFilter = "ALL" | Side;

export function TradeHistoryTable({ trades }: { trades: Trade[] }) {
  const [mode, setMode] = useState<ModeFilter>("ALL");
  const [side, setSide] = useState<SideFilter>("ALL");
  const [query, setQuery] = useState("");

  const modeOptions: SegmentedOption<ModeFilter>[] = [
    { value: "ALL", label: "All", count: trades.length },
    {
      value: "PAPER",
      label: "Paper",
      count: trades.filter((trade) => trade.mode === "PAPER").length,
    },
    {
      value: "LIVE",
      label: "Live",
      count: trades.filter((trade) => trade.mode === "LIVE").length,
    },
  ];

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return trades
      .filter((trade) => mode === "ALL" || trade.mode === mode)
      .filter((trade) => side === "ALL" || trade.side === side)
      .filter(
        (trade) =>
          needle === "" ||
          trade.symbol.toLowerCase().includes(needle) ||
          trade.id.toLowerCase().includes(needle),
      )
      .sort((a, b) => b.executedAt - a.executedAt);
  }, [trades, mode, side, query]);

  const summary = useMemo(() => {
    const realised = filtered.reduce((sum, trade) => sum + (trade.pnl ?? 0), 0);
    const closes = filtered.filter((trade) => trade.pnl !== null);
    const wins = closes.filter((trade) => (trade.pnl ?? 0) > 0).length;
    return { realised, closes: closes.length, wins };
  }, [filtered]);

  return (
    <Card>
      <CardHeader>
        <div>
          <CardTitle>Executed trades</CardTitle>
          <CardDescription>
            Simulated fills from paper strategies and manual orders
          </CardDescription>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Segmented
            options={modeOptions}
            value={mode}
            onChange={setMode}
            ariaLabel="Filter trades by mode"
            size="sm"
          />
          <Select
            aria-label="Filter trades by side"
            wrapperClassName="w-full sm:w-28"
            className="h-10 text-base sm:h-8 sm:text-xs"
            value={side}
            onChange={(event) => setSide(event.target.value as SideFilter)}
          >
            <option value="ALL">All sides</option>
            <option value="BUY">Buy</option>
            <option value="SELL">Sell</option>
          </Select>
          <div className="relative w-full sm:w-auto">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted sm:left-2.5"
              aria-hidden
            />
            <Input
              aria-label="Search trades by symbol or ID"
              placeholder="Symbol or trade ID"
              className="h-10 w-full pl-9 text-base sm:h-8 sm:w-44 sm:pl-8 sm:text-xs"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0 pt-3 sm:p-0 sm:pt-3">
        {filtered.length === 0 ? (
          <EmptyState
            icon={History}
            title={mode === "LIVE" ? "No live trades" : "No trades match these filters"}
            description={
              mode === "LIVE"
                ? "Live execution is locked until Phase 10, so there are no broker fills yet."
                : "Try a different mode, side or search term to see simulated trades."
            }
          />
        ) : (
          <>
            <div className="grid grid-cols-2 gap-3 border-b border-border px-4 pb-4 sm:grid-cols-4 sm:px-5">
              <div>
                <p className="text-[10px] font-medium uppercase tracking-wider text-muted">
                  Trades shown
                </p>
                <p className="mt-0.5 text-sm font-semibold tabular-nums text-zinc-100">
                  {filtered.length}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-medium uppercase tracking-wider text-muted">
                  Realised P&amp;L
                </p>
                <p
                  className={cn(
                    "mt-0.5 text-sm font-semibold tabular-nums",
                    summary.realised >= 0 ? "text-up" : "text-down",
                  )}
                >
                  {formatSignedCurrency(summary.realised)}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-medium uppercase tracking-wider text-muted">
                  Closed trades
                </p>
                <p className="mt-0.5 text-sm font-semibold tabular-nums text-zinc-100">
                  {summary.closes}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-medium uppercase tracking-wider text-muted">
                  Winning closes
                </p>
                <p className="mt-0.5 text-sm font-semibold tabular-nums text-zinc-100">
                  {summary.wins}/{summary.closes}
                </p>
              </div>
            </div>
            <Table className="min-w-[920px]">
              <THead>
                <TR className="hover:bg-transparent">
                  <TH>Time</TH>
                  <TH>Trade ID</TH>
                  <TH>Instrument</TH>
                  <TH>Side</TH>
                  <TH className="text-right">Qty</TH>
                  <TH className="text-right">Price</TH>
                  <TH className="text-right">Value</TH>
                  <TH>Mode</TH>
                  <TH>Strategy</TH>
                  <TH className="text-right">Realised P&amp;L</TH>
                </TR>
              </THead>
              <TBody>
                {filtered.map((trade) => (
                  <TR key={trade.id}>
                    <TD className="text-xs tabular-nums text-muted">
                      {formatTime(trade.executedAt)}
                    </TD>
                    <TD className="font-mono text-[11px] text-zinc-300">
                      {trade.id}
                    </TD>
                    <TD className="font-medium text-zinc-100">{trade.symbol}</TD>
                    <TD>
                      <span
                        className={cn(
                          "text-xs font-semibold",
                          trade.side === "BUY" ? "text-up" : "text-down",
                        )}
                      >
                        {trade.side}
                      </span>
                    </TD>
                    <TD className="text-right tabular-nums">{trade.qty}</TD>
                    <TD className="text-right tabular-nums">
                      {formatPrice(trade.price)}
                    </TD>
                    <TD className="text-right tabular-nums">
                      {formatPrice(trade.qty * trade.price)}
                    </TD>
                    <TD>
                      <Badge variant={trade.mode === "PAPER" ? "accent" : "danger"}>
                        {trade.mode === "PAPER" ? "Paper" : "Live"}
                      </Badge>
                    </TD>
                    <TD className="text-xs text-zinc-300">
                      {trade.strategy ?? "Manual"}
                    </TD>
                    <TD className="text-right tabular-nums">
                      {trade.pnl === null ? (
                        <span className="text-muted">—</span>
                      ) : (
                        <span
                          className={cn(
                            "font-medium",
                            trade.pnl >= 0 ? "text-up" : "text-down",
                          )}
                        >
                          {formatSignedCurrency(trade.pnl)}
                        </span>
                      )}
                    </TD>
                  </TR>
                ))}
              </TBody>
            </Table>
          </>
        )}
      </CardContent>
    </Card>
  );
}
