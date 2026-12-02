import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import sharp from "sharp";
import { getAdminSession } from "@/lib/auth";
import { getRepository } from "@/lib/services";
import { deleteMedia, isStorageConfigured, putMedia } from "@/lib/storage";

export const runtime = "nodejs";

/** Vercel rejects request bodies over 4.5 MB; the browser shrinks big photos first. */
const MAX_BYTES = 4_400_000;
const ACCEPTED = new Set(["image/jpeg", "image/png", "image/webp", "image/avif", "image/gif"]);
const MAX_EDGE = 2400;

/**
 * Upload one image to the media library.
 * multipart/form-data: file (required), alt (optional)
 *
 * Every image is re-encoded as WebP: rotated upright, capped at 2400px, and
 * stripped of metadata (phone photos carry GPS location in EXIF).
 */
export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session.allowed) return NextResponse.json({ error: "Not authorised" }, { status: 401 });
  if (getRepository().provider !== "neon" || !isStorageConfigured()) {
    return NextResponse.json({ error: "Media storage isn't configured on this server." }, { status: 503 });
  }

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ error: "Upload a file as multipart/form-data." }, { status: 400 });
  }
  const file = form.get("file");
  const alt = String(form.get("alt") ?? "").trim().slice(0, 300);
  if (!(file instanceof File)) return NextResponse.json({ error: "No file received." }, { status: 400 });
  if (!ACCEPTED.has(file.type)) {
    return NextResponse.json({ error: "Use a JPG, PNG, WebP, AVIF or GIF image." }, { status: 415 });
  }
  if (file.size > MAX_BYTES) return NextResponse.json({ error: "That image is too large (max 4 MB)." }, { status: 413 });

  let output: { data: Buffer; info: { size: number; width: number; height: number } };
  try {
    output = await sharp(Buffer.from(await file.arrayBuffer()), { failOn: "error" })
      .rotate()
      .resize({ width: MAX_EDGE, height: MAX_EDGE, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 82 })
      .toBuffer({ resolveWithObject: true });
  } catch {
    return NextResponse.json({ error: "That file couldn't be read as an image." }, { status: 422 });
  }

  const now = new Date();
  const key = `uploads/${now.getUTCFullYear()}/${String(now.getUTCMonth() + 1).padStart(2, "0")}/${randomUUID()}.webp`;
  const url = await putMedia(key, output.data, "image/webp");

  try {
    const item = await getRepository().createMedia({
      storageKey: key,
      url,
      filename: file.name.slice(0, 200) || "image",
      alt,
      contentType: "image/webp",
      sizeBytes: output.info.size,
      width: output.info.width,
      height: output.info.height,
      uploadedBy: session.email ?? null,
    });
    revalidatePath("/admin/media");
    return NextResponse.json({ item }, { status: 201 });
  } catch (err) {
    await deleteMedia(key).catch(() => {}); // don't leave an orphaned file
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}
