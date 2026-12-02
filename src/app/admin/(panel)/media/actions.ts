"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth";
import { getRepository } from "@/lib/services";
import { deleteMedia } from "@/lib/storage";

export type MediaActionResult = { ok: true; message: string } | { ok: false; message: string };

async function requireAdmin() {
  const s = await getAdminSession();
  if (!s.allowed) throw new Error("Not authorised");
}

export async function updateMediaAltAction(id: string, alt: string): Promise<MediaActionResult> {
  try {
    await requireAdmin();
    await getRepository().updateMediaAlt(z.string().min(1).parse(id), z.string().trim().max(300).parse(alt));
    revalidatePath("/admin/media");
    revalidatePath("/tournaments", "layout");
    return { ok: true, message: "Description saved" };
  } catch (e) {
    return { ok: false, message: (e as Error).message };
  }
}

export async function deleteMediaAction(id: string): Promise<MediaActionResult> {
  try {
    await requireAdmin();
    const repo = getRepository();
    const item = await repo.getMedia(z.string().min(1).parse(id));
    if (!item) throw new Error("Image not found");
    const usage = await repo.findMediaUsage(item.url);
    if (usage.length) {
      throw new Error(`Still used by: ${usage.map((u) => u.label).join(", ")}. Choose another photo there first.`);
    }
    await repo.deleteMedia(item.id);
    await deleteMedia(item.storageKey).catch((err) => console.warn("[media] file delete failed:", (err as Error).message));
    revalidatePath("/admin/media");
    return { ok: true, message: "Image deleted" };
  } catch (e) {
    return { ok: false, message: (e as Error).message };
  }
}
