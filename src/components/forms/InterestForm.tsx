"use client";

import { CheckCircle2, Loader2 } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { expressionOfInterestSchema, interestOptions } from "@/lib/forms/schemas";
import { cn } from "@/lib/utils";

type Interest = (typeof interestOptions)[number]["value"];
type Status = { kind: "idle" } | { kind: "busy" } | { kind: "done"; id: string } | { kind: "error"; message: string };

const fields = [
  { name: "name", label: "Full name", type: "text", autoComplete: "name" },
  { name: "organisation", label: "Organisation", type: "text", autoComplete: "organization" },
  { name: "designation", label: "Designation", type: "text", autoComplete: "organization-title", placeholder: "e.g. Head of Marketing" },
  { name: "email", label: "Email address", type: "email", autoComplete: "email" },
  { name: "phone", label: "Telephone number", type: "tel", autoComplete: "tel", placeholder: "+256 …" },
] as const;

/**
 * Pre-launch "Register Your Interest" form (brief §2F). Goes to
 * info@golfcorporateleague.com via /api/forms. Not a tournament or team registration.
 */
export function InterestForm({ defaultInterest = "participation", className }: { defaultInterest?: Interest; className?: string }) {
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const startedAt = useRef(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data: Record<string, unknown> = Object.fromEntries(fd.entries());
    data.consent = fd.get("consent") === "on";
    data.formType = "expression_of_interest";
    data.startedAt = startedAt.current;

    const parsed = expressionOfInterestSchema.safeParse(data);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0]);
        if (key !== "website" && key !== "startedAt" && !errs[key]) errs[key] = issue.message;
      }
      setErrors(errs);
      const first = Object.keys(errs)[0];
      if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setErrors({});
    setStatus({ kind: "busy" });
    try {
      const res = await fetch("/api/forms", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (json.fieldErrors) setErrors(json.fieldErrors);
        throw new Error(json.error ?? "Something went wrong. Please try again.");
      }
      setStatus({ kind: "done", id: json.id });
      formRef.current?.reset();
    } catch (err) {
      setStatus({ kind: "error", message: (err as Error).message });
    }
  }

  if (status.kind === "done") {
    return (
      <div role="status" className={cn("card p-8 text-center", className)}>
        <CheckCircle2 className="mx-auto text-fairway" size={40} />
        <h3 className="mt-4 font-display text-2xl font-bold text-forest">Thank you for your interest</h3>
        <p className="mx-auto mt-2 max-w-md text-sm text-stone">
          The Golf Corporate League Uganda team will be in touch. In the meantime, we look forward to seeing you at the official launch.
        </p>
        <button type="button" className="btn-ghost mt-6" onClick={() => setStatus({ kind: "idle" })}>Submit another enquiry</button>
      </div>
    );
  }

  const fieldClass = (name: string) => cn("field", errors[name] && "!border-red-400");

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className={cn("card relative p-5 sm:p-8", className)}>
      <div className="grid gap-5 sm:grid-cols-2">
        {fields.map((f) => {
          const id = `${uid}-${f.name}`;
          return (
            <div key={f.name}>
              <label htmlFor={id} className="field-label">
                {f.label}
                <span className="text-gold-700" aria-hidden="true"> *</span>
              </label>
              <input
                id={id}
                name={f.name}
                type={f.type}
                required
                autoComplete={f.autoComplete}
                placeholder={"placeholder" in f ? f.placeholder : undefined}
                aria-invalid={errors[f.name] ? true : undefined}
                aria-describedby={errors[f.name] ? `${id}-err` : undefined}
                className={fieldClass(f.name)}
              />
              {errors[f.name] && <p id={`${id}-err`} className="field-error">{errors[f.name]}</p>}
            </div>
          );
        })}

        <div>
          <label htmlFor={`${uid}-interest`} className="field-label">
            Nature of interest<span className="text-gold-700" aria-hidden="true"> *</span>
          </label>
          <select id={`${uid}-interest`} name="interest" defaultValue={defaultInterest} className={fieldClass("interest")}>
            {interestOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
          {errors.interest && <p className="field-error">{errors.interest}</p>}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={`${uid}-message`} className="field-label">Message (optional)</label>
          <textarea id={`${uid}-message`} name="message" rows={4} maxLength={2000} className="field resize-y" placeholder="Tell us a little about your interest in the League" />
        </div>

        {/* Honeypot */}
        <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
          <label htmlFor={`${uid}-website`}>Website</label>
          <input id={`${uid}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="sm:col-span-2">
          <label className="flex items-start gap-3 text-sm text-stone">
            <input type="checkbox" name="consent" className="mt-0.5 h-5 w-5 shrink-0 rounded border-line accent-forest sm:h-4 sm:w-4" aria-invalid={errors.consent ? true : undefined} />
            <span>
              I agree that Golf Corporate League Uganda may store these details and contact me about this enquiry, as described in
              the <Link href="/privacy" className="font-medium text-forest underline underline-offset-2">privacy notice</Link>.
            </span>
          </label>
          {errors.consent && <p className="field-error">{errors.consent}</p>}
        </div>
      </div>

      {status.kind === "error" && <p role="alert" className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800">{status.message}</p>}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button type="submit" className="btn-forest w-full sm:w-auto" disabled={status.kind === "busy"}>
          {status.kind === "busy" && <Loader2 size={16} className="animate-spin" />} Register your interest
        </button>
        <p className="text-xs text-stone">This is an expression of interest, not a tournament or team registration.</p>
      </div>
    </form>
  );
}
