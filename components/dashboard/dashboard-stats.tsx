"use client";

import { Briefcase, CircleDollarSign, TrendingUp } from "lucide-react";
import { StatCard } from "@/components/dashboard/stat-card";
import { useMarketData } from "@/components/providers/market-data-provider";
import { formatCurrency, formatSignedCurrency } from "@/lib/format";
import { getAccountSummary } from "@/lib/mock/account";
import { cn } from "@/lib/utils";

export function DashboardStats() {
  const { quotes } = useMarketData();
  const account = getAccountSummary(quotes);
  const dayPnlPercent =
    account.totalEquity === 0 ? 0 : (account.dayPnl / account.totalEquity) * 100;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard
        label="Total equity"
        value={formatCurrency(account.totalEquity)}
        hint="Paper capital · virtual funds"
        icon={CircleDollarSign}
      />
      <StatCard
        label="Today's P&L"
        value={formatSignedCurrency(account.dayPnl)}
        hint={
          <span>
            <span
              className={cn(
                "font-medium",
                dayPnlPercent >= 0 ? "text-up" : "text-down",
              )}
            >
              {dayPnlPercent >= 0 ? "+" : "−"}
              {Math.abs(dayPnlPercent).toFixed(2)}%
            </span>{" "}
            of equity
          </span>
        }
        icon={TrendingUp}
        tone={account.dayPnl >= 0 ? "up" : "down"}
      />
      <StatCard
        label="Available cash"
        value={formatCurrency(account.availableCash)}
        hint={`${account.marginUtilisation.toFixed(1)}% margin utilised`}
        icon={Briefcase}
      />
      <StatCard
        label="Open positions"
        value={String(account.openPositions)}
        hint={`Unrealised ${formatSignedCurrency(account.unrealisedPnl)}`}
        icon={Briefcase}
        tone="accent"
      />
    </div>
  );
}
