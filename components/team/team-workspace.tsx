"use client";

import { useState } from "react";
import {
  Check,
  KeyRound,
  Lock,
  Plug,
  Save,
  Settings,
  ShieldCheck,
  UserPlus,
  X,
} from "lucide-react";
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
import { Segmented, type SegmentedOption } from "@/components/ui/segmented";
import { Table, TBody, TD, TH, THead, TR } from "@/components/ui/table";
import { formatAgo } from "@/lib/format";
import { MOCK_NOW } from "@/lib/market-data/mock-data";
import {
  PERMISSIONS,
  ROLE_SUMMARIES,
  TEAM,
  TEAM_MEMBERS,
} from "@/lib/mock/team";
import { ROLE_VARIANT } from "@/lib/status";
import type { TeamMember } from "@/types/trading";

type Tab = "members" | "roles" | "broker" | "settings";

const TABS: SegmentedOption<Tab>[] = [
  { value: "members", label: "Members", count: TEAM_MEMBERS.length },
  { value: "roles", label: "Roles & Permissions" },
  { value: "broker", label: "Broker Connection" },
  { value: "settings", label: "Settings" },
];

const MEMBER_STATUS_META: Record<
  TeamMember["status"],
  { label: string; variant: "success" | "warning" | "neutral" }
> = {
  active: { label: "Active", variant: "success" },
  invited: { label: "Invited", variant: "warning" },
  suspended: { label: "Suspended", variant: "neutral" },
};

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function MembersTab() {
  return (
    <Card>
      <CardHeader>
        <div>
          <CardTitle>Team members</CardTitle>
          <CardDescription>
            {TEAM.name} · {TEAM.plan}
          </CardDescription>
        </div>
        <Button
          variant="secondary"
          size="sm"
          disabled
          title="Invitations arrive with team authentication in Phase 7"
        >
          <UserPlus className="h-3.5 w-3.5" aria-hidden />
          Invite member
        </Button>
      </CardHeader>
      <CardContent className="p-0 pt-3 sm:p-0 sm:pt-3">
        <Table className="min-w-[560px]">
          <THead>
            <TR className="hover:bg-transparent">
              <TH>Member</TH>
              <TH>Role</TH>
              <TH>Status</TH>
              <TH>Last active</TH>
            </TR>
          </THead>
          <TBody>
            {TEAM_MEMBERS.map((member) => {
              const statusMeta = MEMBER_STATUS_META[member.status];
              return (
                <TR key={member.id}>
                  <TD>
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-500/15 text-[11px] font-semibold text-indigo-200 ring-1 ring-inset ring-indigo-400/25">
                        {initials(member.name)}
                      </span>
                      <span>
                        <span className="block text-[13px] font-medium text-zinc-100">
                          {member.name}
                        </span>
                        <span className="block text-[11px] text-muted">
                          {member.email}
                        </span>
                      </span>
                    </div>
                  </TD>
                  <TD>
                    <Badge variant={ROLE_VARIANT[member.role]}>{member.role}</Badge>
                  </TD>
                  <TD>
                    <Badge variant={statusMeta.variant}>{statusMeta.label}</Badge>
                  </TD>
                  <TD className="text-xs text-muted">
                    {member.lastActive === null
                      ? "Invitation pending"
                      : formatAgo(member.lastActive, MOCK_NOW)}
                  </TD>
                </TR>
              );
            })}
          </TBody>
        </Table>
      </CardContent>
      <div className="border-t border-border px-4 py-3 text-[11px] leading-relaxed text-muted sm:px-5">
        Members and roles are placeholder data. Server-side authentication and
        authorization arrive with PostgreSQL in Phase 7.
      </div>
    </Card>
  );
}

function RolesTab() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {ROLE_SUMMARIES.map((summary) => (
          <Card key={summary.role} className="p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <Badge variant={ROLE_VARIANT[summary.role]}>{summary.role}</Badge>
              <span className="text-[11px] text-muted">
                {summary.count} {summary.count === 1 ? "member" : "members"}
              </span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-muted">
              {summary.description}
            </p>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <div>
            <CardTitle>Permission matrix</CardTitle>
            <CardDescription>
              Enforced on the server. Hiding UI controls is never sufficient.
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="p-0 pt-3 sm:p-0 sm:pt-3">
          <Table className="min-w-[460px]">
            <THead>
              <TR className="hover:bg-transparent">
                <TH>Permission</TH>
                <TH className="text-center">Owner</TH>
                <TH className="text-center">Trader</TH>
                <TH className="text-center">Viewer</TH>
              </TR>
            </THead>
            <TBody>
              {PERMISSIONS.map((permission) => (
                <TR key={permission.label}>
                  <TD className="text-[13px] text-zinc-200">{permission.label}</TD>
                  {(["Owner", "Trader", "Viewer"] as const).map((role) => {
                    const allowed = permission.roles[role];
                    return (
                      <TD key={role} className="text-center">
                        {allowed ? (
                          <Check
                            className="mx-auto h-4 w-4 text-emerald-400"
                            aria-label="Allowed"
                          />
                        ) : (
                          <X
                            className="mx-auto h-4 w-4 text-muted/60"
                            aria-label="Not allowed"
                          />
                        )}
                      </TD>
                    );
                  })}
                </TR>
              ))}
            </TBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

function BrokerTab() {
  return (
    <div className="space-y-4">
      <div className="flex items-start gap-2.5 rounded-xl border border-amber-400/20 bg-amber-400/[0.06] p-4 text-xs leading-relaxed text-amber-200/90">
        <Plug className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
        <p>
          <span className="font-semibold text-amber-200">Broker not connected.</span>{" "}
          Secure Sahi authentication is implemented in Phase 3. Credentials must stay in
          server-side environment variables and are never sent to the browser.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface-2/70 text-accent">
                <KeyRound className="h-4 w-4" aria-hidden />
              </span>
              <div>
                <CardTitle>Sahi credentials</CardTitle>
                <CardDescription>Server-only · stored in .env.local</CardDescription>
              </div>
            </div>
            <Badge variant="warning">Phase 3</Badge>
          </CardHeader>
          <CardContent className="space-y-4 pt-4">
            <div>
              <Label htmlFor="sahi-api-key">API key</Label>
              <Input
                id="sahi-api-key"
                type="password"
                disabled
                placeholder="••••••••••••••••"
                autoComplete="off"
              />
            </div>
            <div>
              <Label htmlFor="sahi-api-secret">API secret</Label>
              <Input
                id="sahi-api-secret"
                type="password"
                disabled
                placeholder="••••••••••••••••"
                autoComplete="off"
              />
            </div>
            <div>
              <Label htmlFor="sahi-totp">TOTP secret</Label>
              <Input
                id="sahi-totp"
                type="password"
                disabled
                placeholder="Server-side only"
                autoComplete="off"
              />
            </div>
            <Button variant="primary" className="w-full" disabled>
              <Lock className="h-4 w-4" aria-hidden />
              Save &amp; connect · Phase 3
            </Button>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <div>
                <CardTitle>Connection status</CardTitle>
                <CardDescription>Sahi broker API</CardDescription>
              </div>
              <Badge variant="warning">Not connected</Badge>
            </CardHeader>
            <CardContent className="space-y-2.5 pt-3 text-xs">
              {[
                { label: "Provider", value: "Sahi Broker API" },
                { label: "API base URL", value: "Not configured" },
                { label: "Access token", value: "Not issued" },
                { label: "Token expiry", value: "—" },
                { label: "WebSocket", value: "Offline" },
                { label: "Last checked", value: "Never" },
              ].map((row) => (
                <div key={row.label} className="flex items-center justify-between gap-3">
                  <span className="text-muted">{row.label}</span>
                  <span className="text-right font-medium text-zinc-300">
                    {row.value}
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-4 w-4 text-emerald-400" aria-hidden />
                <CardTitle>Security rules</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="pt-3">
              <ul className="space-y-2 text-[11px] leading-relaxed text-muted">
                {[
                  "Never prefix broker credentials with NEXT_PUBLIC_.",
                  "Never commit .env.local or production secrets to Git.",
                  "Never expose API secrets, TOTP values or access tokens to the browser.",
                  "Redact credentials and tokens from logs and screenshots.",
                  "Revoke or regenerate credentials if they are exposed.",
                ].map((rule) => (
                  <li key={rule} className="flex items-start gap-2">
                    <Check
                      className="mt-0.5 h-3 w-3 shrink-0 text-emerald-400"
                      aria-hidden
                    />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function SettingsTab() {
  const fields = [
    { id: "workspace-name", label: "Workspace name", value: TEAM.name },
    { id: "base-currency", label: "Base currency", value: "INR (₹)" },
    { id: "timezone", label: "Timezone", value: "Asia/Kolkata (IST)" },
    { id: "default-mode", label: "Default trading mode", value: "Paper" },
    { id: "default-timeframe", label: "Default chart timeframe", value: "3m" },
    { id: "data-provider", label: "Market data provider", value: "Sahi · pending Phase 4" },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface-2/70 text-zinc-300">
              <Settings className="h-4 w-4" aria-hidden />
            </span>
            <div>
              <CardTitle>Workspace settings</CardTitle>
              <CardDescription>Read-only preview · persistence lands in Phase 7</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4 pt-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {fields.map((field) => (
              <div key={field.id}>
                <Label htmlFor={field.id}>{field.label}</Label>
                <Input id={field.id} value={field.value} readOnly disabled />
              </div>
            ))}
          </div>
          <Button variant="secondary" className="w-full" disabled>
            <Save className="h-4 w-4" aria-hidden />
            Save settings · Phase 7
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div>
            <CardTitle>Workspace defaults</CardTitle>
            <CardDescription>Planned behaviour for team members</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="space-y-3 pt-3 text-xs">
          {[
            {
              label: "Paper vs live mode",
              value: "Explicit mode selection; paper actions can never reach live endpoints.",
            },
            {
              label: "Live order confirmation",
              value: "Live orders will require explicit confirmation and server-side authorization.",
            },
            {
              label: "Audit trail",
              value: "User actions, strategy decisions and broker responses are logged.",
            },
            {
              label: "Broker account model",
              value: "Shared vs per-user Sahi credentials is still an open decision.",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-lg border border-border/70 bg-surface-2/40 p-3"
            >
              <p className="font-medium text-zinc-200">{item.label}</p>
              <p className="mt-1 leading-relaxed text-muted">{item.value}</p>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

export function TeamWorkspace() {
  const [tab, setTab] = useState<Tab>("members");

  return (
    <div className="space-y-5">
      <Segmented
        options={TABS}
        value={tab}
        onChange={setTab}
        ariaLabel="Team and settings sections"
      />
      {tab === "members" ? <MembersTab /> : null}
      {tab === "roles" ? <RolesTab /> : null}
      {tab === "broker" ? <BrokerTab /> : null}
      {tab === "settings" ? <SettingsTab /> : null}
      <p className="text-[11px] text-muted">
        Team members, roles and settings are placeholder data until PostgreSQL and team
        authentication are added in Phase 7.
      </p>
    </div>
  );
}
