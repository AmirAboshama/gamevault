export default function GameGridSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {Array.from({ length: 8 }, (_, i) => (
        <div key={i} className="animate-pulse rounded-xl border border-ludex-border bg-ludex-surface p-3">
          <div className="h-36 w-full rounded-lg bg-ludex-surface-alt" />
          <div className="mt-3 h-4 w-3/4 rounded bg-ludex-surface-alt" />
          <div className="mt-2 h-3 w-full rounded bg-ludex-surface-alt" />
          <div className="mt-2 h-3 w-5/6 rounded bg-ludex-surface-alt" />
          <div className="mt-3 h-6 w-full rounded bg-ludex-surface-alt" />
        </div>
      ))}
    </div>
  );
}
