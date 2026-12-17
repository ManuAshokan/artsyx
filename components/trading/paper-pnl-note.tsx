"use client";

import Link from "next/link";
import { useMarketData } from "@/components/providers/market-data-provider";
import { formatSignedCurrency } from "@/lib/format";
import { getAccountSummary } from "@/lib/mock/account";
import { cn } from "@/lib/utils";

export function PaperPnlNote() {
  const { quotes } = useMarketData();
  const account = getAccountSummary(quotes);

  return (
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
  );
}

export function PaperHistoryLink() {
  return (
    <Link
      href="/trading/history"
      className="shrink-0 font-medium text-indigo-300 hover:text-indigo-200"
    >
      View trade history →
    </Link>
  );
}
