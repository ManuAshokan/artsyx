import type { BadgeVariant } from "@/components/ui/badge";
import type {
  LogLevel,
  OrderStatus,
  SignalStatus,
  StrategyStatus,
  TeamRole,
} from "@/types/trading";

export const ORDER_STATUS_META: Record<
  OrderStatus,
  { label: string; variant: BadgeVariant }
> = {
  OPEN: { label: "Open", variant: "info" },
  PARTIAL: { label: "Partial", variant: "warning" },
  FILLED: { label: "Filled", variant: "success" },
  REJECTED: { label: "Rejected", variant: "danger" },
  CANCELLED: { label: "Cancelled", variant: "neutral" },
};

export const SIGNAL_STATUS_META: Record<
  SignalStatus,
  { label: string; variant: BadgeVariant }
> = {
  triggered: { label: "Triggered", variant: "success" },
  ignored: { label: "Ignored", variant: "neutral" },
  expired: { label: "Expired", variant: "warning" },
  "risk-rejected": { label: "Risk rejected", variant: "danger" },
};

export const STRATEGY_STATUS_META: Record<
  StrategyStatus,
  { label: string; variant: BadgeVariant; dot: string }
> = {
  running: { label: "Running", variant: "success", dot: "bg-emerald-400" },
  paused: { label: "Paused", variant: "warning", dot: "bg-amber-400" },
  draft: { label: "Draft", variant: "neutral", dot: "bg-zinc-500" },
  error: { label: "Error", variant: "danger", dot: "bg-rose-400" },
};

export const ROLE_VARIANT: Record<TeamRole, BadgeVariant> = {
  Owner: "accent",
  Trader: "info",
  Viewer: "neutral",
};

export const LOG_LEVEL_META: Record<
  LogLevel,
  { label: string; dot: string; text: string }
> = {
  info: { label: "INFO", dot: "bg-sky-400", text: "text-sky-300" },
  signal: { label: "SIGNAL", dot: "bg-indigo-400", text: "text-indigo-300" },
  warn: { label: "WARN", dot: "bg-amber-400", text: "text-amber-300" },
  error: { label: "ERROR", dot: "bg-rose-400", text: "text-rose-300" },
};
