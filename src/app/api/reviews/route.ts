import mongoose from "mongoose";
import { NextRequest, NextResponse } from "next/server";
import { errorResponse, rateLimitedResponse } from "@/lib/api-response";
import { connectToDatabase } from "@/lib/db";
import { createReview, getOwnReviewForGame, getReviewsByGame } from "@/lib/data/reviews";
import { rateLimit } from "@/lib/rate-limit";
import { getSessionFromRequest } from "@/lib/session";
import { createReviewSchema } from "@/lib/validation/review";
import { Game } from "@/models/Game";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const gameId = request.nextUrl.searchParams.get("gameId");

  if (!gameId) {
    return errorResponse(400, "missing_game_id", "gameId query parameter is required.");
  }
  if (!mongoose.isValidObjectId(gameId)) {
    return errorResponse(400, "invalid_game_id", "gameId is not a valid id.");
  }

  const pageParam = Number(request.nextUrl.searchParams.get("page") ?? "1");
  const limitParam = Number(request.nextUrl.searchParams.get("limit") ?? "10");
  const page = Number.isFinite(pageParam) ? pageParam : 1;
  const limit = Number.isFinite(limitParam) ? limitParam : 10;

  try {
    const result = await getReviewsByGame(gameId, { page, limit });
    return NextResponse.json(result);
  } catch (err) {
    console.error("GET /api/reviews failed:", err);
    return errorResponse(500, "internal_error", "Could not load reviews right now.");
  }
}

export async function POST(request: NextRequest) {
  const session = await getSessionFromRequest(request);
  if (!session) {
    return errorResponse(401, "unauthenticated", "Log in to write a review.");
  }

  const { allowed, retryAfterSeconds } = rateLimit(`review:${session.sub}`, 10, 60 * 60 * 1000);
  if (!allowed) return rateLimitedResponse(retryAfterSeconds);

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return errorResponse(400, "invalid_json", "Request body must be valid JSON.");
  }

  const parsed = createReviewSchema.safeParse(body);
  if (!parsed.success) {
    return errorResponse(400, "validation_error", parsed.error.issues[0]?.message ?? "Invalid input.");
  }

  const { gameId } = parsed.data;
  if (!mongoose.isValidObjectId(gameId)) {
    return errorResponse(400, "invalid_game_id", "gameId is not a valid id.");
  }

  try {
    await connectToDatabase();

    const game = await Game.findById(gameId).lean();
    if (!game) {
      return errorResponse(404, "game_not_found", "This game no longer exists.");
    }

    const existing = await getOwnReviewForGame(gameId, session.sub);
    if (existing) {
      return errorResponse(
        409,
        "review_exists",
        "You've already reviewed this game — edit your existing review instead."
      );
    }

    const review = await createReview(session.sub, parsed.data);
    return NextResponse.json({ review }, { status: 201 });
  } catch (err) {
    console.error("POST /api/reviews failed:", err);
    return errorResponse(500, "internal_error", "Could not post your review right now.");
  }
}
