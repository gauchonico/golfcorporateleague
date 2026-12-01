"use client";

import { CheckCircle2, Eye, EyeOff, Loader2 } from "lucide-react";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { authClient } from "@/lib/auth/client";

export function ResetPasswordForm({ token }: { token: string }) {
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);
  const [show, setShow] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const newPassword = String(fd.get("password"));
    if (newPassword.length < 10) return setError("Use at least 10 characters.");
    if (newPassword !== String(fd.get("confirm"))) return setError("The two passwords don't match.");
    setLoading(true);
    setError(null);
    const { error } = await authClient.resetPassword({ newPassword, token });
    setLoading(false);
    if (error) {
      return setError(/token|expired|invalid/i.test(error.message ?? "")
        ? "This reset link has expired or was already used. Request a new one."
        : error.message ?? "Could not reset the password.");
    }
    setDone(true);
  }

  if (done) {
    return (
      <div role="status" className="mt-6 space-y-4">
        <p className="flex items-start gap-2 rounded-2xl bg-fairway-100 p-4 text-sm text-forest">
          <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
          Your password has been changed and you&apos;ve been signed out of other devices.
        </p>
        <Link href="/admin/login" className="btn-forest w-full">Sign in</Link>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="mt-6 space-y-4">
      <div>
        <label htmlFor="password" className="field-label">New password (10+ characters)</label>
        <div className="relative">
          <input id="password" name="password" type={show ? "text" : "password"} required minLength={10} autoComplete="new-password" className="field pr-11" />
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
      <div>
        <label htmlFor="confirm" className="field-label">Confirm new password</label>
        <input id="confirm" name="confirm" type={show ? "text" : "password"} required minLength={10} autoComplete="new-password" className="field" />
      </div>
      {error && <p role="alert" className="field-error">{error}</p>}
      <button className="btn-forest w-full" disabled={loading}>
        {loading && <Loader2 size={16} className="animate-spin" />} Save new password
      </button>
    </form>
  );
}
