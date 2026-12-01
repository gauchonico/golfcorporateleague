import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminTopBar } from "@/components/admin/AdminTopBar";
import { getAdminSession } from "@/lib/auth";
import { getRepository } from "@/lib/services";

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function AdminPanelLayout({ children }: { children: React.ReactNode }) {
  const session = await getAdminSession();
  if (!session.allowed) redirect("/admin/login");

  const subs = await getRepository().listSubmissions().catch(() => []);
  const newCount = subs.filter((s) => s.status === "new").length;

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,var(--color-fairway-100)_0%,var(--color-ivory)_45%,var(--color-gold-100)_100%)] p-2 sm:p-4">
      <div className="mx-auto max-w-[1400px] rounded-[2rem] border border-white/70 bg-white/40 p-3 shadow-card backdrop-blur sm:p-5">
        <AdminTopBar email={session.email} demo={session.mode === "demo"} newSubmissions={newCount} />
        {session.mode === "demo" && (
          <p className="mx-2 mt-2 rounded-2xl bg-gold-100/70 px-4 py-2.5 text-xs text-gold-700">
            <strong>Demo mode:</strong> Neon Auth isn&apos;t configured, so admin is open without sign-in. Set
            NEON_AUTH_BASE_URL and NEON_AUTH_COOKIE_SECRET to require admin login.
          </p>
        )}
        <main className="mt-4">{children}</main>
      </div>
    </div>
  );
}
