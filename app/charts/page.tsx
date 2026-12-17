import type { Metadata } from "next";
import { Suspense } from "react";
import { ChartSkeleton } from "@/components/charts/chart-skeleton";
import { ChartWorkspace } from "@/components/charts/chart-workspace";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = {
  title: "Charts",
};

export default function ChartsPage() {
  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Markets"
        title="Charts"
        description="Explore simulated historical candles across instruments and timeframes. Real Sahi candles and TradingView Lightweight Charts are wired in Phases 4–5."
        actions={<Badge variant="accent">Chart preview</Badge>}
      />
      <Suspense fallback={<ChartSkeleton />}>
        <ChartWorkspace />
      </Suspense>
    </div>
  );
}
