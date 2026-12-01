import type { Metadata } from "next";
import Link from "next/link";
import { ShieldMark } from "@/components/brand/Logo";
import { ForgotPasswordForm } from "./ForgotPasswordForm";

export const metadata: Metadata = { title: "Reset your password", robots: { index: false } };

export default function ForgotPasswordPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-forest-950 p-4">
      <div className="w-full max-w-md rounded-[2rem] bg-ivory p-6 shadow-float sm:p-8">
        <ShieldMark className="h-14 w-12" />
        <h1 className="mt-4 font-display text-2xl font-extrabold text-forest">Forgot your password?</h1>
        <p className="text-sm text-stone">Enter your admin email and we&apos;ll send you a link to choose a new one.</p>
        <ForgotPasswordForm />
        <Link href="/admin/login" className="mt-6 block text-center text-sm font-medium text-forest hover:underline">
          ← Back to sign in
        </Link>
      </div>
    </main>
  );
}
