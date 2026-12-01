"use client";

import { ArrowRight, Check, Loader2 } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { newsletterSchema } from "@/lib/forms/schemas";

type State = { kind: "idle" } | { kind: "busy" } | { kind: "done" } | { kind: "error"; message: string };

export function NewsletterForm() {
  const id = useId();
  const startedAt = useRef(0);
  const [state, setState] = useState<State>({ kind: "idle" });

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = {
      formType: "newsletter" as const,
      email: String(fd.get("email") ?? ""),
      website: String(fd.get("website") ?? ""),
      startedAt: startedAt.current,
    };
    const parsed = newsletterSchema.safeParse(data);
    if (!parsed.success) {
      setState({ kind: "error", message: "Please enter a valid email address." });
      return;
    }
    setState({ kind: "busy" });
    try {
      const res = await fetch("/api/forms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error ?? "Something went wrong. Please try again.");
      setState({ kind: "done" });
    } catch (err) {
      setState({ kind: "error", message: (err as Error).message });
    }
  }

  if (state.kind === "done") {
    return (
      <p role="status" className="mx-auto inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-forest shadow-card">
        <Check size={16} className="text-fairway" /> You&apos;re on the list. Thank you for subscribing.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="relative mx-auto w-full max-w-md">
      <label htmlFor={`${id}-email`} className="sr-only">Email address</label>
      <div className="flex items-center gap-1 rounded-full bg-white p-1.5 pl-5 shadow-float ring-1 ring-forest/10 focus-within:ring-2 focus-within:ring-gold">
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="Enter your email"
          aria-invalid={state.kind === "error" || undefined}
          aria-describedby={`${id}-note`}
          className="min-w-0 flex-1 bg-transparent py-2 text-base text-charcoal sm:text-sm placeholder:text-stone/70 focus:outline-none"
        />
        <button type="submit" disabled={state.kind === "busy"} className="btn-gold shrink-0 !px-5 !py-2.5">
          {state.kind === "busy" ? <Loader2 size={16} className="animate-spin" /> : <>Subscribe <ArrowRight size={15} /></>}
        </button>
      </div>
      {/* Honeypot */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <input name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <p id={`${id}-note`} className="mt-3 inline-block rounded-full bg-ivory/85 px-3 py-1 text-[11px] text-forest backdrop-blur">
        {state.kind === "error" ? (
          <span role="alert" className="font-semibold text-red-800">{state.message}</span>
        ) : (
          <>
            Fixtures, results and impact updates. Unsubscribe any time. See our{" "}
            <Link href="/privacy" className="underline underline-offset-2">privacy notice</Link>.
          </>
        )}
      </p>
    </form>
  );
}
