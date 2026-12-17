"use client";

import { useMemo, useState } from "react";
import {
  AlertTriangle,
  Clock,
  FlaskConical,
  Settings2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Segmented, type SegmentedOption } from "@/components/ui/segmented";
import { Table, TBody, TD, TH, THead, TR } from "@/components/ui/table";
import {
  formatAgo,
  formatPrice,
  formatSignedCurrency,
  formatTime,
} from "@/lib/format";
import { MOCK_NOW } from "@/lib/market-data/mock-data";
import {
  EXECUTION_LOGS,
  SIGNALS,
  STRATEGIES,
  STRATEGY_STATUS_LABELS,
} from "@/lib/mock/strategies";
import {
  LOG_LEVEL_META,
  SIGNAL_STATUS_META,
  STRATEGY_STATUS_META,
} from "@/lib/status";
import type { StrategyStatus } from "@/types/trading";
import { cn } from "@/lib/utils";

type Filter = "ALL" | StrategyStatus;

const STATUS_ORDER: StrategyStatus[] = ["running", "paused", "draft", "error"];

function Rule({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[10px] font-medium uppercase tracking-wider text-muted">
        {label}
      </p>
      <p className="mt-0.5 leading-relaxed text-zinc-300">{value}</p>
    </div>
  );
}

export function StrategiesBoard() {
  const [filter, setFilter] = useState<Filter>("ALL");

  const filterOptions: SegmentedOption<Filter>[] = [
    { value: "ALL", label: "All", count: STRATEGIES.length },
    ...STATUS_ORDER.map((status) => ({
      value: status,
      label: STRATEGY_STATUS_LABELS[status],
      count: STRATEGIES.filter((strategy) => strategy.status === status).length,
    })),
  ];

  const filtered = useMemo(
    () =>
      filter === "ALL"
        ? STRATEGIES
        : STRATEGIES.filter((strategy) => strategy.status === filter),
    [filter],
  );

  return (
    <div className="space-y-6">
      <section aria-labelledby="strategy-list-heading" className="space-y-3">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2
              id="strategy-list-heading"
              className="text-sm font-semibold tracking-tight text-zinc-100"
            >
              Strategy configurations
            </h2>
            <p className="mt-0.5 text-xs text-muted">
              Rules shown are placeholder specifications. The strategy engine arrives in
              Phase 8.
            </p>
          </div>
          <Segmented
            options={filterOptions}
            value={filter}
            onChange={setFilter}
            ariaLabel="Filter strategies by status"
          />
        </div>

        {filtered.length === 0 ? (
          <Card>
            <EmptyState
              icon={FlaskConical}
              title="No strategies in this state"
              description="Choose another status filter to view strategy configurations."
            />
          </Card>
        ) : (
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {filtered.map((strategy) => {
              const meta = STRATEGY_STATUS_META[strategy.status];
              const pnl = strategy.pnlToday;

              return (
                <Card key={strategy.id} className="flex flex-col">
                  <CardHeader>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <CardTitle>{strategy.name}</CardTitle>
                        <Badge variant={meta.variant}>
                          <span
                            className={cn("h-1.5 w-1.5 rounded-full", meta.dot)}
                            aria-hidden
                          />
                          {meta.label}
                        </Badge>
                        <Badge variant="outline">{strategy.mode}</Badge>
                      </div>
                      <CardDescription className="mt-1 leading-relaxed">
                        {strategy.description}
                      </CardDescription>
                    </div>
                  </CardHeader>

                  <CardContent className="flex flex-1 flex-col gap-4 pt-4">
                    <div className="grid grid-cols-2 gap-3 rounded-lg border border-border/70 bg-surface-2/40 p-3 sm:grid-cols-4">
                      <div>
                        <p className="text-[10px] font-medium uppercase tracking-wider text-muted">
                          Instrument
                        </p>
                        <p className="mt-0.5 text-xs font-medium text-zinc-100">
                          {strategy.symbol}
                        </p>
                        <p className="text-[10px] tabular-nums text-muted">
                          {strategy.timeframe} · qty {strategy.qty}
                        </p>
                      </div>
                      <div>
                        <p className="text-[10px] font-medium uppercase tracking-wider text-muted">
                          P&amp;L today
                        </p>
                        <p
                          className={cn(
                            "mt-0.5 text-xs font-medium tabular-nums",
                            pnl > 0
                              ? "text-up"
                              : pnl < 0
                                ? "text-down"
                                : "text-muted",
                          )}
                        >
                          {pnl === 0 ? "—" : formatSignedCurrency(pnl)}
                        </p>
                      </div>
                      <div>
                        <p className="text-[10px] font-medium uppercase tracking-wider text-muted">
                          Win rate
                        </p>
                        <p className="mt-0.5 text-xs font-medium tabular-nums text-zinc-100">
                          {strategy.tradesToday === 0
                            ? "—"
                            : `${strategy.winRate.toFixed(1)}%`}
                        </p>
                      </div>
                      <div>
                        <p className="text-[10px] font-medium uppercase tracking-wider text-muted">
                          Trades today
                        </p>
                        <p className="mt-0.5 text-xs font-medium tabular-nums text-zinc-100">
                          {strategy.tradesToday}
                        </p>
                      </div>
                    </div>

                    {strategy.lastError ? (
                      <div className="flex items-start gap-2 rounded-lg border border-rose-400/25 bg-rose-500/[0.07] p-2.5 text-[11px] leading-relaxed text-rose-200/90">
                        <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
                        <p>{strategy.lastError}</p>
                      </div>
                    ) : null}

                    <div className="grid grid-cols-1 gap-3 rounded-lg border border-border/70 bg-surface-2/40 p-3 text-[11px] sm:grid-cols-2">
                      <Rule label="Entry" value={strategy.entryRule} />
                      <Rule label="Exit" value={strategy.exitRule} />
                      <Rule label="Stop-loss" value={strategy.stopLoss} />
                      <Rule label="Target" value={strategy.target} />
                    </div>

                    <div className="flex items-center gap-1.5 text-[11px] text-muted">
                      <Clock className="h-3 w-3" aria-hidden />
                      Updated {formatAgo(strategy.updatedAt, MOCK_NOW)}
                    </div>
                  </CardContent>

                  <CardFooter className="justify-between">
                    <span className="text-[11px] text-muted">
                      Editing arrives in Phase 8
                    </span>
                    <Button
                      variant="secondary"
                      size="sm"
                      disabled
                      title="Strategy configuration arrives in Phase 8"
                    >
                      <Settings2 className="h-3.5 w-3.5" aria-hidden />
                      Configure
                    </Button>
                  </CardFooter>
                </Card>
              );
            })}
          </div>
        )}
      </section>

      <section id="signals" aria-labelledby="signals-heading" className="space-y-3">
        <div>
          <h2
            id="signals-heading"
            className="text-sm font-semibold tracking-tight text-zinc-100"
          >
            Signals
          </h2>
          <p className="mt-0.5 text-xs text-muted">
            Recent generated signals, including risk-rejected and ignored entries.
          </p>
        </div>
        <Card>
          <CardContent className="p-0 pt-0 sm:p-0 sm:pt-0">
            <Table className="min-w-[860px]">
              <THead>
                <TR className="hover:bg-transparent">
                  <TH>Time</TH>
                  <TH>Strategy</TH>
                  <TH>Instrument</TH>
                  <TH>Side</TH>
                  <TH className="text-right">Price</TH>
                  <TH>Status</TH>
                  <TH>Reason</TH>
                </TR>
              </THead>
              <TBody>
                {SIGNALS.map((signal) => {
                  const meta = SIGNAL_STATUS_META[signal.status];
                  return (
                    <TR key={signal.id}>
                      <TD className="text-xs tabular-nums text-muted">
                        {formatTime(signal.time)}
                      </TD>
                      <TD className="text-xs text-zinc-200">{signal.strategy}</TD>
                      <TD className="font-medium text-zinc-100">{signal.symbol}</TD>
                      <TD>
                        <span
                          className={cn(
                            "text-xs font-semibold",
                            signal.side === "BUY" ? "text-up" : "text-down",
                          )}
                        >
                          {signal.side}
                        </span>
                      </TD>
                      <TD className="text-right tabular-nums">
                        {formatPrice(signal.price)}
                      </TD>
                      <TD>
                        <Badge variant={meta.variant}>{meta.label}</Badge>
                      </TD>
                      <TD className="max-w-[280px] truncate text-xs text-muted">
                        {signal.reason}
                      </TD>
                    </TR>
                  );
                })}
              </TBody>
            </Table>
          </CardContent>
        </Card>
      </section>

      <section id="logs" aria-labelledby="logs-heading" className="space-y-3">
        <div>
          <h2
            id="logs-heading"
            className="text-sm font-semibold tracking-tight text-zinc-100"
          >
            Execution logs
          </h2>
          <p className="mt-0.5 text-xs text-muted">
            Strategy decisions, risk checks and simulated order outcomes.
          </p>
        </div>
        <Card>
          <CardContent className="p-0 sm:p-0">
            <ul className="divide-y divide-white/[0.04] font-mono text-[11px]">
              {EXECUTION_LOGS.map((log) => {
                const meta = LOG_LEVEL_META[log.level];
                return (
                  <li
                    key={log.id}
                    className="flex flex-col gap-1 px-4 py-2.5 sm:flex-row sm:items-start sm:gap-3 sm:px-5"
                  >
                    <div className="flex shrink-0 items-center gap-2">
                      <span className="tabular-nums text-muted/80">
                        {formatTime(log.time)}
                      </span>
                      <span
                        className={cn(
                          "inline-flex w-14 items-center gap-1.5 font-semibold",
                          meta.text,
                        )}
                      >
                        <span
                          className={cn("h-1.5 w-1.5 rounded-full", meta.dot)}
                          aria-hidden
                        />
                        {meta.label}
                      </span>
                    </div>
                    <p className="min-w-0 leading-relaxed text-zinc-300">
                      <span className="text-zinc-100">[{log.strategy}]</span>{" "}
                      {log.message}
                    </p>
                  </li>
                );
              })}
            </ul>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
