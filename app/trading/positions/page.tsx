import type { Metadata } from "next";
import { PositionsStats } from "@/components/trading/positions-stats";
import { PositionsTable } from "@/components/trading/positions-table";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";
import { POSITIONS } from "@/lib/mock/account";

export const metadata: Metadata = {
  title: "Positions",
};

export default function PositionsPage() {
  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Trading"
        title="Positions"
        description="Open holdings marked to simulated last traded price."
      />

      <PositionsStats />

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
