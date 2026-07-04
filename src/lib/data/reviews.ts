import mongoose from "mongoose";
import { connectToDatabase } from "@/lib/db";
import type { CreateReviewInput, UpdateReviewInput } from "@/lib/validation/review";
import { Game } from "@/models/Game";
import { Review } from "@/models/Review";
import type { ReviewItem } from "@/types/review";

type MutationResult<T> = { ok: true; data: T } | { ok: false; reason: "not_found" | "forbidden" };

interface PopulatedReviewDoc {
  _id: unknown;
  gameId: unknown;
  rating: number;
  title: string;
  body: string;
  createdAt: Date;
  updatedAt: Date;
  userId: { _id: unknown; name: string } | null;
}

function toReviewItem(doc: PopulatedReviewDoc): ReviewItem {
  return {
    id: String(doc._id),
    gameId: String(doc.gameId),
    rating: doc.rating,
    title: doc.title,
    body: doc.body,
    createdAt: new Date(doc.createdAt).toISOString(),
    updatedAt: new Date(doc.updatedAt).toISOString(),
    author: {
      id: doc.userId ? String(doc.userId._id) : "",
      name: doc.userId?.name ?? "Deleted user",
    },
  };
}

async function findPopulated(reviewId: unknown) {
  return Review.findById(reviewId)
    .populate<{ userId: { _id: unknown; name: string } }>("userId", "name")
    .lean();
}

async function recomputeGameStats(gameId: string): Promise<void> {
  const [stats] = await Review.aggregate([
    { $match: { gameId: new mongoose.Types.ObjectId(gameId) } },
    { $group: { _id: null, avgRating: { $avg: "$rating" }, count: { $sum: 1 } } },
  ]);

  await Game.findByIdAndUpdate(gameId, {
    avgRating: stats ? Math.round(stats.avgRating * 10) / 10 : 0,
    reviewCount: stats ? stats.count : 0,
  });
}

export interface PaginatedReviews {
  reviews: ReviewItem[];
  total: number;
  page: number;
  limit: number;
}

const DEFAULT_PAGE_SIZE = 10;
const MAX_PAGE_SIZE = 50;

export async function getReviewsByGame(
  gameId: string,
  { page = 1, limit = DEFAULT_PAGE_SIZE }: { page?: number; limit?: number } = {}
): Promise<PaginatedReviews> {
  await connectToDatabase();

  const safePage = Math.max(1, Math.floor(page));
  const safeLimit = Math.min(MAX_PAGE_SIZE, Math.max(1, Math.floor(limit)));
  const skip = (safePage - 1) * safeLimit;

  const [docs, total] = await Promise.all([
    Review.find({ gameId })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(safeLimit)
      .populate<{ userId: { _id: unknown; name: string } }>("userId", "name")
      .lean(),
    Review.countDocuments({ gameId }),
  ]);

  return {
    reviews: docs.map((doc) => toReviewItem(doc as unknown as PopulatedReviewDoc)),
    total,
    page: safePage,
    limit: safeLimit,
  };
}

export async function getOwnReviewForGame(gameId: string, userId: string): Promise<ReviewItem | null> {
  await connectToDatabase();
  const doc = await Review.findOne({ gameId, userId })
    .populate<{ userId: { _id: unknown; name: string } }>("userId", "name")
    .lean();
  return doc ? toReviewItem(doc as unknown as PopulatedReviewDoc) : null;
}

export async function createReview(userId: string, input: CreateReviewInput): Promise<ReviewItem> {
  await connectToDatabase();
  const created = await Review.create({
    gameId: input.gameId,
    userId,
    rating: input.rating,
    title: input.title,
    body: input.body,
  });

  await recomputeGameStats(input.gameId);

  const populated = await findPopulated(created._id);
  return toReviewItem(populated as unknown as PopulatedReviewDoc);
}

export async function updateOwnReview(
  reviewId: string,
  userId: string,
  input: UpdateReviewInput
): Promise<MutationResult<ReviewItem>> {
  await connectToDatabase();
  const review = await Review.findById(reviewId);
  if (!review) return { ok: false, reason: "not_found" };
  if (review.userId.toString() !== userId) return { ok: false, reason: "forbidden" };

  review.rating = input.rating;
  review.title = input.title;
  review.body = input.body;
  await review.save();

  await recomputeGameStats(review.gameId.toString());

  const populated = await findPopulated(review._id);
  return { ok: true, data: toReviewItem(populated as unknown as PopulatedReviewDoc) };
}

export async function deleteOwnReview(reviewId: string, userId: string): Promise<MutationResult<null>> {
  await connectToDatabase();
  const review = await Review.findById(reviewId);
  if (!review) return { ok: false, reason: "not_found" };
  if (review.userId.toString() !== userId) return { ok: false, reason: "forbidden" };

  const gameId = review.gameId.toString();
  await review.deleteOne();
  await recomputeGameStats(gameId);

  return { ok: true, data: null };
}
