export default function ReviewsSectionSkeleton() {
  return (
    <div className="animate-pulse space-y-4">
      <div className="rounded-xl border border-ludex-border bg-ludex-surface p-4">
        <div className="h-4 w-32 rounded bg-ludex-surface-alt" />
        <div className="mt-3 h-24 w-full rounded bg-ludex-surface-alt" />
      </div>
      {Array.from({ length: 2 }, (_, i) => (
        <div key={i} className="rounded-xl border border-ludex-border bg-ludex-surface p-4">
          <div className="h-4 w-40 rounded bg-ludex-surface-alt" />
          <div className="mt-3 h-3 w-full rounded bg-ludex-surface-alt" />
          <div className="mt-2 h-3 w-5/6 rounded bg-ludex-surface-alt" />
        </div>
      ))}
    </div>
  );
}
