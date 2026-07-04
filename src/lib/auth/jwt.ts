import { SignJWT, jwtVerify } from "jose";
import type { SessionPayload } from "@/types/auth";

// Edge-safe (jose only, no Node built-ins) — middleware.ts imports directly
// from this file rather than the lib/auth barrel to keep bcrypt out of the
// Edge Runtime bundle.
export const AUTH_COOKIE_NAME = "gamevault_session";
const TOKEN_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

function getJwtSecret(): Uint8Array {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT_SECRET is not set. Add it to .env.local (see .env.local.example).");
  }
  return new TextEncoder().encode(secret);
}

export async function signAuthToken(payload: SessionPayload): Promise<string> {
  return new SignJWT({ name: payload.name, role: payload.role })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(payload.sub)
    .setIssuedAt()
    .setExpirationTime(`${TOKEN_TTL_SECONDS}s`)
    .sign(getJwtSecret());
}

export async function verifyAuthToken(token: string): Promise<SessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getJwtSecret());
    if (typeof payload.sub !== "string" || typeof payload.name !== "string" || typeof payload.role !== "string") {
      return null;
    }
    return { sub: payload.sub, name: payload.name, role: payload.role as SessionPayload["role"] };
  } catch {
    return null;
  }
}

export function authCookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge: TOKEN_TTL_SECONDS,
  };
}

// A cookie with maxAge 0 expires it immediately, logging the user out.
export function expiredAuthCookieOptions() {
  return { ...authCookieOptions(), maxAge: 0 };
}
