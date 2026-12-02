"use client";

import type { MediaItem } from "@/lib/types";

const MAX_EDGE = 2400;
/** Stay under Vercel's 4.5 MB request limit with room for the form wrapper. */
const MAX_UPLOAD = 4_000_000;
export const ACCEPT = "image/jpeg,image/png,image/webp,image/avif,image/gif";

/**
 * Phone photos are often 5–10 MB. Shrink anything large in the browser first
 * (the server re-encodes and strips metadata either way).
 */
async function prepare(file: File): Promise<Blob> {
  if (file.type === "image/gif") return file;
  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
  } catch {
    return file; // let the server report what's wrong with it
  }
  const scale = Math.min(1, MAX_EDGE / Math.max(bitmap.width, bitmap.height));
  if (scale === 1 && file.size <= MAX_UPLOAD) {
    bitmap.close();
    return file;
  }
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  const keepAlpha = file.type === "image/png" || file.type === "image/webp";
  for (const quality of [0.9, 0.8, 0.7]) {
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, keepAlpha ? "image/webp" : "image/jpeg", quality));
    if (blob && blob.size <= MAX_UPLOAD) return blob;
  }
  throw new Error("This image is too large even after resizing.");
}

export async function uploadImage(file: File, alt = ""): Promise<MediaItem> {
  const body = new FormData();
  const blob = await prepare(file);
  body.set("file", blob instanceof File ? blob : new File([blob], file.name, { type: blob.type }));
  body.set("alt", alt);
  const res = await fetch("/api/admin/media", { method: "POST", body });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json.error ?? `Upload failed (${res.status})`);
  return json.item as MediaItem;
}

export const formatBytes = (n: number) =>
  n >= 1_000_000 ? `${(n / 1_000_000).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1000))} KB`;
