import type { Permission, TeamMember } from "@/types/trading";
import { MOCK_NOW } from "./market";

export const TEAM = {
  name: "Artsyx Trading Desk",
  plan: "Prototype workspace",
  createdAt: MOCK_NOW - 30 * 86_400,
} as const;

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "USR-001",
    name: "Aarav Sharma",
    email: "aarav@artsyx.in",
    role: "Owner",
    status: "active",
    lastActive: MOCK_NOW - 3 * 60,
  },
  {
    id: "USR-002",
    name: "Priya Nair",
    email: "priya@artsyx.in",
    role: "Trader",
    status: "active",
    lastActive: MOCK_NOW - 22 * 60,
  },
  {
    id: "USR-003",
    name: "Rohan Mehta",
    email: "rohan@artsyx.in",
    role: "Trader",
    status: "active",
    lastActive: MOCK_NOW - 2 * 3600,
  },
  {
    id: "USR-004",
    name: "Neha Kapoor",
    email: "neha@artsyx.in",
    role: "Viewer",
    status: "invited",
    lastActive: null,
  },
  {
    id: "USR-005",
    name: "Vikram Iyer",
    email: "vikram@artsyx.in",
    role: "Viewer",
    status: "suspended",
    lastActive: MOCK_NOW - 6 * 86_400,
  },
];

export const PERMISSIONS: Permission[] = [
  {
    label: "View dashboards and reports",
    roles: { Owner: true, Trader: true, Viewer: true },
  },
  {
    label: "Configure strategies",
    roles: { Owner: true, Trader: true, Viewer: false },
  },
  {
    label: "Place paper orders",
    roles: { Owner: true, Trader: true, Viewer: false },
  },
  {
    label: "Place live orders",
    roles: { Owner: true, Trader: true, Viewer: false },
  },
  {
    label: "Manage broker connection",
    roles: { Owner: true, Trader: false, Viewer: false },
  },
  {
    label: "Manage team and roles",
    roles: { Owner: true, Trader: false, Viewer: false },
  },
  {
    label: "View audit logs",
    roles: { Owner: true, Trader: false, Viewer: true },
  },
];

export const ROLE_SUMMARIES: {
  role: "Owner" | "Trader" | "Viewer";
  description: string;
  count: number;
}[] = [
  {
    role: "Owner",
    description: "Full access to the workspace, broker connection and team settings.",
    count: TEAM_MEMBERS.filter((member) => member.role === "Owner").length,
  },
  {
    role: "Trader",
    description: "Can manage permitted strategies and place authorized orders.",
    count: TEAM_MEMBERS.filter((member) => member.role === "Trader").length,
  },
  {
    role: "Viewer",
    description: "Read-only access to dashboards and reports. No order placement.",
    count: TEAM_MEMBERS.filter((member) => member.role === "Viewer").length,
  },
];

export const LIVE_READINESS = [
  { label: "Sahi authentication tested", status: "done" as const },
  { label: "Secure server-side Sahi client (Phase 3)", status: "pending" as const },
  { label: "LTP and historical candle APIs (Phase 4)", status: "pending" as const },
  { label: "Persistent WebSocket service (Phase 6)", status: "pending" as const },
  { label: "PostgreSQL and team roles (Phase 7)", status: "pending" as const },
  { label: "Strategy engine (Phase 8)", status: "pending" as const },
  { label: "Paper trading validation (Phase 9)", status: "pending" as const },
  {
    label: "Order safeguards & reconciliation (Phase 10)",
    status: "pending" as const,
  },
];
