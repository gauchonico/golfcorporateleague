import { createNeonAuth } from "@neon/auth/next/server";

/**
 * Neon Auth (Managed Better Auth). Users and sessions live in the branch's
 * `neon_auth` schema. Configured by NEON_AUTH_BASE_URL (from `neon env pull`)
 * and NEON_AUTH_COOKIE_SECRET (generated per environment, 32+ chars).
 */
export const isAuthConfigured = Boolean(process.env.NEON_AUTH_BASE_URL && process.env.NEON_AUTH_COOKIE_SECRET);

type NeonAuth = ReturnType<typeof createNeonAuth>;
let instance: NeonAuth | null = null;

/** Lazily created so builds and demo mode work without auth env vars. */
export function getAuth(): NeonAuth | null {
  if (!isAuthConfigured) return null;
  instance ??= createNeonAuth({
    baseUrl: process.env.NEON_AUTH_BASE_URL!,
    cookies: { secret: process.env.NEON_AUTH_COOKIE_SECRET! },
  });
  return instance;
}

type Result<T = unknown> = Promise<{ data: T | null; error: { message?: string; status?: number } | null }>;

/** Typed view of the Better Auth admin endpoints (the SDK types them as unknown). */
export type AdminApi = {
  createUser(body: { email: string; password: string; name: string; role?: string; data?: Record<string, unknown> }): Result<{ user: { id: string } }>;
  listUsers(args: { query: Record<string, string | number> }): Result<{ users: Record<string, unknown>[]; total: number }>;
  updateUser(body: { userId: string; data: Record<string, unknown> }): Result;
  setRole(body: { userId: string; role: string | string[] }): Result;
  setUserPassword(body: { userId: string; newPassword: string }): Result;
  banUser(body: { userId: string; banReason?: string }): Result;
  unbanUser(body: { userId: string }): Result;
  revokeUserSessions(body: { userId: string }): Result;
  removeUser(body: { userId: string }): Result;
};

/** Admin endpoints, called with the signed-in user's session (must have role "admin"). */
export function getAdminApi(): AdminApi | null {
  const auth = getAuth();
  return auth ? ((auth as unknown as { admin: AdminApi }).admin) : null;
}
