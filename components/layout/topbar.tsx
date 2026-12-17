"use client";

import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { DemoModeIndicator } from "@/components/layout/demo-mode-indicator";
import { getPageTitle } from "@/lib/constants";

export function Topbar({
  onMenu,
  menuOpen = false,
}: {
  onMenu: () => void;
  menuOpen?: boolean;
}) {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-border bg-bg/80 px-4 backdrop-blur-md sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onMenu}
          aria-label="Open navigation"
          aria-expanded={menuOpen}
          aria-controls="primary-sidebar"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border text-zinc-300 transition-colors hover:bg-surface-2 lg:hidden"
        >
          <Menu className="h-4 w-4" aria-hidden />
        </button>
        <div className="min-w-0">
          <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-muted">
            Workspace
          </p>
          <p className="truncate text-sm font-medium text-zinc-100">
            {getPageTitle(pathname)}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <span className="hidden items-center gap-1.5 rounded-md border border-emerald-400/20 bg-emerald-400/[0.07] px-2 py-1 text-[11px] font-medium text-emerald-300 sm:inline-flex">
          <span className="relative flex h-1.5 w-1.5" aria-hidden>
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </span>
          NSE · Market open
        </span>
        <DemoModeIndicator compact />
        <div className="flex items-center gap-2 border-l border-border pl-2 sm:pl-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-500/15 text-[11px] font-semibold text-indigo-200 ring-1 ring-inset ring-indigo-400/25">
            AS
          </div>
          <div className="hidden leading-tight sm:block">
            <p className="text-xs font-medium text-zinc-100">Aarav Sharma</p>
            <p className="text-[10px] text-muted">Owner</p>
          </div>
        </div>
      </div>
    </header>
  );
}
