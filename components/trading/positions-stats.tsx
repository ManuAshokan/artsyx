"use client";

import { Briefcase, TrendingUp, Wallet } from "lucide-react";
import { StatCard } from "@/components/dashboard/stat-card";
import { useMarketData } from "@/components/providers/market-data-provider";
import { formatCurrency, formatSignedCurrency } from "@/lib/format";
import { POSITIONS, applyMarketQuotes, getPositionsSummary } from "@/lib/mock/account";

export function PositionsStats() {
  const { quotes } = useMarketData();
  const livePositions = applyMarketQuotes(POSITIONS, quotes);
  const summary = getPositionsSummary(livePositions);

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard
        label="Open positions"
        value={String(livePositions.length)}
        hint="Across paper mode"
        icon={Briefcase}
      />
      <StatCard
        label="Invested value"
        value={formatCurrency(summary.invested)}
        hint="At average price"
        icon={Wallet}
      />
      <StatCard
        label="Current value"
        value={formatCurrency(summary.current)}
        hint="At live demo LTP"
        icon={Wallet}
      />
      <StatCard
        label="Unrealised P&L"
        value={formatSignedCurrency(summary.pnl)}
        hint={
          <span className={summary.pnl >= 0 ? "text-up" : "text-down"}>
            {summary.invested > 0
              ? `${summary.pnl >= 0 ? "+" : "−"}${Math.abs((summary.pnl / summary.invested) * 100).toFixed(2)}%`
              : "—"}{" "}
            on invested
          </span>
        }
        icon={TrendingUp}
        tone={summary.pnl >= 0 ? "up" : "down"}
      />
    </div>
  );
}
