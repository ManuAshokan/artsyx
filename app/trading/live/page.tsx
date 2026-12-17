import type { Metadata } from "next";
import Link from "next/link";
import {
  Circle,
  CircleCheck,
  Lock,
  Radio,
  ShieldAlert,
  Wallet,
} from "lucide-react";
import { StatCard } from "@/components/dashboard/stat-card";
import { OrderTicket } from "@/components/trading/order-ticket";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";
import { LIVE_READINESS } from "@/lib/mock/team";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Live Trading",
};

export default function LiveTradingPage() {
  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Trading"
        title="Live Trading"
        description="Broker-backed order execution. Locked until broker integration and every safeguard are complete."
        actions={<Badge variant="danger">Locked · Phase 10</Badge>}
      />

      <div className="flex items-start gap-2.5 rounded-xl border border-rose-400/25 bg-rose-500/[0.07] p-4 text-xs leading-relaxed text-rose-200/90">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
        <p>
          <span className="font-semibold text-rose-200">Live trading is disabled.</span>{" "}
          No Sahi broker connection exists yet and no real order can be submitted from
          this interface. Live execution uses a separate code path from paper trading
          and requires explicit mode selection and confirmation.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Live account funds" value="—" hint="Broker not connected" icon={Wallet} />
        <StatCard label="Live positions" value="0" hint="Available after Phase 10" icon={Radio} />
        <StatCard label="Live orders today" value="0" hint="No live route enabled" icon={Lock} />
        <StatCard label="Trading mode" value="Locked" hint="Paper mode is active" icon={ShieldAlert} tone="down" />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <div className="min-w-0 xl:col-span-1">
          <OrderTicket mode="LIVE" />
        </div>

        <div className="min-w-0 space-y-4 xl:col-span-2">
          <Card>
            <CardHeader>
              <div>
                <CardTitle>Live readiness checklist</CardTitle>
                <CardDescription>
                  Every item must be complete before live order placement is enabled.
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-1 pt-3">
              {LIVE_READINESS.map((item) => {
                const done = item.status === "done";
                return (
                  <div
                    key={item.label}
                    className="flex items-center justify-between gap-3 border-b border-white/[0.04] py-2.5 last:border-b-0 last:pb-0"
                  >
                    <div className="flex items-center gap-2.5">
                      {done ? (
                        <CircleCheck
                          className="h-4 w-4 shrink-0 text-emerald-400"
                          aria-hidden
                        />
                      ) : (
                        <Circle className="h-4 w-4 shrink-0 text-muted/60" aria-hidden />
                      )}
                      <span
                        className={cn(
                          "text-[13px]",
                          done ? "text-zinc-200" : "text-muted",
                        )}
                      >
                        {item.label}
                      </span>
                    </div>
                    <Badge variant={done ? "success" : "neutral"}>
                      {done ? "Done" : "Pending"}
                    </Badge>
                  </div>
                );
              })}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div>
                <CardTitle>Broker account</CardTitle>
                <CardDescription>Sahi connection status</CardDescription>
              </div>
              <Badge variant="warning">Not connected</Badge>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-x-4 gap-y-3 pt-3 sm:grid-cols-4">
              {[
                { label: "Provider", value: "Sahi" },
                { label: "Account", value: "—" },
                { label: "Auth token", value: "Not issued" },
                { label: "WebSocket", value: "Offline" },
              ].map((item) => (
                <div key={item.label}>
                  <p className="text-[10px] font-medium uppercase tracking-wider text-muted">
                    {item.label}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-zinc-200">
                    {item.value}
                  </p>
                </div>
              ))}
              <div className="col-span-2 mt-1 sm:col-span-4">
                <Link
                  href="/team"
                  className="text-xs font-medium text-indigo-300 transition-colors hover:text-indigo-200"
                >
                  Manage broker connection →
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
