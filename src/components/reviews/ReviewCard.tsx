"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import ReviewForm from "@/components/reviews/ReviewForm";
import StarRating from "@/components/ui/StarRating";
import { useToast } from "@/components/ui/Toast";
import type { ReviewItem } from "@/types/review";

interface ReviewCardProps {
  review: ReviewItem;
  gameId: string;
  canManage: boolean;
}

export default function ReviewCard({ review, gameId, canManage }: ReviewCardProps) {
  const router = useRouter();
  const { showToast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [isRefreshing, startRefresh] = useTransition();

  async function handleDelete() {
    if (!confirm("Delete this review? This can't be undone.")) return;

    setDeleteError(null);
    setIsDeleting(true);
    const res = await fetch(`/api/reviews/${review.id}`, { method: "DELETE" });

    if (res.ok) {
      showToast("Review deleted.");
      startRefresh(() => router.refresh());
    } else {
      const body = await res.json().catch(() => null);
      setDeleteError(body?.error?.message ?? "Could not delete this review right now.");
      setIsDeleting(false);
    }
  }

  if (isEditing) {
    return (
      <div className="rounded-xl border border-ludex-border bg-ludex-surface p-4">
        <ReviewForm
          gameId={gameId}
          existingReview={review}
          onSuccess={() => setIsEditing(false)}
          onCancel={() => setIsEditing(false)}
        />
      </div>
    );
  }

  const busy = isDeleting || isRefreshing;

  return (
    <div className="rounded-xl border border-ludex-border bg-ludex-surface p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <StarRating value={review.rating} />
            <span className="font-medium text-white">{review.title}</span>
          </div>
          <p className="mt-1 text-xs text-ludex-muted">
            {review.author.name} · {new Date(review.createdAt).toLocaleDateString()}
            {canManage && (
              <span className="ml-2 rounded-full bg-ludex-surface-alt px-2 py-0.5">Your review</span>
            )}
          </p>
        </div>
        {canManage && (
          <div className="flex shrink-0 items-center gap-3 text-xs">
            <button onClick={() => setIsEditing(true)} className="text-ludex-muted hover:text-white">
              Edit
            </button>
            <button
              onClick={handleDelete}
              disabled={busy}
              className="text-red-400 hover:text-red-300 disabled:opacity-50"
            >
              {busy ? "Deleting…" : "Delete"}
            </button>
          </div>
        )}
      </div>
      <p className="mt-3 text-sm leading-relaxed text-ludex-muted">{review.body}</p>
      {deleteError && <p className="mt-2 text-sm text-red-400">{deleteError}</p>}
    </div>
  );
}
