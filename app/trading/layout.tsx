import { TradingSubnav } from "@/components/trading/trading-subnav";

export default function TradingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="space-y-5">
      <TradingSubnav />
      {children}
    </div>
  );
}
