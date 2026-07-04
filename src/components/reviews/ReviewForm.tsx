"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { Controller, useForm } from "react-hook-form";
import StarRating from "@/components/ui/StarRating";
import { useToast } from "@/components/ui/Toast";
import { updateReviewSchema, type UpdateReviewInput } from "@/lib/validation/review";

interface ReviewFormProps {
  gameId: string;
  existingReview?: { id: string; rating: number; title: string; body: string };
  onSuccess?: () => void;
  onCancel?: () => void;
}

export default function ReviewForm({ gameId, existingReview, onSuccess, onCancel }: ReviewFormProps) {
  const router = useRouter();
  const { showToast } = useToast();
  const [serverError, setServerError] = useState<string | null>(null);
  const [isRefreshing, startRefresh] = useTransition();
  const {
    control,
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<UpdateReviewInput>({
    resolver: zodResolver(updateReviewSchema),
    defaultValues: existingReview
      ? { rating: existingReview.rating, title: existingReview.title, body: existingReview.body }
      : { rating: 0, title: "", body: "" },
  });

  async function onSubmit(data: UpdateReviewInput) {
    setServerError(null);

    const res = existingReview
      ? await fetch(`/api/reviews/${existingReview.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        })
      : await fetch("/api/reviews", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ gameId, ...data }),
        });

    if (!res.ok) {
      const responseBody = await res.json().catch(() => null);
      setServerError(responseBody?.error?.message ?? "Something went wrong. Please try again.");
      return;
    }

    showToast(existingReview ? "Review updated." : "Review posted!");
    startRefresh(() => router.refresh());
    onSuccess?.();
  }

  const busy = isSubmitting || isRefreshing;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-3" noValidate>
      <div>
        <label className="block text-sm font-medium text-ludex-muted">Your rating</label>
        <Controller
          control={control}
          name="rating"
          render={({ field }) => <StarRating value={field.value} size="lg" onChange={field.onChange} />}
        />
        {errors.rating && <p className="mt-1 text-sm text-red-400">{errors.rating.message}</p>}
      </div>

      <div>
        <label htmlFor="review-title" className="block text-sm font-medium text-ludex-muted">
          Title
        </label>
        <input
          id="review-title"
          type="text"
          className="mt-1 w-full rounded-lg border border-ludex-border bg-ludex-surface-alt px-3 py-2 text-white outline-none focus:border-ludex-accent"
          {...register("title")}
        />
        {errors.title && <p className="mt-1 text-sm text-red-400">{errors.title.message}</p>}
      </div>

      <div>
        <label htmlFor="review-body" className="block text-sm font-medium text-ludex-muted">
          Review
        </label>
        <textarea
          id="review-body"
          rows={4}
          className="mt-1 w-full rounded-lg border border-ludex-border bg-ludex-surface-alt px-3 py-2 text-white outline-none focus:border-ludex-accent"
          {...register("body")}
        />
        {errors.body && <p className="mt-1 text-sm text-red-400">{errors.body.message}</p>}
      </div>

      {serverError && <p className="text-sm text-red-400">{serverError}</p>}

      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={busy}
          className="rounded-full bg-ludex-accent px-4 py-2 text-sm font-medium text-ludex-accent-ink hover:opacity-90 disabled:opacity-50"
        >
          {busy ? "Saving…" : existingReview ? "Save changes" : "Post review"}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} className="text-sm text-ludex-muted hover:text-white">
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
