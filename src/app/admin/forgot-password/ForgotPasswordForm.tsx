"use client";

import { Loader2, MailCheck } from "lucide-react";
import { useState, type FormEvent } from "react";
import { authClient } from "@/lib/auth/client";

export function ForgotPasswordForm() {
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get("email")).trim().toLowerCase();
    setLoading(true);
    setError(null);
    const { error } = await authClient.requestPasswordReset({
      email,
      redirectTo: `${window.location.origin}/admin/reset-password`,
    });
    setLoading(false);
    // Rate limits / outages are worth showing; "no such user" is not (prevents account discovery)
    if (error && (error.status === 429 || (error.status ?? 0) >= 500)) {
      return setError(error.status === 429 ? "Too many requests. Please wait a few minutes and try again." : "We couldn't send the email right now. Please try again shortly.");
    }
    setSentTo(email);
  }

  if (sentTo) {
    return (
      <div role="status" className="mt-6 space-y-3 rounded-2xl bg-white p-5 text-sm text-stone">
        <p className="flex items-center gap-2 font-semibold text-forest">
          <MailCheck size={18} className="text-fairway" /> Check your inbox
        </p>
        <p>
          If <strong className="text-forest">{sentTo}</strong> has an admin account, a reset link is on its way from
          admin@golfcorporateleague.com. The link expires after a short time. Check spam if it doesn&apos;t arrive.
        </p>
        <button type="button" onClick={() => setSentTo(null)} className="font-medium text-forest underline-offset-2 hover:underline">
          Use a different email
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="mt-6 space-y-4">
      <div>
        <label htmlFor="email" className="field-label">Email</label>
        <input id="email" name="email" type="email" required autoComplete="email" className="field" />
      </div>
      {error && <p role="alert" className="field-error">{error}</p>}
      <button className="btn-forest w-full" disabled={loading}>
        {loading && <Loader2 size={16} className="animate-spin" />} Send reset link
      </button>
    </form>
  );
}
