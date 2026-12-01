import type { Metadata } from "next";
import Link from "next/link";
import { ShieldMark } from "@/components/brand/Logo";
import { ResetPasswordForm } from "./ResetPasswordForm";

export const metadata: Metadata = { title: "Choose a new password", robots: { index: false } };

type Props = { searchParams: Promise<{ token?: string; error?: string }> };

export default async function ResetPasswordPage({ searchParams }: Props) {
  const { token, error } = await searchParams;
  const invalid = !token || Boolean(error);

  return (
    <main className="grid min-h-screen place-items-center bg-forest-950 p-4">
      <div className="w-full max-w-md rounded-[2rem] bg-ivory p-6 shadow-float sm:p-8">
        <ShieldMark className="h-14 w-12" />
        <h1 className="mt-4 font-display text-2xl font-extrabold text-forest">Choose a new password</h1>
        {invalid ? (
          <div className="mt-6 space-y-4">
            <p role="alert" className="rounded-2xl bg-red-50 p-4 text-sm text-red-800">
              This reset link is invalid or has expired. Request a new one.
            </p>
            <Link href="/admin/forgot-password" className="btn-forest w-full">Request a new link</Link>
          </div>
        ) : (
          <ResetPasswordForm token={token!} />
        )}
        <Link href="/admin/login" className="mt-6 block text-center text-sm font-medium text-forest hover:underline">
          ← Back to sign in
        </Link>
      </div>
    </main>
  );
}
