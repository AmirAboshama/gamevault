import { NextRequest, NextResponse } from "next/server";
import { errorResponse } from "@/lib/api-response";
import { AUTH_COOKIE_NAME, toSafeUser, verifyAuthToken } from "@/lib/auth";
import { connectToDatabase } from "@/lib/db";
import { User } from "@/models/User";

export async function GET(request: NextRequest) {
  const token = request.cookies.get(AUTH_COOKIE_NAME)?.value;

  if (!token) {
    return errorResponse(401, "unauthenticated", "Not logged in.");
  }

  const payload = await verifyAuthToken(token);
  if (!payload) {
    return errorResponse(401, "unauthenticated", "Your session has expired. Please log in again.");
  }

  try {
    await connectToDatabase();
    const doc = await User.findById(payload.sub).lean();
    if (!doc) {
      return errorResponse(401, "unauthenticated", "Your session is no longer valid.");
    }

    return NextResponse.json({ user: toSafeUser(doc) });
  } catch (err) {
    console.error("GET /api/auth/me failed:", err);
    return errorResponse(500, "internal_error", "Could not load your account right now.");
  }
}
