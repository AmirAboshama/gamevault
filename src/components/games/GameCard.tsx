import Link from "next/link";
import CoverArt from "@/components/games/CoverArt";
import StarRating from "@/components/ui/StarRating";
import type { GameSummary } from "@/types/game";

export default function GameCard({ game }: { game: GameSummary }) {
  return (
    <Link
      href={`/games/${game.slug}`}
      className="group rounded-xl border border-ludex-border bg-ludex-surface p-3 transition-transform hover:-translate-y-0.5 hover:border-ludex-accent/60"
    >
      <CoverArt title={game.title} category={game.category} src={game.coverImage} />

      <div className="mt-3 flex items-start justify-between gap-2">
        <h3 className="font-semibold text-white leading-snug">{game.title}</h3>
        <span className="shrink-0 rounded-full bg-ludex-surface-alt px-2 py-0.5 text-xs font-medium text-ludex-muted">
          Free
        </span>
      </div>

      <p className="mt-1.5 line-clamp-2 text-sm text-ludex-muted">{game.shortDescription}</p>

      <div className="mt-3 flex items-center justify-between text-xs text-ludex-muted">
        <span className="rounded-full bg-ludex-surface-alt px-2 py-1">{game.genre}</span>
        <span className="rounded-full bg-ludex-surface-alt px-2 py-1">{game.platform}</span>
      </div>

      <div className="mt-3 flex items-center gap-2 border-t border-ludex-border pt-3">
        {game.reviewCount > 0 ? (
          <>
            <StarRating value={game.avgRating} />
            <span className="text-xs text-ludex-muted">({game.reviewCount})</span>
          </>
        ) : (
          <span className="text-xs text-ludex-muted">No ratings yet</span>
        )}
      </div>
    </Link>
  );
}
