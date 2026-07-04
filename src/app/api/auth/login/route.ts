import { NextResponse } from "next/server";
import { errorResponse, rateLimitedResponse } from "@/lib/api-response";
import { authCookieOptions, signAuthToken, toSafeUser, verifyPassword, AUTH_COOKIE_NAME } from "@/lib/auth";
import { connectToDatabase } from "@/lib/db";
import { getClientIp, rateLimit } from "@/lib/rate-limit";
import { loginSchema } from "@/lib/validation/auth";
import { User } from "@/models/User";

const INVALID_CREDENTIALS_MESSAGE = "Invalid email or password.";

export async function POST(request: Request) {
  const { allowed, retryAfterSeconds } = rateLimit(`login:${getClientIp(request)}`, 10, 15 * 60 * 1000);
  if (!allowed) return rateLimitedResponse(retryAfterSeconds);

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return errorResponse(400, "invalid_json", "Request body must be valid JSON.");
  }

  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return errorResponse(400, "validation_error", parsed.error.issues[0]?.message ?? "Invalid input.");
  }

  const { email, password } = parsed.data;

  try {
    await connectToDatabase();

    const user = await User.findOne({ email }).select("+passwordHash");
    if (!user) {
      return errorResponse(401, "invalid_credentials", INVALID_CREDENTIALS_MESSAGE);
    }

    const passwordMatches = await verifyPassword(password, user.passwordHash);
    if (!passwordMatches) {
      return errorResponse(401, "invalid_credentials", INVALID_CREDENTIALS_MESSAGE);
    }

    const token = await signAuthToken({ sub: user._id.toString(), name: user.name, role: user.role });

    const response = NextResponse.json({ user: toSafeUser(user) });
    response.cookies.set(AUTH_COOKIE_NAME, token, authCookieOptions());
    return response;
  } catch (err) {
    console.error("POST /api/auth/login failed:", err);
    return errorResponse(500, "internal_error", "Could not log you in right now.");
  }
}
