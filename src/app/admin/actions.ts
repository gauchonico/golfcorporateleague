"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth";
import { getRepository } from "@/lib/services";

export type ActionResult = { ok: true; message: string } | { ok: false; message: string };

async function requireAdmin() {
  const s = await getAdminSession();
  if (!s.allowed) throw new Error("Not authorised");
  return s;
}

const statusSchema = z.enum(["draft", "review", "published", "archived"]);

export async function updatePostStatusAction(id: string, status: string): Promise<ActionResult> {
  try {
    await requireAdmin();
    await getRepository().updatePostStatus(z.string().min(1).parse(id), statusSchema.parse(status));
    revalidatePath("/admin/content");
    revalidatePath("/media", "layout");
    revalidatePath("/");
    return { ok: true, message: `Moved to ${status}` };
  } catch (e) {
    return { ok: false, message: (e as Error).message };
  }
}

const standingRow = z.object({
  position: z.coerce.number().int().min(1),
  teamName: z.string().trim().min(1).max(120),
  company: z.string().trim().max(160).nullable(),
  played: z.coerce.number().int().min(0).max(50),
  points: z.coerce.number().min(0).max(10000),
  bestFinish: z.coerce.number().int().min(1).nullable(),
  movement: z.coerce.number().int().min(-50).max(50),
});

export async function saveStandingsAction(
  season: string,
  rows: unknown,
  source: "admin" | "csv"
): Promise<ActionResult> {
  try {
    await requireAdmin();
    const s = z.string().regex(/^\d{4}$/, "Season must be a 4-digit year").parse(season);
    const parsed = z.array(standingRow).min(1, "At least one row is required").max(64).parse(rows);
    await getRepository().replaceTeamStandings(s, parsed, source);
    revalidatePath("/standings");
    revalidatePath("/admin/standings");
    revalidatePath("/admin");
    return { ok: true, message: `Saved ${parsed.length} rows for ${s}` };
  } catch (e) {
    const msg = e instanceof z.ZodError ? e.issues.map((i) => `${i.path.join(".")}: ${i.message}`).slice(0, 3).join("; ") : (e as Error).message;
    return { ok: false, message: msg };
  }
}

