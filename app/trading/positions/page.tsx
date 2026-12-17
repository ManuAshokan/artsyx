import type { Metadata } from "next";
import { Briefcase, TrendingUp, Wallet } from "lucide-react";
import { StatCard } from "@/components/dashboard/stat-card";
import { PositionsTable } from "@/components/trading/positions-table";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";
import { formatCurrency, formatSignedCurrency } from "@/lib/format";
import { POSITIONS, getPositionsSummary } from "@/lib/mock/account";

export const metadata: Metadata = {
  title: "Positions",
};

export default function PositionsPage() {
  const summary = getPositionsSummary();

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Trading"
        title="Positions"
        description="Open holdings marked to simulated last traded price."
      />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Open positions"
          value={String(POSITIONS.length)}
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
          hint="At simulated LTP"
          icon={Wallet}
        />
        <StatCard
          label="Unrealised P&L"
          value={formatSignedCurrency(summary.pnl)}
          hint={
            <span
              className={summary.pnl >= 0 ? "text-up" : "text-down"}
            >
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

      <Card>
        <CardHeader>
          <div>
            <CardTitle>Position book</CardTitle>
            <CardDescription>
              Product type, quantity, valuation and running P&amp;L
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="p-0 pt-3 sm:p-0 sm:pt-3">
          <PositionsTable positions={POSITIONS} />
        </CardContent>
        <div className="border-t border-border px-4 py-3 text-[11px] text-muted sm:px-5">
          All positions are paper positions. Live positions are reconciled from the broker
          in Phase 10.
        </div>
      </Card>
    </div>
  );
}
