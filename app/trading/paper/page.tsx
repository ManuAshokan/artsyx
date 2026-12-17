import type { Metadata } from "next";
import { OrderTicket } from "@/components/trading/order-ticket";
import { PaperAccountStats } from "@/components/trading/paper-account-stats";
import { PaperHistoryLink, PaperPnlNote } from "@/components/trading/paper-pnl-note";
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
import { POSITIONS } from "@/lib/mock/account";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Paper Trading",
};

export default function PaperTradingPage() {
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
          <PaperAccountStats />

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
              <PaperPnlNote />
              <PaperHistoryLink />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
