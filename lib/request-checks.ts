type RequestCount = {
  count: number;
  expiresAt: number;
};

const oneMinute = 60_000;
// Each server instance counts requests separately for each action and client.
const attempts = new Map<string, RequestCount>();

export const rateLimited = (request: Request, action: string, limit = 15) => {
  const now = Date.now();
  for (const [key, entry] of attempts) {
    if (entry.expiresAt < now) {
      attempts.delete(key);
    }
  }

  const forwardedFor = request.headers.get("x-forwarded-for");
  const client = forwardedFor?.split(",")[0] || "local";
  const key = `${action}:${client}`;
  const entry = attempts.get(key);

  if (!entry) {
    attempts.set(key, { count: 1, expiresAt: now + oneMinute });
    return false;
  }

  entry.count += 1;
  return entry.count > limit;
};

export const sameOrigin = (request: Request) => {
  const origin = request.headers.get("origin");
  if (!origin) return true;

  const requestOrigin = new URL(request.url).origin;
  return origin === requestOrigin || origin === process.env.NEXT_PUBLIC_APP_URL;
};
