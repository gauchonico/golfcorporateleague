import { getAuth } from "./server";

export type AdminSession =
  | { mode: "demo"; userId: null; email: null; isAdmin: true; allowed: true; reason: null }
  | {
      mode: "neon";
      userId: string | null;
      email: string | null;
      /** Better Auth role "admin": may also manage users */
      isAdmin: boolean;
      allowed: boolean;
      reason: "signed_out" | "unverified" | "not_admin" | "disabled" | null;
    };

export const adminEmails = () =>
  (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);

type SessionUser = { id?: string; email?: string; emailVerified?: boolean; role?: string | null; banned?: boolean | null };

/**
 * Who may use /admin:
 * - Demo mode (Neon Auth not configured): open, with a banner.
 * - Role "admin" (granted only by another admin or the Neon CLI): full access,
 *   including the Users page. These accounts are created inside the admin, so
 *   they never need email codes.
 * - Bootstrap fallback: an address in ADMIN_EMAILS with a VERIFIED email.
 *   Verification proves mailbox ownership, so nobody can claim admin@ by
 *   signing up with it. This path can't manage users until given the admin role.
 */
export async function getAdminSession(): Promise<AdminSession> {
  const auth = getAuth();
  if (!auth) return { mode: "demo", userId: null, email: null, isAdmin: true, allowed: true, reason: null };

  const { data: session } = await auth.getSession();
  const user = session?.user as SessionUser | undefined;
  if (!user) return { mode: "neon", userId: null, email: null, isAdmin: false, allowed: false, reason: "signed_out" };

  const base = { mode: "neon" as const, userId: user.id ?? null, email: user.email?.toLowerCase() ?? null };
  if (user.banned) return { ...base, isAdmin: false, allowed: false, reason: "disabled" };

  const roles = String(user.role ?? "").split(",").map((r) => r.trim());
  if (roles.includes("admin")) return { ...base, isAdmin: true, allowed: true, reason: null };

  const listed = !!base.email && adminEmails().includes(base.email);
  if (listed && user.emailVerified) return { ...base, isAdmin: false, allowed: true, reason: null };
  if (listed) return { ...base, isAdmin: false, allowed: false, reason: "unverified" };
  return { ...base, isAdmin: false, allowed: false, reason: "not_admin" };
}
