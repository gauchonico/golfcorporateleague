import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ShieldMark } from "@/components/brand/Logo";
import { getAdminSession } from "@/lib/auth";
import { LoginForm } from "./LoginForm";
import { SignOutButton } from "./SignOutButton";

export const metadata: Metadata = { title: "Admin sign in", robots: { index: false } };
export const dynamic = "force-dynamic";

type Props = { searchParams: Promise<{ next?: string }> };

export default async function AdminLoginPage({ searchParams }: Props) {
  const { next } = await searchParams;
  const safeNext = next?.startsWith("/admin") && !next.startsWith("//") ? next : "/admin";
  const session = await getAdminSession();

  if (session.allowed) redirect(safeNext);

  return (
    <main className="grid min-h-screen place-items-center bg-forest-950 p-4">
      <div className="w-full max-w-md rounded-[2rem] bg-ivory p-6 shadow-float sm:p-8">
        <ShieldMark className="h-14 w-12" />
        <h1 className="mt-4 font-display text-2xl font-extrabold text-forest">GCL Admin</h1>
        <p className="text-sm text-stone">League office and editors only.</p>

        {session.mode === "neon" && session.reason === "disabled" ? (
          <div className="mt-6 space-y-4">
            <p role="alert" className="rounded-2xl bg-red-50 p-4 text-sm text-red-800">
              This account has been disabled. Contact a GCL administrator.
            </p>
            <SignOutButton />
          </div>
        ) : session.mode === "neon" && session.reason === "not_admin" ? (
          <div className="mt-6 space-y-4">
            <p role="alert" className="rounded-2xl bg-red-50 p-4 text-sm text-red-800">
              <strong>{session.email}</strong> is signed in but isn&apos;t on the admin list. Ask an administrator to add it to
              <code className="mx-1">ADMIN_EMAILS</code>.
            </p>
            <SignOutButton />
          </div>
        ) : (
          <LoginForm next={safeNext} />
        )}

        <Link href="/" className="mt-6 block text-center text-xs text-stone hover:text-forest">← Back to site</Link>
      </div>
    </main>
  );
}
