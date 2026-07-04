import { NextRequest, NextResponse } from "next/server";
import { errorResponse } from "@/lib/api-response";
import { toSafeUser } from "@/lib/auth";
import { connectToDatabase } from "@/lib/db";
import { getSessionFromRequest } from "@/lib/session";
import { User } from "@/models/User";

export async function GET(request: NextRequest) {
  const session = await getSessionFromRequest(request);
  if (!session) {
    return errorResponse(401, "unauthenticated", "Not logged in.");
  }

  try {
    await connectToDatabase();
    const doc = await User.findById(session.sub).lean();
    if (!doc) {
      return errorResponse(401, "unauthenticated", "Your session is no longer valid.");
    }

    return NextResponse.json({ user: toSafeUser(doc) });
  } catch (err) {
    console.error("GET /api/auth/me failed:", err);
    return errorResponse(500, "internal_error", "Could not load your account right now.");
  }
}
