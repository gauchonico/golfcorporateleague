"use client";

import { ImageIcon, Loader2, Save, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition, type FormEvent, type ReactNode } from "react";
import { createEventAction, updateEventAction } from "@/app/admin/(panel)/tournaments/actions";
import { EVENT_FORMATS, EVENT_STATUSES } from "@/lib/content/events";
import type { MediaItem, Tournament, Venue } from "@/lib/types";
import { cn } from "@/lib/utils";
import { MediaGrid, Modal, UploadDrop } from "./media/shared";

const FORMATS = EVENT_FORMATS;
const STATUSES = EVENT_STATUSES;

type Values = {
  name: string;
  season: string;
  round: string;
  date: string;
  teeTime: string;
  venueId: string;
  format: string;
  status: string;
  summary: string;
  registrationUrl: string;
  imageUrl: string;
  imageAlt: string;
  slug: string;
};

function Field({ label, htmlFor, hint, children, className }: { label: string; htmlFor: string; hint?: string; children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="field-label">{label}</label>
      {children}
      {hint && <p className="mt-1 text-xs text-stone">{hint}</p>}
    </div>
  );
}

export function EventForm({
  event,
  defaults,
  venues,
  media: initialMedia,
  mediaReady,
}: {
  event?: Tournament;
  defaults?: { season: string; round: number };
  venues: Venue[];
  media: MediaItem[];
  mediaReady: boolean;
}) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [picking, setPicking] = useState(false);
  const [media, setMedia] = useState(initialMedia);
  const [v, setV] = useState<Values>({
    name: event?.name ?? "",
    season: event?.season ?? defaults?.season ?? String(new Date().getFullYear()),
    round: String(event?.round ?? defaults?.round ?? 1),
    date: event?.date ?? "",
    teeTime: event?.teeTime ?? "",
    venueId: event?.venueId ?? "",
    format: event?.format ?? "Stableford",
    status: event?.status ?? "upcoming",
    summary: event?.summary ?? "",
    registrationUrl: event?.registrationUrl ?? "",
    imageUrl: event?.imageUrl ?? "",
    imageAlt: event?.imageAlt ?? "",
    slug: event?.slug ?? "",
  });
  const set = (patch: Partial<Values>) => setV((x) => ({ ...x, ...patch }));

  function submit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    start(async () => {
      const r = event ? await updateEventAction(event.id, v) : await createEventAction(v);
      if (!r.ok) {
        setError(r.message);
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      router.push(`/admin/tournaments?saved=${encodeURIComponent(r.message)}`);
      router.refresh();
    });
  }

  function choose(item: MediaItem) {
    set({ imageUrl: item.url, imageAlt: item.alt });
    setPicking(false);
  }

  return (
    <form onSubmit={submit} className="space-y-5" noValidate>
      {error && (
        <p role="alert" className="rounded-2xl bg-red-50 px-4 py-3 text-sm font-medium text-red-800">{error}</p>
      )}

      <div className="grid gap-5 lg:grid-cols-[1fr_340px]">
        <div className="space-y-5 rounded-[1.5rem] bg-white p-4 shadow-card sm:p-6">
          <Field label="Event name" htmlFor="ev-name">
            <input id="ev-name" className="field" required value={v.name} onChange={(e) => set({ name: e.target.value })} placeholder="e.g. Season Opener" />
          </Field>

          <div className="grid grid-cols-2 gap-4">
            <Field label="Season" htmlFor="ev-season">
              <input id="ev-season" className="field" inputMode="numeric" maxLength={4} value={v.season} onChange={(e) => set({ season: e.target.value.replace(/\D/g, "") })} />
            </Field>
            <Field label="Round" htmlFor="ev-round">
              <input id="ev-round" className="field" type="number" min={1} max={50} value={v.round} onChange={(e) => set({ round: e.target.value })} />
            </Field>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Date" htmlFor="ev-date" hint="Leave empty to show “To be announced”.">
              <div className="flex gap-2">
                <input id="ev-date" className="field" type="date" value={v.date} onChange={(e) => set({ date: e.target.value })} />
                {v.date && (
                  <button type="button" className="shrink-0 rounded-xl px-3 text-sm text-stone hover:bg-ivory" onClick={() => set({ date: "" })} aria-label="Clear date">
                    <X size={16} />
                  </button>
                )}
              </div>
            </Field>
            <Field label="Tee time" htmlFor="ev-tee" hint="Optional, e.g. 07:30 shotgun start.">
              <input id="ev-tee" className="field" value={v.teeTime} onChange={(e) => set({ teeTime: e.target.value })} maxLength={40} />
            </Field>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <Field label="Venue" htmlFor="ev-venue">
              <select id="ev-venue" className="field" value={v.venueId} onChange={(e) => set({ venueId: e.target.value })}>
                <option value="">To be announced</option>
                {venues.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
              </select>
            </Field>
            <Field label="Format" htmlFor="ev-format">
              <select id="ev-format" className="field" value={v.format} onChange={(e) => set({ format: e.target.value })}>
                {FORMATS.map((f) => <option key={f}>{f}</option>)}
              </select>
            </Field>
            <Field label="Status" htmlFor="ev-status">
              <select id="ev-status" className="field" value={v.status} onChange={(e) => set({ status: e.target.value })}>
                {STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
              </select>
            </Field>
          </div>

          <Field label="Summary" htmlFor="ev-summary" hint="A short paragraph shown on the event page and cards.">
            <textarea id="ev-summary" className="field" rows={4} maxLength={2000} value={v.summary} onChange={(e) => set({ summary: e.target.value })} />
          </Field>

          <Field label="Registration link" htmlFor="ev-reg" hint="Optional. Full web address, starting with https://">
            <input id="ev-reg" className="field" type="url" inputMode="url" value={v.registrationUrl} onChange={(e) => set({ registrationUrl: e.target.value })} placeholder="https://" />
          </Field>

          <details className="rounded-2xl bg-ivory/60 px-4 py-3 text-sm" open={Boolean(event && v.slug !== event.slug)}>
            <summary className="cursor-pointer font-medium text-forest">Web address</summary>
            <div className="mt-3">
              <label htmlFor="ev-slug" className="field-label">Page address</label>
              <div className="flex items-center gap-1 text-stone">
                <span className="shrink-0 text-xs">/tournaments/</span>
                <input id="ev-slug" className="field" value={v.slug} onChange={(e) => set({ slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-") })} placeholder="made from the name if left empty" />
              </div>
              {event && <p className="mt-1 text-xs text-stone">Changing this breaks links people have already shared.</p>}
            </div>
          </details>
        </div>

        <aside className="space-y-3">
          <div className="rounded-[1.5rem] bg-white p-4 shadow-card sm:p-5">
            <p className="field-label">Event photo</p>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-ivory">
              {v.imageUrl ? (
                <Image src={v.imageUrl} alt={v.imageAlt || v.name} fill sizes="340px" className="object-cover" />
              ) : (
                <div className="grid h-full place-items-center p-4 text-center text-xs text-stone">
                  <span>
                    <ImageIcon size={22} className="mx-auto mb-1.5 opacity-60" />
                    No photo chosen. A placeholder image is used until you pick one.
                  </span>
                </div>
              )}
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <button type="button" className="btn-ghost !py-2" onClick={() => setPicking(true)} disabled={!mediaReady}>
                <ImageIcon size={15} /> {v.imageUrl ? "Change photo" : "Choose photo"}
              </button>
              {v.imageUrl && (
                <button type="button" className="text-sm font-medium text-stone hover:underline" onClick={() => set({ imageUrl: "", imageAlt: "" })}>
                  Remove
                </button>
              )}
            </div>
            {!mediaReady && <p className="mt-2 text-xs text-gold-700">Media storage isn&apos;t configured on this server.</p>}
            {v.imageUrl && !v.imageAlt && (
              <p className="mt-2 text-xs text-gold-700">This photo has no description. Add one in the media library.</p>
            )}
          </div>

          <div className="sticky bottom-3 z-10 flex gap-2 rounded-[1.5rem] bg-white/90 p-3 shadow-float backdrop-blur lg:static lg:bg-white lg:shadow-card">
            <button type="submit" className="btn-forest flex-1 justify-center !py-3" disabled={pending}>
              {pending ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />} {event ? "Save changes" : "Create event"}
            </button>
            <Link href="/admin/tournaments" className={cn("btn-ghost !py-3", pending && "pointer-events-none opacity-60")}>
              Cancel
            </Link>
          </div>
        </aside>
      </div>

      {picking && (
        <Modal title="Choose an event photo" onClose={() => setPicking(false)} wide>
          <div className="space-y-4">
            <UploadDrop
              compact
              multiple={false}
              onUploaded={(item) => {
                setMedia((xs) => [item, ...xs]);
                choose(item);
              }}
            />
            <MediaGrid items={media} selectedUrl={v.imageUrl} onPick={choose} empty="No images yet. Upload one above." />
          </div>
        </Modal>
      )}
    </form>
  );
}
