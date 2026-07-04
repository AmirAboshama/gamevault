import mongoose from "mongoose";
import { NextRequest, NextResponse } from "next/server";
import { errorResponse } from "@/lib/api-response";
import { deleteOwnReview, updateOwnReview } from "@/lib/data/reviews";
import { getSessionFromRequest } from "@/lib/session";
import { updateReviewSchema } from "@/lib/validation/review";

export const dynamic = "force-dynamic";

function mutationErrorResponse(reason: "not_found" | "forbidden") {
  return reason === "not_found"
    ? errorResponse(404, "not_found", "This review no longer exists.")
    : errorResponse(403, "forbidden", "You can only manage your own reviews.");
}

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  const session = await getSessionFromRequest(request);
  if (!session) {
    return errorResponse(401, "unauthenticated", "Log in to edit your review.");
  }
  if (!mongoose.isValidObjectId(params.id)) {
    return errorResponse(400, "invalid_id", "Invalid review id.");
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return errorResponse(400, "invalid_json", "Request body must be valid JSON.");
  }

  const parsed = updateReviewSchema.safeParse(body);
  if (!parsed.success) {
    return errorResponse(400, "validation_error", parsed.error.issues[0]?.message ?? "Invalid input.");
  }

  try {
    const result = await updateOwnReview(params.id, session.sub, parsed.data);
    if (!result.ok) return mutationErrorResponse(result.reason);
    return NextResponse.json({ review: result.data });
  } catch (err) {
    console.error(`PATCH /api/reviews/${params.id} failed:`, err);
    return errorResponse(500, "internal_error", "Could not update your review right now.");
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  const session = await getSessionFromRequest(request);
  if (!session) {
    return errorResponse(401, "unauthenticated", "Log in to delete your review.");
  }
  if (!mongoose.isValidObjectId(params.id)) {
    return errorResponse(400, "invalid_id", "Invalid review id.");
  }

  try {
    const result = await deleteOwnReview(params.id, session.sub);
    if (!result.ok) return mutationErrorResponse(result.reason);
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error(`DELETE /api/reviews/${params.id} failed:`, err);
    return errorResponse(500, "internal_error", "Could not delete your review right now.");
  }
}
