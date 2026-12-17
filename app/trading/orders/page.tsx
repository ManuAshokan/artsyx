import type { Metadata } from "next";
import { OrdersTable } from "@/components/trading/orders-table";
import { PageHeader } from "@/components/ui/page-header";
import { ORDERS } from "@/lib/mock/account";

export const metadata: Metadata = {
  title: "Orders",
};

export default function OrdersPage() {
  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Trading"
        title="Orders"
        description="Application order records across paper and live modes. All records shown here are simulated."
      />
      <OrdersTable orders={ORDERS} />
    </div>
  );
}
