"use client";

import { CheckCircle2, Loader2 } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { schemaFor } from "@/lib/forms/schemas";
import type { FormType } from "@/lib/types";
import { cn } from "@/lib/utils";

type Option = { value: string; label: string };
type Field =
  | { name: string; label: string; type: "text" | "email" | "tel"; required?: boolean; autoComplete?: string; placeholder?: string; half?: boolean }
  | { name: string; label: string; type: "select"; options: Option[]; required?: boolean; half?: boolean; defaultValue?: string }
  | { name: string; label: string; type: "textarea"; required?: boolean; placeholder?: string };

const contactFields: Field[] = [
  { name: "name", label: "Full name", type: "text", required: true, autoComplete: "name", half: true },
  { name: "email", label: "Work email", type: "email", required: true, autoComplete: "email", half: true },
  { name: "phone", label: "Phone (optional)", type: "tel", autoComplete: "tel", placeholder: "+256 …", half: true },
];

export const formConfigs: Record<"team" | "sponsor" | "general", { formType: FormType; title: string; submitLabel: string; fields: Field[] }> = {
  team: {
    formType: "team_interest",
    title: "Corporate team interest",
    submitLabel: "Register team interest",
    fields: [
      ...contactFields,
      { name: "organisation", label: "Company", type: "text", required: true, autoComplete: "organization", half: true },
      { name: "jobTitle", label: "Your role", type: "text", autoComplete: "organization-title", half: true },
      {
        name: "squadSize", label: "Expected squad size", type: "select", required: true, half: true, defaultValue: "6",
        options: [{ value: "4", label: "4 players" }, { value: "5", label: "5 players" }, { value: "6", label: "6 players (max)" }],
      },
      {
        name: "handicapRange", label: "Typical handicap range", type: "select", required: true, defaultValue: "mixed",
        options: [
          { value: "0-9", label: "0–9" }, { value: "10-18", label: "10–18" }, { value: "19-28", label: "19–28" },
          { value: "29-36", label: "29–36" }, { value: "mixed", label: "Mixed" }, { value: "unsure", label: "Not sure yet" },
        ],
      },
      { name: "message", label: "Anything we should know? (optional)", type: "textarea" },
    ],
  },
  sponsor: {
    formType: "sponsor_enquiry",
    title: "Sponsor & partner enquiry",
    submitLabel: "Send enquiry",
    fields: [
      ...contactFields,
      { name: "organisation", label: "Organisation", type: "text", required: true, autoComplete: "organization", half: true },
      { name: "jobTitle", label: "Your role", type: "text", autoComplete: "organization-title", half: true },
      {
        name: "tierInterest", label: "Partnership interest", type: "select", required: true, half: true, defaultValue: "undecided",
        options: [
          { value: "title", label: "Title Partner" }, { value: "gold", label: "Gold Partner" }, { value: "silver", label: "Silver Partner" },
          { value: "programme", label: "School Golf / ESG programme" }, { value: "undecided", label: "Not sure yet" },
        ],
      },
      { name: "message", label: "Message (optional)", type: "textarea", placeholder: "Objectives, timing, audiences you want to reach…" },
    ],
  },
  general: {
    formType: "general_contact",
    title: "General contact",
    submitLabel: "Send message",
    fields: [
      ...contactFields,
      { name: "organisation", label: "Organisation (optional)", type: "text", autoComplete: "organization", half: true },
      {
        name: "subject", label: "Subject", type: "select", required: true, defaultValue: "general",
        options: [
          { value: "general", label: "General enquiry" }, { value: "media", label: "Media & press" },
          { value: "school_golf", label: "School Golf & Girls' Development" }, { value: "esg", label: "ESG & sustainability" },
          { value: "other", label: "Other" },
        ],
      },
      { name: "message", label: "Message", type: "textarea", required: true },
    ],
  },
};

type Status = { kind: "idle" } | { kind: "submitting" } | { kind: "success"; id: string } | { kind: "error"; message: string };

export function GclForm({
  variant,
  prospectus = false,
  className,
}: {
  variant: keyof typeof formConfigs;
  /** Sponsor form only: sends as a "prospectus_request" */
  prospectus?: boolean;
  className?: string;
}) {
  const cfg = formConfigs[variant];
  const formType: FormType = variant === "sponsor" && prospectus ? "prospectus_request" : cfg.formType;
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const startedAt = useRef<number>(0);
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
    data.formType = formType;
    data.startedAt = startedAt.current;

    const parsed = schemaFor[formType].safeParse(data);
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
    setStatus({ kind: "submitting" });
    try {
      const res = await fetch("/api/forms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (json.fieldErrors) setErrors(json.fieldErrors);
        throw new Error(json.error ?? "Something went wrong. Please try again.");
      }
      setStatus({ kind: "success", id: json.id });
      formRef.current?.reset();
    } catch (err) {
      setStatus({ kind: "error", message: (err as Error).message });
    }
  }

  if (status.kind === "success") {
    return (
      <div className={cn("card p-8 text-center", className)} role="status">
        <CheckCircle2 className="mx-auto text-fairway" size={40} />
        <h3 className="mt-4 font-display text-2xl font-bold text-forest">Thank you. We&apos;ve received it.</h3>
        <p className="mx-auto mt-2 max-w-md text-sm text-stone">
          {formType === "team_interest" && "The league office will contact you with entry details."}
          {(formType === "sponsor_enquiry" || formType === "prospectus_request") && "Our partnerships team will contact you with the prospectus and next steps."}
          {formType === "general_contact" && "We'll reply as soon as we can."}
        </p>
        <p className="mt-3 text-xs text-stone">Reference: {status.id}</p>
        <button type="button" className="btn-ghost mt-6" onClick={() => setStatus({ kind: "idle" })}>
          Send another
        </button>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className={cn("card relative p-6 sm:p-8", className)} aria-describedby={`${uid}-privacy`}>
      <div className="grid gap-5 sm:grid-cols-2">
        {cfg.fields.map((f) => {
          const id = `${uid}-${f.name}`;
          const err = errors[f.name];
          const common = {
            id,
            name: f.name,
            "aria-invalid": err ? true : undefined,
            "aria-describedby": err ? `${id}-err` : undefined,
            required: f.required,
          };
          const half = "half" in f && f.half;
          return (
            <div key={f.name} className={cn(!half && "sm:col-span-2")}>
              <label htmlFor={id} className="field-label">
                {f.label}
                {f.required && <span className="text-gold-700" aria-hidden="true"> *</span>}
              </label>
              {f.type === "textarea" ? (
                <textarea {...common} rows={4} className={cn("field resize-y", err && "!border-red-400")} placeholder={f.placeholder} maxLength={4000} />
              ) : f.type === "select" ? (
                <select {...common} className={cn("field", err && "!border-red-400")} defaultValue={f.defaultValue}>
                  {f.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
              ) : (
                <input {...common} type={f.type} autoComplete={f.autoComplete} placeholder={f.placeholder} className={cn("field", err && "!border-red-400")} />
              )}
              {err && <p id={`${id}-err`} className="field-error">{err}</p>}
            </div>
          );
        })}

        {/* Honeypot: hidden from people and assistive tech; bots tend to fill it */}
        <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
          <label htmlFor={`${uid}-website`}>Website</label>
          <input id={`${uid}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="sm:col-span-2">
          <label className="flex items-start gap-3 text-sm text-stone">
            <input type="checkbox" name="consent" className="mt-0.5 h-4 w-4 rounded border-line accent-forest" aria-invalid={errors.consent ? true : undefined} />
            <span id={`${uid}-privacy`}>
              I agree that GCL may store these details and contact me about this enquiry, as described in the{" "}
              <Link href="/privacy" className="font-medium text-forest underline underline-offset-2">privacy notice</Link>.
              Only authorised GCL staff can see submissions.
            </span>
          </label>
          {errors.consent && <p className="field-error">{errors.consent}</p>}
        </div>
      </div>

      {status.kind === "error" && (
        <p role="alert" className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800">{status.message}</p>
      )}

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button type="submit" className="btn-forest" disabled={status.kind === "submitting"}>
          {status.kind === "submitting" && <Loader2 size={16} className="animate-spin" />}
          {formType === "prospectus_request" ? "Request prospectus" : cfg.submitLabel}
        </button>
        <p className="text-xs text-stone">Fields marked <span className="text-gold-700">*</span> are required.</p>
      </div>
    </form>
  );
}
