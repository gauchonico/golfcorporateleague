import { NextResponse, type NextRequest } from "next/server";
import { getAuth } from "@/lib/auth/server";
import { isHiddenPath } from "@/lib/config/site";

/**
 * Next 16 proxy (formerly middleware).
 *
 * 1. PRE-LAUNCH: requests to unpublished pages (hiddenRoutes in site config),
 *    including direct URLs and sub-pages, are answered by the Coming Soon page
 *    and marked noindex. The page code is kept for after the launch.
 * 2. ADMIN: refreshes the Neon Auth session and sends signed-out visitors to
 *    /admin/login. Role checks run server-side in getAdminSession().
 */
const auth = getAuth();
const protect = auth?.middleware({
  loginUrl: "/admin/login",
  publicRoutes: ["/admin/login", "/admin/forgot-password", "/admin/reset-password"],
});

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (isHiddenPath(pathname)) {
    const url = request.nextUrl.clone();
    url.pathname = "/coming-soon";
    url.search = "";
    const res = NextResponse.rewrite(url);
    res.headers.set("X-Robots-Tag", "noindex, nofollow");
    return res;
  }

  if (pathname.startsWith("/admin") || pathname.startsWith("/api/admin")) {
    return protect ? protect(request) : NextResponse.next();
  }
  return NextResponse.next();
}

export const config = {
  // Must be literals. Keep the hidden entries in sync with hiddenRoutes in src/lib/config/site.ts
  matcher: [
    "/admin/:path*",
    "/api/admin/:path*",
    "/the-league/:path*",
    "/tournaments/:path*",
    "/standings/:path*",
    "/sponsors/:path*",
    "/school-golf/:path*",
    "/esg/:path*",
    "/media/:path*",
  ],
};
