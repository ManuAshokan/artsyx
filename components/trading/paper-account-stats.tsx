"use client";

import { Briefcase, CircleDollarSign, TrendingUp, Wallet } from "lucide-react";
import { StatCard } from "@/components/dashboard/stat-card";
import { useMarketData } from "@/components/providers/market-data-provider";
import { formatCurrency, formatSignedCurrency } from "@/lib/format";
import { getAccountSummary } from "@/lib/mock/account";

export function PaperAccountStats() {
  const { quotes } = useMarketData();
  const account = getAccountSummary(quotes);

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 2xl:grid-cols-4">
      <StatCard
        label="Paper equity"
        value={formatCurrency(account.totalEquity)}
        hint={`${account.marginUtilisation.toFixed(1)}% margin used`}
        icon={Wallet}
      />
      <StatCard
        label="Available cash"
        value={formatCurrency(account.availableCash)}
        hint="Virtual buying power"
        icon={CircleDollarSign}
      />
      <StatCard
        label="Unrealised P&L"
        value={formatSignedCurrency(account.unrealisedPnl)}
        hint={`${account.openPositions} open positions`}
        icon={TrendingUp}
        tone={account.unrealisedPnl >= 0 ? "up" : "down"}
      />
      <StatCard
        label="Realised P&L"
        value={formatSignedCurrency(account.realisedPnl)}
        hint="Closed paper trades"
        icon={Briefcase}
        tone={account.realisedPnl >= 0 ? "up" : "down"}
      />
    </div>
  );
}
