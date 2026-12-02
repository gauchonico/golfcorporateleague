"use client";

import { AlertTriangle, ImagePlus, Loader2, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { MediaItem } from "@/lib/types";
import { cn } from "@/lib/utils";
import { ACCEPT, uploadImage } from "./upload";

type Job = { key: string; name: string; error?: string };

/**
 * Drop zone + file button. Uploads files one by one and reports each new
 * MediaItem through onUploaded as it finishes.
 */
export function UploadDrop({
  onUploaded,
  compact = false,
  multiple = true,
}: {
  onUploaded: (item: MediaItem) => void;
  compact?: boolean;
  multiple?: boolean;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [over, setOver] = useState(false);
  const [jobs, setJobs] = useState<Job[]>([]);
  const busy = jobs.some((j) => !j.error);

  async function handle(files: FileList | File[]) {
    const list = Array.from(files).filter((f) => f.type.startsWith("image/"));
    if (!list.length) return;
    const queued = list.map((f, i) => ({ key: `${Date.now()}-${i}`, name: f.name }));
    setJobs((j) => [...j.filter((x) => !x.error), ...queued]);
    for (let i = 0; i < list.length; i++) {
      const key = queued[i].key;
      try {
        const item = await uploadImage(list[i]);
        setJobs((j) => j.filter((x) => x.key !== key));
        onUploaded(item);
      } catch (err) {
        setJobs((j) => j.map((x) => (x.key === key ? { ...x, error: (err as Error).message } : x)));
      }
    }
  }

  return (
    <div>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setOver(true);
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setOver(false);
          handle(e.dataTransfer.files);
        }}
        className={cn(
          "flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed text-center transition",
          compact ? "px-4 py-4" : "px-4 py-8",
          over ? "border-fairway bg-fairway-100/60" : "border-line bg-ivory/50"
        )}
      >
        <button type="button" className="btn-forest !py-2.5" onClick={() => input.current?.click()} disabled={busy}>
          {busy ? <Loader2 size={16} className="animate-spin" /> : <ImagePlus size={16} />}
          {busy ? "Uploading…" : multiple ? "Upload images" : "Upload an image"}
        </button>
        <p className="text-xs text-stone">
          <span className="hidden sm:inline">or drag and drop here · </span>JPG, PNG, WebP, AVIF or GIF. Large photos are resized automatically.
        </p>
        <input
          ref={input}
          type="file"
          accept={ACCEPT}
          multiple={multiple}
          className="hidden"
          onChange={(e) => {
            if (e.target.files) handle(e.target.files);
            e.target.value = "";
          }}
        />
      </div>
      {jobs.length > 0 && (
        <ul className="mt-3 space-y-1.5 text-sm" aria-live="polite">
          {jobs.map((j) => (
            <li key={j.key} className={cn("flex items-start gap-2 rounded-xl px-3 py-2", j.error ? "bg-red-50 text-red-800" : "bg-white text-stone")}>
              {j.error ? <AlertTriangle size={15} className="mt-0.5 shrink-0" /> : <Loader2 size={15} className="mt-0.5 shrink-0 animate-spin" />}
              <span className="min-w-0 break-words">
                <span className="font-medium">{j.name}</span>
                {j.error ? `: ${j.error}` : " uploading…"}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** Square thumbnail grid. */
export function MediaGrid({
  items,
  selectedUrl,
  onPick,
  empty,
}: {
  items: MediaItem[];
  selectedUrl?: string | null;
  onPick: (item: MediaItem) => void;
  empty?: ReactNode;
}) {
  if (!items.length) return <div className="rounded-2xl bg-white/70 p-8 text-center text-sm text-stone">{empty ?? "No images yet."}</div>;
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
      {items.map((m) => (
        <li key={m.id}>
          <button
            type="button"
            onClick={() => onPick(m)}
            aria-pressed={selectedUrl === m.url}
            className={cn(
              "group relative block aspect-square w-full overflow-hidden rounded-2xl bg-ivory ring-offset-2 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fairway",
              selectedUrl === m.url ? "ring-[3px] ring-gold" : "hover:ring-2 hover:ring-fairway/40"
            )}
          >
            <Image src={m.url} alt={m.alt || m.filename} fill sizes="(min-width:1280px) 220px, (min-width:640px) 30vw, 45vw" className="object-cover transition group-hover:scale-[1.03]" />
            {!m.alt && (
              <span className="absolute left-2 top-2 rounded-full bg-gold-100 px-2 py-0.5 text-[10px] font-semibold text-gold-700">No description</span>
            )}
          </button>
        </li>
      ))}
    </ul>
  );
}

/** Modal shell: bottom sheet on phones, centred dialog on larger screens. */
export function Modal({ title, onClose, children, wide = false }: { title: string; onClose: () => void; children: ReactNode; wide?: boolean }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-forest-950/50 backdrop-blur-sm sm:items-center sm:p-6" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
        className={cn(
          "flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-[1.75rem] bg-white shadow-float sm:rounded-[1.75rem]",
          wide ? "sm:max-w-5xl" : "sm:max-w-2xl"
        )}
      >
        <div className="flex items-center justify-between gap-3 border-b border-line/70 px-5 py-3.5">
          <h2 className="font-display text-lg font-bold text-forest">{title}</h2>
          <button type="button" onClick={onClose} className="grid h-9 w-9 place-items-center rounded-full text-stone hover:bg-ivory" aria-label="Close">
            <X size={18} />
          </button>
        </div>
        <div className="overflow-y-auto p-5 pb-safe">{children}</div>
      </div>
    </div>
  );
}
