import { NextResponse } from "next/server";

export function errorResponse(status: number, code: string, message: string) {
  return NextResponse.json({ error: { code, message } }, { status });
}

export function rateLimitedResponse(retryAfterSeconds: number) {
  const response = errorResponse(
    429,
    "rate_limited",
    `Too many attempts. Try again in ${retryAfterSeconds}s.`
  );
  response.headers.set("Retry-After", String(retryAfterSeconds));
  return response;
}
