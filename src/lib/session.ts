import { cookies } from "next/headers";
import type { NextRequest } from "next/server";
import { redirect } from "next/navigation";
import { AUTH_COOKIE_NAME, toSafeUser, verifyAuthToken } from "@/lib/auth";
import { connectToDatabase } from "@/lib/db";
import { User } from "@/models/User";
import type { SafeUser, SessionPayload } from "@/types/auth";

// JWT-only, no DB round trip — use for cheap "are they logged in, what's
// their name" display (e.g. the navbar) where slightly stale data is fine.
export async function getSessionPayload(): Promise<SessionPayload | null> {
  const token = cookies().get(AUTH_COOKIE_NAME)?.value;
  if (!token) return null;
  return verifyAuthToken(token);
}

// Same as getSessionPayload, but for Route Handlers reading off the request
// object directly (e.g. /api/reviews) rather than next/headers.
export async function getSessionFromRequest(request: NextRequest): Promise<SessionPayload | null> {
  const token = request.cookies.get(AUTH_COOKIE_NAME)?.value;
  if (!token) return null;
  return verifyAuthToken(token);
}

// Authoritative, DB-backed lookup — use for anything security-sensitive or
// where up-to-date profile data matters (the JWT payload can go stale).
export async function getCurrentUser(): Promise<SafeUser | null> {
  const token = cookies().get(AUTH_COOKIE_NAME)?.value;
  if (!token) return null;

  const payload = await verifyAuthToken(token);
  if (!payload) return null;

  await connectToDatabase();
  const doc = await User.findById(payload.sub).lean();
  if (!doc) return null;

  return toSafeUser(doc);
}

export async function requireUser(): Promise<SafeUser> {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  return user;
}
