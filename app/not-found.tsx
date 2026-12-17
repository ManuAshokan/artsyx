import Link from "next/link";
import type { Metadata } from "next";
import { Search } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <div className="mx-auto max-w-lg rounded-xl border border-border bg-surface/90">
      <EmptyState
        icon={Search}
        title="Page not found"
        description="The page you are looking for does not exist in this workspace."
        action={
          <Link href="/" className={buttonVariants({ variant: "primary", size: "sm" })}>
            Back to dashboard
          </Link>
        }
      />
    </div>
  );
}
