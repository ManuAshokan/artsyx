import type { Metadata } from "next";
import Link from "next/link";
import { Briefcase, CircleDollarSign, TrendingUp, Wallet } from "lucide-react";
import { StatCard } from "@/components/dashboard/stat-card";
import { OrderTicket } from "@/components/trading/order-ticket";
import { PositionsTable } from "@/components/trading/positions-table";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";
import { formatCurrency, formatSignedCurrency } from "@/lib/format";
import {
  POSITIONS,
  getAccountSummary,
} from "@/lib/mock/account";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Paper Trading",
};

export default function PaperTradingPage() {
  const account = getAccountSummary();
  const paperPositions = POSITIONS.filter((position) => position.mode === "PAPER");

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Trading"
        title="Paper Trading"
        description="Simulated execution with virtual funds. Paper orders never reach the Sahi broker."
        actions={
          <>
            <Badge variant="accent">Paper mode</Badge>
            <Badge variant="neutral">Execution engine · Phase 9</Badge>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <div className="min-w-0 xl:col-span-1">
          <OrderTicket mode="PAPER" />
        </div>

        <div className="min-w-0 space-y-4 xl:col-span-2">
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

          <Card>
            <CardHeader>
              <div>
                <CardTitle>Open paper positions</CardTitle>
                <CardDescription>Marked to simulated LTP</CardDescription>
              </div>
              <Link
                href="/trading/positions"
                className="text-xs font-medium text-indigo-300 transition-colors hover:text-indigo-200"
              >
                All positions →
              </Link>
            </CardHeader>
            <CardContent className="p-0 pt-3 sm:p-0 sm:pt-3">
              <PositionsTable positions={paperPositions} />
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex flex-col gap-2 p-4 text-xs leading-relaxed text-muted sm:flex-row sm:items-center sm:justify-between sm:p-5">
              <p>
                Today&apos;s paper P&amp;L is{" "}
                <span
                  className={cn(
                    "font-medium",
                    account.dayPnl >= 0 ? "text-up" : "text-down",
                  )}
                >
                  {formatSignedCurrency(account.dayPnl)}
                </span>{" "}
                ({formatSignedCurrency(account.unrealisedPnl)} unrealised +{" "}
                {formatSignedCurrency(account.realisedPnl)} realised).
              </p>
              <Link
                href="/trading/history"
                className="shrink-0 font-medium text-indigo-300 hover:text-indigo-200"
              >
                View trade history →
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
