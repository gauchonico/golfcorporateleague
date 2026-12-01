import { NextResponse, type NextRequest } from "next/server";
import { getAuth } from "@/lib/auth/server";

/**
 * Next 16 proxy (formerly middleware). Refreshes the Neon Auth session and
 * sends signed-out visitors on /admin to /admin/login. Fine-grained checks
 * (verified email + admin list) run server-side in getAdminSession().
 * Demo mode (no auth env): passes everything through.
 */
const auth = getAuth();
const protect = auth?.middleware({ loginUrl: "/admin/login", publicRoutes: ["/admin/login", "/admin/forgot-password", "/admin/reset-password"] });

export async function proxy(request: NextRequest) {
  if (!protect) return NextResponse.next();
  return protect(request);
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};
