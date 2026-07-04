import Link from "next/link";
import ReviewCard from "@/components/reviews/ReviewCard";
import ReviewForm from "@/components/reviews/ReviewForm";
import { getReviewsByGame } from "@/lib/data/reviews";
import { getSessionPayload } from "@/lib/session";

export default async function ReviewsSection({ gameId, slug }: { gameId: string; slug: string }) {
  const [reviews, session] = await Promise.all([getReviewsByGame(gameId), getSessionPayload()]);

  const ownReview = session ? reviews.find((r) => r.author.id === session.sub) : undefined;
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
        {otherReviews.map((review) => (
          <ReviewCard key={review.id} review={review} gameId={gameId} canManage={false} />
        ))}
        {reviews.length === 0 && (
          <p className="text-sm text-ludex-muted">No reviews yet — be the first to write one.</p>
        )}
      </div>
    </div>
  );
}
