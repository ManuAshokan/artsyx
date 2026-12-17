"use client";

import { useState, type FormEvent } from "react";
import { Info, Lock } from "lucide-react";
import { useMarketData } from "@/components/providers/market-data-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input, Label } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { formatPrice } from "@/lib/format";
import type { OrderType, Side } from "@/types/trading";
import { cn } from "@/lib/utils";

const ORDER_TYPES: { value: OrderType; label: string }[] = [
  { value: "MARKET", label: "Market" },
  { value: "LIMIT", label: "Limit" },
  { value: "SL", label: "SL" },
];

export function OrderTicket({ mode }: { mode: "PAPER" | "LIVE" }) {
  const { instruments, getQuote } = useMarketData();
  const isLive = mode === "LIVE";
  const [symbolId, setSymbolId] = useState(12027);
  const [side, setSide] = useState<Side>("BUY");
  const [orderType, setOrderType] = useState<OrderType>("LIMIT");
  const [qty, setQty] = useState("10");
  const [price, setPrice] = useState("");
  const [product, setProduct] = useState<"MIS" | "CNC">("MIS");
  const [notice, setNotice] = useState<string | null>(null);

  const equityInstruments = instruments.filter((item) => item.kind === "equity");
  const instrument = getQuote(symbolId) ?? equityInstruments[0] ?? instruments[0];
  if (!instrument) return null;
  const quantity = Number(qty) || 0;
  const effectivePrice =
    orderType === "MARKET" ? instrument.ltp : Number(price) || instrument.ltp;
  const estimatedValue = quantity * effectivePrice;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice(
      isLive
        ? "Live order placement is locked until broker integration and safeguards are complete (Phase 10). No order was sent."
        : `UI preview only — the paper execution engine arrives in Phase 9. A simulated ${side} order for ${quantity} ${instrument.symbol} was not recorded.`,
    );
  }

  return (
    <Card>
      <CardHeader>
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <CardTitle>{isLive ? "Live order ticket" : "Paper order ticket"}</CardTitle>
            <Badge variant={isLive ? "danger" : "accent"}>
              {isLive ? "Locked" : "Simulated"}
            </Badge>
          </div>
          <CardDescription>
            {isLive
              ? "Real orders stay disabled until Phase 10."
              : "Virtual orders never reach the broker."}
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent className="pt-4">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor={`instrument-${mode}`}>Instrument</Label>
            <Select
              id={`instrument-${mode}`}
              value={symbolId}
              onChange={(event) => {
                setSymbolId(Number(event.target.value));
                setNotice(null);
              }}
            >
              {equityInstruments.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.symbol} · {item.name}
                </option>
              ))}
            </Select>
          </div>

          <div className="grid grid-cols-1 gap-3 min-[430px]:grid-cols-2">
            <div>
              <span className="mb-1.5 block text-[11px] font-medium uppercase tracking-wider text-muted">
                Side
              </span>
              <div
                role="group"
                aria-label="Order side"
                className="grid grid-cols-2 gap-1 rounded-lg border border-border bg-surface-2/60 p-1"
              >
                <button
                  type="button"
                  aria-pressed={side === "BUY"}
                  onClick={() => {
                    setSide("BUY");
                    setNotice(null);
                  }}
                  className={cn(
                    "inline-flex min-h-10 items-center justify-center rounded-md py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400/60 sm:min-h-0",
                    side === "BUY"
                      ? "bg-emerald-500/20 text-emerald-300 ring-1 ring-inset ring-emerald-400/30"
                      : "text-muted hover:text-zinc-200",
                  )}
                >
                  Buy
                </button>
                <button
                  type="button"
                  aria-pressed={side === "SELL"}
                  onClick={() => {
                    setSide("SELL");
                    setNotice(null);
                  }}
                  className={cn(
                    "inline-flex min-h-10 items-center justify-center rounded-md py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400/60 sm:min-h-0",
                    side === "SELL"
                      ? "bg-rose-500/20 text-rose-300 ring-1 ring-inset ring-rose-400/30"
                      : "text-muted hover:text-zinc-200",
                  )}
                >
                  Sell
                </button>
              </div>
            </div>
            <div>
              <Label htmlFor={`product-${mode}`}>Product</Label>
              <Select
                id={`product-${mode}`}
                value={product}
                onChange={(event) => setProduct(event.target.value as "MIS" | "CNC")}
              >
                <option value="MIS">MIS · Intraday</option>
                <option value="CNC">CNC · Delivery</option>
              </Select>
            </div>
          </div>

          <div>
            <span className="mb-1.5 block text-[11px] font-medium uppercase tracking-wider text-muted">
              Order type
            </span>
            <div
              role="group"
              aria-label="Order type"
              className="inline-flex w-full items-center gap-1 rounded-lg border border-border bg-surface-2/60 p-1"
            >
              {ORDER_TYPES.map((type) => (
                <button
                  key={type.value}
                  type="button"
                  aria-pressed={orderType === type.value}
                  onClick={() => {
                    setOrderType(type.value);
                    setNotice(null);
                  }}
                  className={cn(
                    "inline-flex min-h-10 flex-1 items-center justify-center rounded-md px-2 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400/60 sm:min-h-0",
                    orderType === type.value
                      ? "bg-indigo-500/20 text-indigo-200 ring-1 ring-inset ring-indigo-400/30"
                      : "text-muted hover:text-zinc-200",
                  )}
                >
                  {type.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label htmlFor={`qty-${mode}`}>Quantity</Label>
              <Input
                id={`qty-${mode}`}
                type="number"
                min={1}
                step={1}
                value={qty}
                onChange={(event) => {
                  setQty(event.target.value);
                  setNotice(null);
                }}
              />
            </div>
            <div>
              <Label htmlFor={`price-${mode}`}>Price (₹)</Label>
              <Input
                id={`price-${mode}`}
                type="number"
                min={0}
                step="0.05"
                value={price}
                onChange={(event) => {
                  setPrice(event.target.value);
                  setNotice(null);
                }}
                placeholder={formatPrice(instrument.ltp)}
                disabled={orderType === "MARKET"}
              />
            </div>
          </div>

          <div className="space-y-1.5 rounded-lg border border-border bg-surface-2/40 p-3 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-muted">LTP</span>
              <span className="tabular-nums text-zinc-100">
                ₹{formatPrice(instrument.ltp)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted">Product</span>
              <span className="text-zinc-200">{product}</span>
            </div>
            <div className="flex items-center justify-between border-t border-border pt-2">
              <span className="text-muted">Estimated value</span>
              <span className="font-medium tabular-nums text-zinc-100">
                ₹{formatPrice(estimatedValue)}
              </span>
            </div>
          </div>

          {isLive ? (
            <div className="flex items-start gap-2 rounded-lg border border-rose-400/25 bg-rose-500/[0.07] p-3 text-[11px] leading-relaxed text-rose-200/90">
              <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
              <p>
                Live trading is locked. Broker connection, order safeguards and the
                confirmation flow are implemented in Phase 10.
              </p>
            </div>
          ) : null}

          {notice ? (
            <div
              role="status"
              aria-live="polite"
              className="flex items-start gap-2 rounded-lg border border-indigo-400/25 bg-indigo-500/10 p-3 text-[11px] leading-relaxed text-indigo-200"
            >
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
              <p>{notice}</p>
            </div>
          ) : null}

          <Button
            type="submit"
            variant={isLive ? "secondary" : side === "BUY" ? "success" : "danger"}
            className="w-full"
            disabled={isLive || quantity <= 0}
          >
            {isLive ? (
              <>
                <Lock className="h-4 w-4" aria-hidden />
                Live orders locked
              </>
            ) : side === "BUY" ? (
              "Simulate buy order"
            ) : (
              "Simulate sell order"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
