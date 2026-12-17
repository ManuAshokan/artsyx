import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const VARIANTS = {
  primary:
    "bg-indigo-500 text-white hover:bg-indigo-400 shadow-[0_1px_0_0_rgba(255,255,255,0.16)_inset]",
  secondary: "border border-border bg-surface-2/70 text-zinc-100 hover:bg-slate-700/50",
  outline: "border border-border bg-transparent text-zinc-200 hover:bg-surface-2",
  ghost: "bg-transparent text-zinc-300 hover:bg-surface-2 hover:text-zinc-100",
  danger: "bg-rose-500/90 text-white hover:bg-rose-500",
  success: "bg-emerald-500/90 text-emerald-950 hover:bg-emerald-400",
} as const;

const SIZES = {
  sm: "h-9 gap-1.5 px-2.5 text-xs sm:h-8",
  md: "h-10 gap-2 px-3.5 text-sm sm:h-9",
  lg: "h-11 gap-2 px-4 text-sm sm:h-10",
  icon: "h-10 w-10 p-0 sm:h-9 sm:w-9",
} as const;

export type ButtonVariant = keyof typeof VARIANTS;
export type ButtonSize = keyof typeof SIZES;

export function buttonVariants({
  variant = "secondary",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}) {
  return cn(
    "inline-flex shrink-0 items-center justify-center rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400/60 focus-visible:ring-offset-2 focus-visible:ring-offset-bg disabled:pointer-events-none disabled:opacity-50",
    VARIANTS[variant],
    SIZES[size],
    className,
  );
}

export function Button({
  variant = "secondary",
  size = "md",
  className,
  type = "button",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
}) {
  return (
    <button
      type={type}
      className={buttonVariants({ variant, size, className })}
      {...props}
    />
  );
}
