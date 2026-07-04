"use client";

import { useState, useTransition } from "react";
import ReviewCard from "@/components/reviews/ReviewCard";
import type { ReviewItem } from "@/types/review";

interface ReviewsListProps {
  gameId: string;
  initialReviews: ReviewItem[];
  initialTotal: number;
  pageSize: number;
  excludeReviewId?: string;
}

export default function ReviewsList({
  gameId,
  initialReviews,
  initialTotal,
  pageSize,
  excludeReviewId,
}: ReviewsListProps) {
  const [reviews, setReviews] = useState(initialReviews);
  const [page, setPage] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const total = excludeReviewId ? Math.max(initialTotal - 1, 0) : initialTotal;
  const hasMore = reviews.length < total;

  function loadMore() {
    setError(null);
    startTransition(async () => {
      const nextPage = page + 1;
      const res = await fetch(`/api/reviews?gameId=${gameId}&page=${nextPage}&limit=${pageSize}`);

      if (!res.ok) {
        setError("Could not load more reviews.");
        return;
      }

      const data: { reviews: ReviewItem[] } = await res.json();
      const next = data.reviews.filter((review) => review.id !== excludeReviewId);
      setReviews((prev) => [...prev, ...next]);
      setPage(nextPage);
    });
  }

  return (
    <div className="space-y-4">
      {reviews.map((review) => (
        <ReviewCard key={review.id} review={review} gameId={gameId} canManage={false} />
      ))}

      {error && <p className="text-sm text-red-400">{error}</p>}

      {hasMore && (
        <button
          onClick={loadMore}
          disabled={isPending}
          className="w-full rounded-full border border-ludex-border py-2 text-sm text-ludex-muted hover:text-white disabled:opacity-50"
        >
          {isPending ? "Loading…" : "Load more reviews"}
        </button>
      )}
    </div>
  );
}
