import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import CoverArt from "@/components/games/CoverArt";
import ReviewsSection from "@/components/reviews/ReviewsSection";
import ReviewsSectionSkeleton from "@/components/reviews/ReviewsSectionSkeleton";
import StarRating from "@/components/ui/StarRating";
import { getGameBySlug } from "@/lib/data/games";
import { CATEGORY_LABELS } from "@/types/game";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const game = await getGameBySlug(params.slug);
  return { title: game ? game.title : "Game not found" };
}

export default async function GameDetailPage({ params }: { params: { slug: string } }) {
  const game = await getGameBySlug(params.slug);
  if (!game) notFound();

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <Link href={`/?category=${game.category}`} className="text-sm text-ludex-muted hover:text-white">
        ← Back to {CATEGORY_LABELS[game.category]}
      </Link>

      <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-[280px_1fr]">
        <CoverArt title={game.title} category={game.category} size="hero" src={game.coverImage} />

        <div>
          <h1 className="text-2xl font-semibold text-white">{game.title}</h1>

          <div className="mt-2 flex items-center gap-2">
            {game.reviewCount > 0 ? (
              <>
                <StarRating value={game.avgRating} size="md" />
                <span className="text-sm text-ludex-muted">
                  {game.avgRating.toFixed(1)} · {game.reviewCount}{" "}
                  {game.reviewCount === 1 ? "review" : "reviews"}
                </span>
              </>
            ) : (
              <span className="text-sm text-ludex-muted">No ratings yet</span>
            )}
          </div>

          <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm sm:grid-cols-4">
            <div>
              <dt className="text-ludex-muted">Genre</dt>
              <dd className="text-white">{game.genre}</dd>
            </div>
            <div>
              <dt className="text-ludex-muted">Platform</dt>
              <dd className="text-white">{game.platform}</dd>
            </div>
            <div>
              <dt className="text-ludex-muted">Publisher</dt>
              <dd className="text-white">{game.publisher}</dd>
            </div>
            <div>
              <dt className="text-ludex-muted">Released</dt>
              <dd className="text-white">{game.releaseYear}</dd>
            </div>
          </dl>

          <p className="mt-4 text-sm leading-relaxed text-ludex-muted">{game.description}</p>

          {game.gameUrl && (
            <a
              href={game.gameUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block rounded-full bg-ludex-accent px-4 py-2 text-sm font-medium text-ludex-accent-ink hover:opacity-90"
            >
              Play now ↗
            </a>
          )}
        </div>
      </div>

      <div className="mt-10 border-t border-ludex-border pt-6">
        <h2 className="text-lg font-semibold text-white">Reviews</h2>
        <div className="mt-4">
          <Suspense fallback={<ReviewsSectionSkeleton />}>
            <ReviewsSection gameId={game.id} slug={game.slug} />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
