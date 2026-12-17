"use client";

import { useMemo, useState } from "react";
import { ClipboardList, Search } from "lucide-react";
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
import { formatPrice, formatTime } from "@/lib/format";
import { ORDER_STATUS_META } from "@/lib/status";
import type { Order, OrderStatus, TradingMode } from "@/types/trading";
import { cn } from "@/lib/utils";

type ModeFilter = "ALL" | TradingMode;
type StatusFilter = "ALL" | OrderStatus;

const STATUS_OPTIONS: StatusFilter[] = [
  "ALL",
  "OPEN",
  "PARTIAL",
  "FILLED",
  "REJECTED",
  "CANCELLED",
];

export function OrdersTable({ orders }: { orders: Order[] }) {
  const [mode, setMode] = useState<ModeFilter>("ALL");
  const [status, setStatus] = useState<StatusFilter>("ALL");
  const [query, setQuery] = useState("");

  const modeOptions: SegmentedOption<ModeFilter>[] = [
    { value: "ALL", label: "All", count: orders.length },
    {
      value: "PAPER",
      label: "Paper",
      count: orders.filter((order) => order.mode === "PAPER").length,
    },
    {
      value: "LIVE",
      label: "Live",
      count: orders.filter((order) => order.mode === "LIVE").length,
    },
  ];

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return orders
      .filter((order) => mode === "ALL" || order.mode === mode)
      .filter((order) => status === "ALL" || order.status === status)
      .filter(
        (order) =>
          needle === "" ||
          order.symbol.toLowerCase().includes(needle) ||
          order.id.toLowerCase().includes(needle),
      )
      .sort((a, b) => b.placedAt - a.placedAt);
  }, [orders, mode, status, query]);

  return (
    <Card>
      <CardHeader>
        <div>
          <CardTitle>Order book</CardTitle>
          <CardDescription>
            {filtered.length} of {orders.length} orders · simulated records
          </CardDescription>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Segmented
            options={modeOptions}
            value={mode}
            onChange={setMode}
            ariaLabel="Filter orders by mode"
            size="sm"
          />
          <Select
            aria-label="Filter orders by status"
            wrapperClassName="w-full sm:w-36"
            className="h-10 text-base sm:h-8 sm:text-xs"
            value={status}
            onChange={(event) => setStatus(event.target.value as StatusFilter)}
          >
            {STATUS_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option === "ALL"
                  ? "All statuses"
                  : ORDER_STATUS_META[option].label}
              </option>
            ))}
          </Select>
          <div className="relative w-full sm:w-auto">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted sm:left-2.5"
              aria-hidden
            />
            <Input
              aria-label="Search orders by symbol or ID"
              placeholder="Symbol or order ID"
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
            icon={ClipboardList}
            title={
              mode === "LIVE" ? "No live orders" : "No orders match these filters"
            }
            description={
              mode === "LIVE"
                ? "Live trading is locked until broker integration and safeguards are complete in Phase 10."
                : "Try a different status, mode or search term to see simulated orders."
            }
          />
        ) : (
          <Table className="min-w-[920px]">
            <THead>
              <TR className="hover:bg-transparent">
                <TH>Order</TH>
                <TH>Instrument</TH>
                <TH>Side</TH>
                <TH>Type</TH>
                <TH className="text-right">Qty (filled)</TH>
                <TH className="text-right">Price</TH>
                <TH>Status</TH>
                <TH>Mode</TH>
                <TH>Source</TH>
              </TR>
            </THead>
            <TBody>
              {filtered.map((order) => {
                const meta = ORDER_STATUS_META[order.status];
                return (
                  <TR key={order.id}>
                    <TD>
                      <span className="block font-mono text-[11px] text-zinc-200">
                        {order.id}
                      </span>
                      <span className="block text-[11px] tabular-nums text-muted">
                        {formatTime(order.placedAt)}
                      </span>
                    </TD>
                    <TD className="font-medium text-zinc-100">{order.symbol}</TD>
                    <TD>
                      <span
                        className={cn(
                          "text-xs font-semibold",
                          order.side === "BUY" ? "text-up" : "text-down",
                        )}
                      >
                        {order.side}
                      </span>
                    </TD>
                    <TD className="text-xs text-zinc-300">{order.type}</TD>
                    <TD className="text-right tabular-nums">
                      {order.filledQty}/{order.qty}
                    </TD>
                    <TD className="text-right tabular-nums">
                      {formatPrice(order.price)}
                    </TD>
                    <TD>
                      <Badge variant={meta.variant}>{meta.label}</Badge>
                    </TD>
                    <TD>
                      <Badge variant={order.mode === "PAPER" ? "accent" : "danger"}>
                        {order.mode === "PAPER" ? "Paper" : "Live"}
                      </Badge>
                    </TD>
                    <TD>
                      <span className="block text-xs text-zinc-300">
                        {order.source === "strategy" ? "Strategy" : "Manual"}
                      </span>
                      {order.strategy ? (
                        <span className="block max-w-[180px] truncate text-[11px] text-muted">
                          {order.strategy}
                        </span>
                      ) : null}
                    </TD>
                  </TR>
                );
              })}
            </TBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
}
