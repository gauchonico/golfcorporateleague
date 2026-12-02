"use client";

import { Check, Copy, Loader2, Trash2 } from "lucide-react";
import Image from "next/image";
import { useState, useTransition } from "react";
import { deleteMediaAction, updateMediaAltAction } from "@/app/admin/(panel)/media/actions";
import type { MediaItem } from "@/lib/types";
import { cn, formatDateTime } from "@/lib/utils";
import { MediaGrid, Modal, UploadDrop } from "./shared";
import { formatBytes } from "./upload";

export function MediaLibrary({ initial }: { initial: MediaItem[] }) {
  const [items, setItems] = useState(initial);
  const [open, setOpen] = useState<MediaItem | null>(null);
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();
  const shown = q ? items.filter((m) => `${m.filename} ${m.alt}`.toLowerCase().includes(q)) : items;
  const missingAlt = items.filter((m) => !m.alt).length;

  return (
    <div className="space-y-5">
      <UploadDrop
        onUploaded={(item) => {
          setItems((xs) => [item, ...xs]);
          setOpen((o) => o ?? item); // describe the first upload straight away
        }}
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-stone">
          {items.length} {items.length === 1 ? "image" : "images"}
          {missingAlt > 0 && <span className="text-gold-700"> · {missingAlt} without a description</span>}
        </p>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search file names and descriptions"
          aria-label="Search images"
          className="field !w-full !rounded-full sm:!w-72"
        />
      </div>

      <MediaGrid
        items={shown}
        onPick={setOpen}
        empty={q ? "No images match your search." : "No images yet. Upload your first photos above."}
      />

      {open && (
        <MediaDetails
          key={open.id}
          item={open}
          onClose={() => setOpen(null)}
          onSaved={(alt) => {
            setItems((xs) => xs.map((x) => (x.id === open.id ? { ...x, alt } : x)));
            setOpen((o) => (o ? { ...o, alt } : o));
          }}
          onDeleted={() => {
            setItems((xs) => xs.filter((x) => x.id !== open.id));
            setOpen(null);
          }}
        />
      )}
    </div>
  );
}

function MediaDetails({
  item,
  onClose,
  onSaved,
  onDeleted,
}: {
  item: MediaItem;
  onClose: () => void;
  onSaved: (alt: string) => void;
  onDeleted: () => void;
}) {
  const [alt, setAlt] = useState(item.alt);
  const [flash, setFlash] = useState<{ ok: boolean; message: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [pending, start] = useTransition();

  const save = () =>
    start(async () => {
      const r = await updateMediaAltAction(item.id, alt);
      setFlash(r);
      if (r.ok) onSaved(alt.trim());
    });

  const remove = () =>
    start(async () => {
      const r = await deleteMediaAction(item.id);
      if (r.ok) onDeleted();
      else {
        setFlash(r);
        setConfirming(false);
      }
    });

  return (
    <Modal title="Image details" onClose={onClose}>
      <div className="grid gap-5 sm:grid-cols-[1.1fr_1fr]">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-ivory">
          <Image src={item.url} alt={item.alt || item.filename} fill sizes="(min-width:640px) 360px, 90vw" className="object-contain" />
        </div>
        <div className="space-y-4">
          <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
            <dt className="text-stone">File</dt>
            <dd className="min-w-0 truncate font-medium text-forest" title={item.filename}>{item.filename}</dd>
            {item.width && item.height && (
              <>
                <dt className="text-stone">Size</dt>
                <dd>{item.width} × {item.height} · {formatBytes(item.sizeBytes)}</dd>
              </>
            )}
            <dt className="text-stone">Added</dt>
            <dd>{formatDateTime(item.createdAt)}</dd>
            {item.uploadedBy && (
              <>
                <dt className="text-stone">By</dt>
                <dd className="min-w-0 truncate">{item.uploadedBy}</dd>
              </>
            )}
          </dl>

          <div>
            <label htmlFor="media-alt" className="field-label">Description</label>
            <textarea
              id="media-alt"
              rows={3}
              maxLength={300}
              value={alt}
              onChange={(e) => setAlt(e.target.value)}
              placeholder="e.g. Players walking to the 18th green at Entebbe Club"
              className="field"
            />
            <p className="mt-1 text-xs text-stone">Read aloud by screen readers and shown if the image can&apos;t load. Describe what&apos;s in the photo.</p>
          </div>

          {flash && (
            <p role="status" className={cn("rounded-xl px-3 py-2 text-sm", flash.ok ? "bg-fairway-100 text-forest" : "bg-red-50 text-red-800")}>
              {flash.message}
            </p>
          )}

          <div className="flex flex-wrap gap-2">
            <button type="button" className="btn-forest !py-2.5" onClick={save} disabled={pending || alt.trim() === item.alt}>
              {pending && !confirming ? <Loader2 size={15} className="animate-spin" /> : <Check size={15} />} Save description
            </button>
            <button
              type="button"
              className="btn-ghost !py-2.5"
              onClick={async () => {
                await navigator.clipboard.writeText(item.url);
                setCopied(true);
              }}
            >
              {copied ? <Check size={15} /> : <Copy size={15} />} {copied ? "Link copied" : "Copy link"}
            </button>
          </div>

          <div className="border-t border-line/70 pt-4">
            {confirming ? (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm text-red-800">Delete this image permanently?</span>
                <button type="button" className="rounded-full bg-red-700 px-4 py-2 text-sm font-semibold text-white hover:bg-red-800" onClick={remove} disabled={pending}>
                  {pending ? "Deleting…" : "Yes, delete"}
                </button>
                <button type="button" className="text-sm font-medium text-stone hover:underline" onClick={() => setConfirming(false)}>
                  Cancel
                </button>
              </div>
            ) : (
              <button type="button" className="inline-flex items-center gap-1.5 text-sm font-medium text-red-700 hover:underline" onClick={() => setConfirming(true)}>
                <Trash2 size={15} /> Delete image
              </button>
            )}
          </div>
        </div>
      </div>
    </Modal>
  );
}
