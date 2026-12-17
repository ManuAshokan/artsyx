import { Info } from "lucide-react";

export function DemoBanner() {
  return (
    <div className="border-b border-amber-400/15 bg-amber-400/[0.05] px-4 py-2 text-[11px] leading-relaxed text-amber-200/90 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-[1600px] items-start gap-2 sm:items-center">
        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 sm:mt-0" aria-hidden />
        <p>
          <span className="font-medium text-amber-200">Demo workspace —</span> all market
          data, orders and account figures are simulated. Sahi broker integration starts
          in Phase 3.
        </p>
      </div>
    </div>
  );
}
