import type { Metadata } from "next";
import Link from "next/link";
import { Briefcase, CandlestickChart, CircleDollarSign, TrendingUp } from "lucide-react";
import { AccountSummary } from "@/components/dashboard/account-summary";
import { RecentOrders } from "@/components/dashboard/recent-orders";
import { SignalsFeed } from "@/components/dashboard/signals-feed";
import { StatCard } from "@/components/dashboard/stat-card";
import { StrategyStatusList } from "@/components/dashboard/strategy-status-list";
import { InstrumentSpotlight } from "@/components/market/instrument-spotlight";
import { MarketOverview } from "@/components/market/market-overview";
import { WatchlistTable } from "@/components/market/watchlist-table";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";
import { formatCurrency, formatDate, formatSignedCurrency } from "@/lib/format";
import { getAccountSummary } from "@/lib/mock/account";
import { MOCK_NOW } from "@/lib/mock/market";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default function DashboardPage() {
  const account = getAccountSummary();
  const dayPnlPercent = (account.dayPnl / account.totalEquity) * 100;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={formatDate(MOCK_NOW)}
        title="Trading Dashboard"
        description="Overview of markets, paper account and automation. Every figure on this screen is simulated placeholder data."
        actions={
          <>
            <Badge variant="accent">Paper mode</Badge>
            <Link
              href="/charts"
              className={buttonVariants({ variant: "primary", size: "sm" })}
            >
              <CandlestickChart className="h-4 w-4" aria-hidden />
              Open charts
            </Link>
          </>
        }
      />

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

      <section aria-labelledby="market-overview-heading" className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <h2
            id="market-overview-heading"
            className="text-sm font-semibold tracking-tight text-zinc-100"
          >
            Market overview
          </h2>
          <span className="text-[11px] text-muted">
            Indices · simulated quotes
          </span>
        </div>
        <MarketOverview />
      </section>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <div className="min-w-0 space-y-4 xl:col-span-2">
          <Card>
            <CardHeader>
              <div>
                <CardTitle>Watchlist</CardTitle>
                <CardDescription>Tracked NSE equities · click to open chart</CardDescription>
              </div>
              <Link
                href="/charts"
                className="-my-2 inline-flex items-center py-2 text-xs font-medium text-indigo-300 transition-colors hover:text-indigo-200"
              >
                Open charts →
              </Link>
            </CardHeader>
            <CardContent className="p-0 pt-3 sm:p-0 sm:pt-3">
              <WatchlistTable />
            </CardContent>
          </Card>

          <RecentOrders />
          <SignalsFeed />
        </div>

        <div className="min-w-0 space-y-4">
          <InstrumentSpotlight />
          <AccountSummary />
          <StrategyStatusList />
        </div>
      </div>
    </div>
  );
}
