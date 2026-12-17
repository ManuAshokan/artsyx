"use client";

import Link from "next/link";
import { useEffect } from "react";
import { RotateCcw, TriangleAlert } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";

export default function Error({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-rose-400/25 bg-rose-400/10 text-rose-300">
        <TriangleAlert className="h-5 w-5" aria-hidden />
      </div>
      <h2 className="text-lg font-semibold text-zinc-100">Something went wrong</h2>
      <p className="mt-1 max-w-md text-sm text-muted">
        This screen failed to render. Try again, or return to the dashboard.
      </p>
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
        <Button variant="primary" onClick={() => retry()}>
          <RotateCcw className="h-4 w-4" aria-hidden />
          Try again
        </Button>
        <Link href="/" className={buttonVariants({ variant: "outline" })}>
          Back to dashboard
        </Link>
      </div>
    </div>
  );
}
