"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth";
import { getRepository } from "@/lib/services";
import type { TournamentInput } from "@/lib/types";

export type EventActionResult = { ok: true; message: string; id?: string } | { ok: false; message: string };

async function requireAdmin() {
  const s = await getAdminSession();
  if (!s.allowed) throw new Error("Not authorised");
}

const blankToNull = (v: unknown) => (typeof v === "string" && v.trim() === "" ? null : v);
const optional = <T extends z.ZodTypeAny>(schema: T) => z.preprocess(blankToNull, schema.nullable());

const slugify = (v: string) =>
  v
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);

const eventSchema = z.object({
  name: z.string().trim().min(3, "Name is too short").max(120),
  slug: optional(z.string().trim().max(80).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and hyphens")),
  season: z.string().trim().regex(/^\d{4}$/, "Season must be a 4-digit year"),
  round: z.coerce.number().int().min(1, "Round must be 1 or more").max(50),
  date: optional(z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Pick a valid date")),
  teeTime: optional(z.string().trim().max(40)),
  venueId: optional(z.string().max(80)),
  format: z.enum(["Stableford", "Four-Ball Better Ball", "Texas Scramble"]),
  status: z.enum(["upcoming", "registration_open", "completed", "postponed"]),
  summary: z.string().trim().max(2000).default(""),
  registrationUrl: optional(z.string().trim().url("Registration link must be a full web address").max(500)),
  imageUrl: optional(z.string().max(1000)),
  imageAlt: optional(z.string().trim().max(300)),
});

function errorMessage(e: unknown) {
  if (e instanceof z.ZodError) return e.issues.map((i) => i.message).slice(0, 3).join(" · ");
  return (e as Error).message;
}

function revalidateEvents() {
  revalidatePath("/admin/tournaments");
  revalidatePath("/admin");
  revalidatePath("/tournaments", "layout");
  revalidatePath("/the-league");
  revalidatePath("/");
}

/** Accept only images from the media library (or the event's current image). */
async function checkImage(url: string | null, currentUrl: string | null) {
  if (!url || url === currentUrl) return;
  const media = await getRepository().listMedia();
  if (!media.some((m) => m.url === url)) throw new Error("Choose the event photo from the media library.");
}

async function parse(raw: unknown, currentUrl: string | null): Promise<TournamentInput> {
  const v = eventSchema.parse(raw);
  await checkImage(v.imageUrl, currentUrl);
  const slug = v.slug || slugify(`${v.name}-${v.season}`) || `event-${v.season}-${v.round}`;
  return { ...v, slug, summary: v.summary ?? "", imageAlt: v.imageUrl ? v.imageAlt : null };
}

export async function createEventAction(raw: unknown): Promise<EventActionResult> {
  try {
    await requireAdmin();
    const t = await getRepository().createTournament(await parse(raw, null));
    revalidateEvents();
    return { ok: true, message: `Created “${t.name}”`, id: t.id };
  } catch (e) {
    return { ok: false, message: errorMessage(e) };
  }
}

export async function updateEventAction(id: string, raw: unknown): Promise<EventActionResult> {
  try {
    await requireAdmin();
    const repo = getRepository();
    const current = (await repo.getTournaments()).find((t) => t.id === id);
    if (!current) throw new Error("Event not found");
    const t = await repo.updateTournament(id, await parse(raw, current.imageUrl));
    revalidateEvents();
    revalidatePath(`/tournaments/${current.slug}`);
    return { ok: true, message: `Saved “${t.name}”`, id: t.id };
  } catch (e) {
    return { ok: false, message: errorMessage(e) };
  }
}

export async function deleteEventAction(id: string): Promise<EventActionResult> {
  try {
    await requireAdmin();
    await getRepository().deleteTournament(z.string().min(1).parse(id));
    revalidateEvents();
    return { ok: true, message: "Event deleted" };
  } catch (e) {
    return { ok: false, message: errorMessage(e) };
  }
}
