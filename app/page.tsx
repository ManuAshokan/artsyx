import type { Metadata } from "next";
import Link from "next/link";
import { CandlestickChart } from "lucide-react";
import { AccountSummary } from "@/components/dashboard/account-summary";
import { DashboardStats } from "@/components/dashboard/dashboard-stats";
import { RecentOrders } from "@/components/dashboard/recent-orders";
import { SignalsFeed } from "@/components/dashboard/signals-feed";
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
import { formatDate } from "@/lib/format";
import { MOCK_NOW } from "@/lib/market-data/mock-data";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default function DashboardPage() {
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

      <DashboardStats />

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
