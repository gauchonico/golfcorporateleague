/**
 * Public-facing queries. All publishing rules live here, so no page can
 * show unapproved content by mistake:
 *  - only confirmed leaders (pending roles behind a feature flag)
 *  - only confirmed sponsors; logos only when approved
 *  - only published posts and galleries
 */
import { featureFlags } from "@/lib/config/site";
import type { Tournament, Venue } from "@/lib/types";
import { getRepository } from "./provider";

export async function getPublicLeaders() {
  const all = await getRepository().getLeaders();
  return all.filter((l) => l.status === "confirmed" || featureFlags.showPendingRoles);
}

export async function getPublicSponsors() {
  const all = await getRepository().getSponsors();
  return all
    .filter((s) => s.status === "confirmed")
    .map((s) => ({ ...s, logoUrl: s.logoApproved ? s.logoUrl : null }));
}

export async function getPublishedPosts(type?: "news" | "press_release") {
  const all = await getRepository().getPosts();
  return all
    .filter((p) => p.status === "published" && (!type || p.type === type))
    .sort((a, b) => (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""));
}

export async function getPublishedPost(slug: string) {
  return (await getPublishedPosts()).find((p) => p.slug === slug) ?? null;
}

export async function getPublishedGalleries() {
  return (await getRepository().getGalleries()).filter((g) => g.status === "published");
}

export type TournamentWithVenue = Tournament & { venue: Venue | null };

export async function getTournamentsWithVenues(season?: string): Promise<TournamentWithVenue[]> {
  const repo = getRepository();
  const [tournaments, venues] = await Promise.all([repo.getTournaments(season), repo.getVenues()]);
  return tournaments.map((t) => ({ ...t, venue: venues.find((v) => v.id === t.venueId) ?? null }));
}

/** Next upcoming event: dated events first (soonest), then undated (TBA) by round. */
export async function getNextTournament(): Promise<TournamentWithVenue | null> {
  const all = await getTournamentsWithVenues();
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = all.filter(
    (t) => (t.status === "upcoming" || t.status === "registration_open") && (!t.date || t.date >= today)
  );
  upcoming.sort((a, b) => {
    if (a.date && b.date) return a.date.localeCompare(b.date);
    if (a.date) return -1;
    if (b.date) return 1;
    return a.season.localeCompare(b.season) || a.round - b.round;
  });
  return upcoming[0] ?? null;
}
