import { NextResponse } from "next/server";
import { AUTH_COOKIE_NAME, expiredAuthCookieOptions } from "@/lib/auth";

export async function POST() {
  const response = NextResponse.json({ success: true });
  response.cookies.set(AUTH_COOKIE_NAME, "", expiredAuthCookieOptions());
  return response;
}
