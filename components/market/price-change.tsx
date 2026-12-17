import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";

export function PriceChange({
  change,
  changePercent,
  showAbsolute = true,
  size = "md",
  className,
}: {
  change: number;
  changePercent: number;
  showAbsolute?: boolean;
  size?: "sm" | "md";
  className?: string;
}) {
  const positive = change > 0;
  const negative = change < 0;
  const sign = positive ? "+" : negative ? "−" : "";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 font-medium tabular-nums",
        size === "sm" ? "text-[11px]" : "text-xs",
        positive ? "text-up" : negative ? "text-down" : "text-muted",
        className,
      )}
    >
      {showAbsolute ? (
        <span>
          {sign}
          {formatPrice(Math.abs(change))}
        </span>
      ) : null}
      <span>
        ({sign}
        {Math.abs(changePercent).toFixed(2)}%)
      </span>
    </span>
  );
}
