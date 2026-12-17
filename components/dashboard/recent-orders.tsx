import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Table, TBody, TD, TH, THead, TR } from "@/components/ui/table";
import { formatPrice, formatTime } from "@/lib/format";
import { ORDERS } from "@/lib/mock/account";
import { ORDER_STATUS_META } from "@/lib/status";
import { cn } from "@/lib/utils";

export function RecentOrders() {
  const orders = [...ORDERS].sort((a, b) => b.placedAt - a.placedAt).slice(0, 5);

  return (
    <Card>
      <CardHeader>
        <div>
          <CardTitle>Recent orders</CardTitle>
          <CardDescription>Latest simulated paper orders</CardDescription>
        </div>
        <Link
          href="/trading/orders"
          className="-my-2 inline-flex items-center py-2 text-xs font-medium text-indigo-300 transition-colors hover:text-indigo-200"
        >
          View all →
        </Link>
      </CardHeader>
      <CardContent className="p-0 pt-3 sm:p-0 sm:pt-3">
        <Table className="min-w-[560px]">
          <THead>
            <TR className="hover:bg-transparent">
              <TH>Time</TH>
              <TH>Instrument</TH>
              <TH>Side</TH>
              <TH className="text-right">Qty</TH>
              <TH className="text-right">Price</TH>
              <TH>Status</TH>
            </TR>
          </THead>
          <TBody>
            {orders.map((order) => {
              const meta = ORDER_STATUS_META[order.status];
              return (
                <TR key={order.id}>
                  <TD className="text-xs tabular-nums text-muted">
                    {formatTime(order.placedAt)}
                  </TD>
                  <TD>
                    <span className="font-medium text-zinc-100">{order.symbol}</span>
                    <span className="block text-[11px] text-muted">
                      {order.type} · {order.strategy ?? "Manual"}
                    </span>
                  </TD>
                  <TD>
                    <span
                      className={cn(
                        "text-xs font-semibold",
                        order.side === "BUY" ? "text-up" : "text-down",
                      )}
                    >
                      {order.side}
                    </span>
                  </TD>
                  <TD className="text-right tabular-nums">
                    {order.filledQty}/{order.qty}
                  </TD>
                  <TD className="text-right tabular-nums">{formatPrice(order.price)}</TD>
                  <TD>
                    <Badge variant={meta.variant}>{meta.label}</Badge>
                  </TD>
                </TR>
              );
            })}
          </TBody>
        </Table>
      </CardContent>
    </Card>
  );
}
