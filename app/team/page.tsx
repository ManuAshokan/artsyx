import type { Metadata } from "next";
import { TeamWorkspace } from "@/components/team/team-workspace";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = {
  title: "Team & Settings",
};

export default function TeamPage() {
  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Workspace"
        title="Team & Settings"
        description="Team members, roles, broker connection and application settings. None of these controls persist yet."
        actions={<Badge variant="warning">Placeholder · Phase 7</Badge>}
      />
      <TeamWorkspace />
    </div>
  );
}
