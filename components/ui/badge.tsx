import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export type BadgeVariant =
  | "neutral"
  | "success"
  | "danger"
  | "warning"
  | "info"
  | "accent"
  | "outline";

const VARIANTS: Record<BadgeVariant, string> = {
  neutral: "border-zinc-500/25 bg-zinc-500/10 text-zinc-300",
  success: "border-emerald-400/25 bg-emerald-400/10 text-emerald-300",
  danger: "border-rose-400/25 bg-rose-400/10 text-rose-300",
  warning: "border-amber-400/25 bg-amber-400/10 text-amber-300",
  info: "border-sky-400/25 bg-sky-400/10 text-sky-300",
  accent: "border-indigo-400/25 bg-indigo-400/10 text-indigo-300",
  outline: "border-border bg-transparent text-zinc-300",
};

export function Badge({
  variant = "neutral",
  className,
  ...props
}: HTMLAttributes<HTMLSpanElement> & { variant?: BadgeVariant }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 whitespace-nowrap rounded-md border px-1.5 py-0.5 text-[11px] font-medium leading-4",
        VARIANTS[variant],
        className,
      )}
      {...props}
    />
  );
}

export function Dot({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn("inline-block h-1.5 w-1.5 rounded-full bg-current", className)}
    />
  );
}
