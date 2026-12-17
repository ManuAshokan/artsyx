import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AppShell } from "@/components/layout/app-shell";
import { MarketDataProvider } from "@/components/providers/market-data-provider";
import { getInitialMarketSnapshot } from "@/lib/market-data/mock-data";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Artsyx — Trading Desk",
    template: "%s · Artsyx",
  },
  description:
    "Team trading workspace for market data, charts, strategies and order execution. Prototype UI with simulated data.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const initialMarketSnapshot = getInitialMarketSnapshot();

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full font-sans">
        <MarketDataProvider initialSnapshot={initialMarketSnapshot}>
          <AppShell>{children}</AppShell>
        </MarketDataProvider>
      </body>
    </html>
  );
}
