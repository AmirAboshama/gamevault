"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto flex max-w-6xl flex-col items-center px-4 py-24 text-center sm:px-6">
      <h1 className="text-xl font-semibold text-white">Something went wrong</h1>
      <p className="mt-2 max-w-md text-sm text-ludex-muted">
        We couldn&apos;t load this page. This usually means the database isn&apos;t reachable —
        double-check <code className="rounded bg-ludex-surface-alt px-1">MONGODB_URI</code> in your
        environment.
      </p>
      <button
        onClick={reset}
        className="mt-6 rounded-full bg-ludex-accent px-4 py-2 text-sm font-medium text-ludex-accent-ink hover:opacity-90"
      >
        Try again
      </button>
    </div>
  );
}
