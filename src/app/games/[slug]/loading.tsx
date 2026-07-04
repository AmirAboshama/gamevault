export default function Loading() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <div className="h-4 w-32 animate-pulse rounded bg-ludex-surface-alt" />
      <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-[280px_1fr]">
        <div className="h-56 w-full animate-pulse rounded-lg bg-ludex-surface-alt sm:h-72" />
        <div>
          <div className="h-7 w-2/3 animate-pulse rounded bg-ludex-surface-alt" />
          <div className="mt-4 h-4 w-1/3 animate-pulse rounded bg-ludex-surface-alt" />
          <div className="mt-6 h-24 w-full animate-pulse rounded bg-ludex-surface-alt" />
        </div>
      </div>
    </div>
  );
}
