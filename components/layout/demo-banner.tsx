import { Info } from "lucide-react";
import { DEMO_MODE_LABEL, IS_DEMO_MODE } from "@/lib/config/trading-mode";

export function DemoBanner() {
  if (!IS_DEMO_MODE) return null;

  return (
    <div className="border-b border-amber-400/15 bg-amber-400/[0.05] px-4 py-2 text-[11px] leading-relaxed text-amber-200/90 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-[1600px] items-start gap-2 sm:items-center">
        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 sm:mt-0" aria-hidden />
        <p>
          <span className="font-semibold text-amber-200">{DEMO_MODE_LABEL} —</span>{" "}
          simulated market feed with live LTP ticks. No broker is connected and no real
          orders can be placed.
        </p>
      </div>
    </div>
  );
}
