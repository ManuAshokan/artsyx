import { DEMO_MODE_LABEL, IS_DEMO_MODE } from "@/lib/config/trading-mode";
import { cn } from "@/lib/utils";

export function DemoModeIndicator({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  if (!IS_DEMO_MODE) return null;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border border-amber-400/30 bg-amber-400/10 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-amber-200 sm:text-[11px]",
        className,
      )}
      aria-label="Demo mode"
    >
      <span className="relative flex h-1.5 w-1.5 shrink-0" aria-hidden>
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-300 opacity-60" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-amber-300" />
      </span>
      {compact ? (
        <>
          <span className="sm:hidden">Demo</span>
          <span className="hidden sm:inline">{DEMO_MODE_LABEL}</span>
        </>
      ) : (
        DEMO_MODE_LABEL
      )}
    </span>
  );
}
