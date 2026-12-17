"use client";

import { useMarketData } from "@/components/providers/market-data-provider";
import { Badge } from "@/components/ui/badge";
import { Table, TBody, TD, TH, THead, TR } from "@/components/ui/table";
import {
  formatPrice,
  formatSignedCurrency,
  formatSignedPercent,
} from "@/lib/format";
import {
  applyMarketQuotes,
  getInstrumentName,
  getPositionMetrics,
} from "@/lib/mock/account";
import type { Position } from "@/types/trading";
import { cn } from "@/lib/utils";

export function PositionsTable({ positions }: { positions: Position[] }) {
  const { quotes } = useMarketData();
  const livePositions = applyMarketQuotes(positions, quotes);

  return (
    <Table className="min-w-[820px]">
      <THead>
        <TR className="hover:bg-transparent">
          <TH>Instrument</TH>
          <TH>Product</TH>
          <TH className="text-right">Qty</TH>
          <TH className="text-right">Avg price</TH>
          <TH className="text-right">LTP</TH>
          <TH className="text-right">Invested</TH>
          <TH className="text-right">Current</TH>
          <TH className="text-right">P&amp;L</TH>
          <TH>Mode</TH>
        </TR>
      </THead>
      <TBody>
        {livePositions.map((position) => {
          const metrics = getPositionMetrics(position);
          const positive = metrics.pnl >= 0;
          return (
            <TR key={`${position.symbol}-${position.mode}-${position.product}`}>
              <TD>
                <span className="block font-medium text-zinc-100">
                  {position.symbol}
                </span>
                <span className="block max-w-[180px] truncate text-[11px] text-muted">
                  {getInstrumentName(position.symbol)}
                </span>
              </TD>
              <TD>
                <Badge variant="outline">{position.product}</Badge>
              </TD>
              <TD className="text-right tabular-nums">{position.qty}</TD>
              <TD className="text-right tabular-nums">
                {formatPrice(position.avgPrice)}
              </TD>
              <TD className="text-right tabular-nums">
                {formatPrice(position.ltp)}
              </TD>
              <TD className="text-right text-xs tabular-nums text-muted">
                {formatPrice(metrics.invested)}
              </TD>
              <TD className="text-right tabular-nums">
                {formatPrice(metrics.current)}
              </TD>
              <TD className="text-right tabular-nums">
                <span
                  className={cn(
                    "block font-medium",
                    positive ? "text-up" : "text-down",
                  )}
                >
                  {formatSignedCurrency(metrics.pnl)}
                </span>
                <span
                  className={cn(
                    "block text-[11px]",
                    positive ? "text-up/80" : "text-down/80",
                  )}
                >
                  {formatSignedPercent(metrics.pnlPercent)}
                </span>
              </TD>
              <TD>
                <Badge variant={position.mode === "PAPER" ? "accent" : "danger"}>
                  {position.mode === "PAPER" ? "Paper" : "Live"}
                </Badge>
              </TD>
            </TR>
          );
        })}
      </TBody>
    </Table>
  );
}
