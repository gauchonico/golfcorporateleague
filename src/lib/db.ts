import { neon, type NeonQueryFunction } from "@neondatabase/serverless";

/**
 * SERVER-ONLY Postgres access (Lakebase Postgres on Neon).
 * Uses the HTTP driver: one round-trip per query, no connection pool to
 * manage, which suits serverless functions on Vercel.
 * Uses the pooled DATABASE_URL for app traffic.
 */
export const isDatabaseConfigured = Boolean(process.env.DATABASE_URL);

let client: NeonQueryFunction<false, false> | null = null;

export function getSql(): NeonQueryFunction<false, false> | null {
  if (typeof window !== "undefined") throw new Error("getSql() is server-only");
  if (!isDatabaseConfigured) return null;
  client ??= neon(process.env.DATABASE_URL!);
  return client;
}
