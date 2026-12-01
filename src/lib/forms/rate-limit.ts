/**
 * Best-effort, per-instance sliding-window rate limiter. Enough for a demo.
 * On Vercel each serverless instance has its own memory, so for production
 * swap this for Upstash Redis, a Postgres table, or Laravel's throttle middleware.
 */
const g = globalThis as unknown as { __gclRate?: Map<string, number[]> };
const hits = (g.__gclRate ??= new Map());

export function rateLimit(key: string, limit = 5, windowMs = 60_000): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t: number) => now - t < windowMs);
  if (recent.length >= limit) {
    hits.set(key, recent);
    return false;
  }
  recent.push(now);
  hits.set(key, recent);
  return true;
}
