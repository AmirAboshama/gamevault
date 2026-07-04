import Link from "next/link";
import ReviewCard from "@/components/reviews/ReviewCard";
import ReviewForm from "@/components/reviews/ReviewForm";
import ReviewsList from "@/components/reviews/ReviewsList";
import { getOwnReviewForGame, getReviewsByGame } from "@/lib/data/reviews";
import { getSessionPayload } from "@/lib/session";

const PAGE_SIZE = 10;

export default async function ReviewsSection({ gameId, slug }: { gameId: string; slug: string }) {
  const session = await getSessionPayload();
  const [{ reviews, total }, ownReview] = await Promise.all([
    getReviewsByGame(gameId, { page: 1, limit: PAGE_SIZE }),
    session ? getOwnReviewForGame(gameId, session.sub) : Promise.resolve(null),
  ]);

  const otherReviews = ownReview ? reviews.filter((r) => r.id !== ownReview.id) : reviews;

  return (
    <div>
      {!session && (
        <p className="text-sm text-ludex-muted">
          <Link href={`/login?next=/games/${slug}`} className="text-ludex-accent hover:underline">
            Log in
          </Link>{" "}
          to write a review.
        </p>
      )}

      {session && !ownReview && (
        <div className="rounded-xl border border-ludex-border bg-ludex-surface p-4">
          <h3 className="text-sm font-medium text-white">Write a review</h3>
          <div className="mt-3">
            <ReviewForm gameId={gameId} />
          </div>
        </div>
      )}

      <div className="mt-6 space-y-4">
        {ownReview && <ReviewCard review={ownReview} gameId={gameId} canManage />}

        <ReviewsList
          gameId={gameId}
          initialReviews={otherReviews}
          initialTotal={total}
          pageSize={PAGE_SIZE}
          excludeReviewId={ownReview?.id}
        />

        {total === 0 && (
          <p className="text-sm text-ludex-muted">No reviews yet — be the first to write one.</p>
        )}
      </div>
    </div>
  );
}
