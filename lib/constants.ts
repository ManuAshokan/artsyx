import type { LucideIcon } from "lucide-react";
import {
  Briefcase,
  CandlestickChart,
  ClipboardList,
  History,
  LayoutDashboard,
  NotebookPen,
  Radio,
  Users,
  Workflow,
} from "lucide-react";

export type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
};

export type NavGroup = {
  label: string;
  items: NavItem[];
};

export const NAV_GROUPS: NavGroup[] = [
  {
    label: "Overview",
    items: [{ href: "/", label: "Dashboard", icon: LayoutDashboard }],
  },
  {
    label: "Markets",
    items: [{ href: "/charts", label: "Charts", icon: CandlestickChart }],
  },
  {
    label: "Automation",
    items: [{ href: "/strategies", label: "Strategies", icon: Workflow }],
  },
  {
    label: "Trading",
    items: [
      { href: "/trading/paper", label: "Paper Trading", icon: NotebookPen },
      { href: "/trading/live", label: "Live Trading", icon: Radio },
      { href: "/trading/orders", label: "Orders", icon: ClipboardList },
      { href: "/trading/positions", label: "Positions", icon: Briefcase },
      { href: "/trading/history", label: "History", icon: History },
    ],
  },
  {
    label: "Workspace",
    items: [{ href: "/team", label: "Team & Settings", icon: Users }],
  },
];

export const PAGE_TITLES: Record<string, string> = {
  "/": "Dashboard",
  "/charts": "Charts",
  "/strategies": "Strategies",
  "/trading/paper": "Paper Trading",
  "/trading/live": "Live Trading",
  "/trading/orders": "Orders",
  "/trading/positions": "Positions",
  "/trading/history": "Trade History",
  "/team": "Team & Settings",
};

export function getPageTitle(pathname: string) {
  if (PAGE_TITLES[pathname]) return PAGE_TITLES[pathname];
  const match = Object.keys(PAGE_TITLES)
    .filter((key) => key !== "/" && pathname.startsWith(key))
    .sort((a, b) => b.length - a.length)[0];
  return match ? PAGE_TITLES[match] : "Workspace";
}

export const TRADING_MODES = ["PAPER", "LIVE"] as const;
