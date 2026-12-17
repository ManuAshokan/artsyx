"use client";

import { cn } from "@/lib/utils";

export type SegmentedOption<T extends string> = {
  value: T;
  label: string;
  count?: number;
};

export function Segmented<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  size = "md",
  className,
}: {
  options: SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel: string;
  size?: "sm" | "md";
  className?: string;
}) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={cn(
        "inline-flex max-w-full flex-wrap items-center gap-1 rounded-lg border border-border bg-surface-2/60 p-1",
        className,
      )}
    >
      {options.map((option) => {
        const active = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.value)}
            className={cn(
              "inline-flex min-h-9 items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400/60 sm:min-h-0",
              size === "sm"
                ? "px-2.5 py-1.5 text-[11px] sm:px-2 sm:py-0.5"
                : "px-3 py-2 text-xs sm:px-2.5 sm:py-1",
              active
                ? "bg-indigo-500/20 text-indigo-200 ring-1 ring-inset ring-indigo-400/30"
                : "text-muted hover:bg-white/[0.04] hover:text-zinc-200",
            )}
          >
            {option.label}
            {option.count !== undefined ? (
              <span className="ml-1 text-[10px] opacity-70">{option.count}</span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
