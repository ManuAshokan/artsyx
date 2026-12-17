"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Briefcase,
  ClipboardList,
  History,
  NotebookPen,
  Radio,
} from "lucide-react";
import { cn } from "@/lib/utils";

const TABS = [
  { href: "/trading/paper", label: "Paper Trading", icon: NotebookPen },
  { href: "/trading/live", label: "Live Trading", icon: Radio },
  { href: "/trading/orders", label: "Orders", icon: ClipboardList },
  { href: "/trading/positions", label: "Positions", icon: Briefcase },
  { href: "/trading/history", label: "History", icon: History },
];

export function TradingSubnav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Trading sections" className="min-w-0">
      <div className="grid grid-cols-2 gap-1 min-[520px]:grid-cols-3 sm:flex sm:flex-wrap sm:items-center">
        {TABS.map((tab) => {
          const active = pathname === tab.href;
          const Icon = tab.icon;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex min-h-10 items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-medium transition-colors sm:min-h-0 sm:justify-start sm:px-3 sm:py-1.5",
                active
                  ? "bg-surface-2 text-zinc-100 ring-1 ring-inset ring-border"
                  : "text-muted hover:bg-white/[0.04] hover:text-zinc-200",
              )}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden />
              {tab.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
