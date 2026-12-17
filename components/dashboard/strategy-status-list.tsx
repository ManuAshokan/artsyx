import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatSignedCurrency } from "@/lib/format";
import { STRATEGIES } from "@/lib/mock/strategies";
import { STRATEGY_STATUS_META } from "@/lib/status";
import { cn } from "@/lib/utils";

export function StrategyStatusList() {
  return (
    <Card>
      <CardHeader>
        <div>
          <CardTitle>Strategy engine</CardTitle>
          <CardDescription>Paper strategies · simulated runs</CardDescription>
        </div>
        <Link
          href="/strategies"
          className="-my-2 inline-flex items-center py-2 text-xs font-medium text-indigo-300 transition-colors hover:text-indigo-200"
        >
          Manage →
        </Link>
      </CardHeader>
      <CardContent className="space-y-1 pt-3">
        {STRATEGIES.map((strategy) => {
          const meta = STRATEGY_STATUS_META[strategy.status];
          return (
            <div
              key={strategy.id}
              className="flex items-center justify-between gap-3 border-b border-white/[0.04] py-2.5 last:border-b-0 last:pb-0"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <span
                  className={cn("h-1.5 w-1.5 shrink-0 rounded-full", meta.dot)}
                  aria-hidden
                />
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-medium text-zinc-100">
                    {strategy.name}
                  </p>
                  <p className="text-[11px] text-muted">
                    {strategy.symbol} · {strategy.timeframe}
                  </p>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <span
                  className={cn(
                    "text-xs font-medium tabular-nums",
                    strategy.pnlToday > 0
                      ? "text-up"
                      : strategy.pnlToday < 0
                        ? "text-down"
                        : "text-muted",
                  )}
                >
                  {strategy.pnlToday === 0 ? "—" : formatSignedCurrency(strategy.pnlToday)}
                </span>
                <Badge variant={meta.variant}>{meta.label}</Badge>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
