import type { Metadata } from "next";
import { TradeHistoryTable } from "@/components/trading/trade-history-table";
import { PageHeader } from "@/components/ui/page-header";
import { TRADES } from "@/lib/mock/account";

export const metadata: Metadata = {
  title: "Trade History",
};

export default function TradeHistoryPage() {
  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Trading"
        title="Trade History"
        description="Confirmed executions and realised P&L from simulated paper trading."
      />
      <TradeHistoryTable trades={TRADES} />
    </div>
  );
}
