"use client";

import { Eye, EyeOff, Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { authClient } from "@/lib/auth/client";

/**
 * Admin sign-in (Neon Auth): email + password only.
 * Public sign-up is disabled. Accounts are created by an administrator on
 * Admin → Users, so there are no email codes.
 */
export function LoginForm({ next }: { next: string }) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [show, setShow] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setLoading(true);
    setError(null);
    const { error } = await authClient.signIn.email({
      email: String(fd.get("email")).trim().toLowerCase(),
      password: String(fd.get("password")),
    });
    if (error) {
      setLoading(false);
      if (error.status === 401) return setError("Incorrect email or password.");
      if (error.status === 403) return setError("This account isn't activated yet. Ask a GCL administrator to check it on the Users page.");
      return setError(error.message ?? "Sign-in failed. Please try again.");
    }
    router.replace(next);
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="mt-6 space-y-4">
      <div>
        <label htmlFor="email" className="field-label">Email</label>
        <input id="email" name="email" type="email" required autoComplete="email" className="field" />
      </div>
      <div>
        <div className="mb-1.5 flex items-center justify-between">
          <label htmlFor="password" className="text-sm font-medium text-charcoal">Password</label>
          <Link href="/admin/forgot-password" className="text-sm font-medium text-forest underline-offset-2 hover:underline">
            Forgot password?
          </Link>
        </div>
        <div className="relative">
          <input id="password" name="password" type={show ? "text" : "password"} required autoComplete="current-password" className="field pr-11" />
          <button
            type="button"
            onClick={() => setShow((v) => !v)}
            className="absolute inset-y-0 right-0 grid w-11 place-items-center text-stone hover:text-forest"
            aria-label={show ? "Hide password" : "Show password"}
          >
            {show ? <EyeOff size={17} /> : <Eye size={17} />}
          </button>
        </div>
      </div>
      {error && <p role="alert" className="field-error">{error}</p>}
      <button className="btn-forest w-full" disabled={loading}>
        {loading && <Loader2 size={16} className="animate-spin" />} Sign in
      </button>
      <p className="text-center text-xs text-stone">
        No account? Ask a GCL administrator to add you.
      </p>
    </form>
  );
}
