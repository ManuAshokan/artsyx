import type { Metadata } from "next";
import { StrategiesBoard } from "@/components/strategies/strategies-board";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/ui/page-header";
import { STRATEGIES } from "@/lib/mock/strategies";

export const metadata: Metadata = {
  title: "Strategies",
};

export default function StrategiesPage() {
  const running = STRATEGIES.filter((strategy) => strategy.status === "running").length;

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Automation"
        title="Strategies"
        description="Configured paper strategies, their generated signals and execution logs. All activity shown is simulated."
        actions={
          <>
            <Badge variant="success">{running} running</Badge>
            <Badge variant="neutral">{STRATEGIES.length} strategies</Badge>
          </>
        }
      />
      <StrategiesBoard />
    </div>
  );
}
