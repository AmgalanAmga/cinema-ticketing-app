import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { SeatConflictError, StorageBusyError } from "./storage";
export const json = (data: unknown, status = 200) =>
  NextResponse.json(data, {
    status,
    headers: { "Cache-Control": "no-store, private" },
  });
export function apiError(error: unknown) {
  if (error instanceof ZodError)
    return json(
      { error: error.issues[0]?.message || "Check your input." },
      400,
    );
  if (error instanceof SyntaxError)
    return json({ error: "Invalid JSON request." }, 400);
  if (error instanceof SeatConflictError)
    return json({ error: error.message }, 409);
  if (error instanceof StorageBusyError)
    return json({ error: error.message }, 503);
  console.error(
    "CineSeat API operation failed:",
    error instanceof Error ? error.name : "Unknown error",
  );
  return json(
    { error: "The service is temporarily unavailable. Please try again." },
    503,
  );
}
// Basic instance-local throttling. Production deployments should add a shared edge rate limit.
const attempts = new Map<string, { count: number; until: number }>();
export function rateLimited(request: Request, scope: string, max = 15) {
  const key =
    scope +
    ":" +
    (request.headers.get("x-forwarded-for")?.split(",")[0] || "local");
  const now = Date.now();
  for (const [k, v] of attempts) if (v.until < now) attempts.delete(k);
  const current = attempts.get(key);
  if (!current) {
    attempts.set(key, { count: 1, until: now + 60000 });
    return false;
  }
  current.count++;
  return current.count > max;
}
export function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  return (
    !origin ||
    origin === new URL(request.url).origin ||
    origin === process.env.NEXT_PUBLIC_APP_URL
  );
}
