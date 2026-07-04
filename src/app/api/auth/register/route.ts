import { NextResponse } from "next/server";
import { errorResponse, rateLimitedResponse } from "@/lib/api-response";
import { authCookieOptions, hashPassword, signAuthToken, toSafeUser, AUTH_COOKIE_NAME } from "@/lib/auth";
import { connectToDatabase } from "@/lib/db";
import { getClientIp, rateLimit } from "@/lib/rate-limit";
import { registerSchema } from "@/lib/validation/auth";
import { User } from "@/models/User";

export async function POST(request: Request) {
  const { allowed, retryAfterSeconds } = rateLimit(`register:${getClientIp(request)}`, 5, 15 * 60 * 1000);
  if (!allowed) return rateLimitedResponse(retryAfterSeconds);

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return errorResponse(400, "invalid_json", "Request body must be valid JSON.");
  }

  const parsed = registerSchema.safeParse(body);
  if (!parsed.success) {
    return errorResponse(400, "validation_error", parsed.error.issues[0]?.message ?? "Invalid input.");
  }

  const { name, email, password } = parsed.data;

  try {
    await connectToDatabase();

    const existing = await User.findOne({ email }).lean();
    if (existing) {
      return errorResponse(409, "email_taken", "An account with this email already exists.");
    }

    const passwordHash = await hashPassword(password);
    const user = await User.create({ name, email, passwordHash, role: "user" });

    const token = await signAuthToken({ sub: user._id.toString(), name: user.name, role: user.role });

    const response = NextResponse.json({ user: toSafeUser(user) }, { status: 201 });
    response.cookies.set(AUTH_COOKIE_NAME, token, authCookieOptions());
    return response;
  } catch (err) {
    console.error("POST /api/auth/register failed:", err);
    return errorResponse(500, "internal_error", "Could not create your account right now.");
  }
}
