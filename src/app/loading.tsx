import GameGridSkeleton from "@/components/games/GameGridSkeleton";

export default function Loading() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-6">
        <div className="h-7 w-40 animate-pulse rounded bg-ludex-surface-alt" />
        <div className="mt-2 h-4 w-56 animate-pulse rounded bg-ludex-surface-alt" />
      </div>
      <GameGridSkeleton />
    </div>
  );
}
