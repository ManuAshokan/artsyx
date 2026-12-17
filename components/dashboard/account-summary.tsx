"use client";

import Link from "next/link";
import { ArrowRight, Wallet } from "lucide-react";
import { useMarketData } from "@/components/providers/market-data-provider";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { formatCurrency, formatSignedCurrency } from "@/lib/format";
import { getAccountSummary } from "@/lib/mock/account";
import { cn } from "@/lib/utils";

export function AccountSummary() {
  const { quotes } = useMarketData();
  const account = getAccountSummary(quotes);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface-2/70 text-accent">
            <Wallet className="h-4 w-4" aria-hidden />
          </span>
          <div>
            <CardTitle>Paper account</CardTitle>
            <CardDescription>Virtual funds · no broker connection</CardDescription>
          </div>
        </div>
        <Badge variant="accent">Paper</Badge>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-wider text-muted">
            Total equity
          </p>
          <p className="mt-0.5 text-2xl font-semibold tracking-tight tabular-nums text-zinc-50">
            {formatCurrency(account.totalEquity)}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="rounded-lg border border-border/70 bg-surface-2/40 p-2.5">
            <p className="text-muted">Available cash</p>
            <p className="mt-1 font-medium tabular-nums text-zinc-100">
              {formatCurrency(account.availableCash)}
            </p>
          </div>
          <div className="rounded-lg border border-border/70 bg-surface-2/40 p-2.5">
            <p className="text-muted">Used margin</p>
            <p className="mt-1 font-medium tabular-nums text-zinc-100">
              {formatCurrency(account.usedMargin)}
            </p>
          </div>
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between text-[11px]">
            <span className="text-muted">Margin utilisation</span>
            <span className="font-medium tabular-nums text-zinc-300">
              {account.marginUtilisation.toFixed(1)}%
            </span>
          </div>
          <Progress value={account.marginUtilisation} />
        </div>

        <dl className="space-y-2 border-t border-border pt-3 text-xs">
          <div className="flex items-center justify-between">
            <dt className="text-muted">Today&apos;s P&amp;L</dt>
            <dd
              className={cn(
                "font-medium tabular-nums",
                account.dayPnl >= 0 ? "text-up" : "text-down",
              )}
            >
              {formatSignedCurrency(account.dayPnl)}
            </dd>
          </div>
          <div className="flex items-center justify-between">
            <dt className="text-muted">Unrealised P&amp;L</dt>
            <dd
              className={cn(
                "font-medium tabular-nums",
                account.unrealisedPnl >= 0 ? "text-up" : "text-down",
              )}
            >
              {formatSignedCurrency(account.unrealisedPnl)}
            </dd>
          </div>
          <div className="flex items-center justify-between">
            <dt className="text-muted">Realised P&amp;L</dt>
            <dd
              className={cn(
                "font-medium tabular-nums",
                account.realisedPnl >= 0 ? "text-up" : "text-down",
              )}
            >
              {formatSignedCurrency(account.realisedPnl)}
            </dd>
          </div>
        </dl>

        <Link
          href="/trading/positions"
          className={buttonVariants({ variant: "outline", size: "sm", className: "w-full" })}
        >
          View positions
          <ArrowRight className="h-3.5 w-3.5" aria-hidden />
        </Link>
      </CardContent>
    </Card>
  );
}
