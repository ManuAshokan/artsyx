"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChartCandlestick, X } from "lucide-react";
import { NAV_GROUPS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Sidebar({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();

  return (
    <>
      {open ? (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={onClose}
          aria-hidden
        />
      ) : null}
      <aside
        id="primary-sidebar"
        aria-label="Primary navigation"
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-border bg-surface transition-transform duration-200 lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex h-16 items-center justify-between border-b border-border px-4">
          <Link href="/" className="flex items-center gap-2.5" onClick={onClose}>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-400 to-violet-600 text-white shadow-lg shadow-indigo-950/50">
              <ChartCandlestick className="h-4 w-4" aria-hidden />
            </span>
            <span className="leading-tight">
              <span className="block text-sm font-semibold tracking-tight text-zinc-50">
                Artsyx
              </span>
              <span className="block text-[10px] font-medium uppercase tracking-[0.16em] text-muted">
                Trading Desk
              </span>
            </span>
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-muted transition-colors hover:bg-white/[0.05] hover:text-zinc-100 lg:hidden"
            aria-label="Close navigation"
          >
            <X className="h-4 w-4" aria-hidden />
          </button>
        </div>

        <nav className="flex-1 space-y-5 overflow-y-auto px-3 py-4">
          {NAV_GROUPS.map((group) => (
            <div key={group.label}>
              <p className="mb-1.5 px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted/70">
                {group.label}
              </p>
              <ul className="space-y-0.5">
                {group.items.map((item) => {
                  const active = pathname === item.href;
                  const Icon = item.icon;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={onClose}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-[13px] font-medium transition-colors lg:py-2",
                          active
                            ? "bg-indigo-500/10 text-indigo-200 ring-1 ring-inset ring-indigo-400/20"
                            : "text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-100",
                        )}
                      >
                        <Icon
                          className={cn(
                            "h-4 w-4 shrink-0",
                            active ? "text-indigo-300" : "text-muted",
                          )}
                          aria-hidden
                        />
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        <div className="border-t border-border p-3">
          <Link
            href="/team"
            onClick={onClose}
            className="block rounded-lg border border-border bg-surface-2/60 px-3 py-2.5 transition-colors hover:border-indigo-400/30 hover:bg-surface-2"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-medium uppercase tracking-wider text-muted">
                Sahi broker
              </span>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-amber-300">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400" aria-hidden />
                Not connected
              </span>
            </div>
            <p className="mt-1 text-[11px] leading-relaxed text-muted/80">
              Secure auth begins in Phase 3 · Manage →
            </p>
          </Link>
        </div>
      </aside>
    </>
  );
}
