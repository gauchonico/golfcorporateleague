import { galleries, posts } from "@/lib/data/seed/content";
import { leaders } from "@/lib/data/seed/leadership";
import { roundSummaries, tournaments, venues } from "@/lib/data/seed/league";
import { sponsors, sponsorTiers } from "@/lib/data/seed/sponsors";
import { individualStandings, standingsMeta, teamStandings } from "@/lib/data/seed/standings";
import { seedSubmissions } from "@/lib/data/seed/submissions";
import type { FormSubmission, TournamentInput } from "@/lib/types";
import type { GclRepository, NewSubmission } from "./repository";

const MEDIA_NEEDS_NEON = "The media library needs DATA_PROVIDER=neon and object storage.";

function assertUniqueEvent(input: TournamentInput, exceptId?: string) {
  const others = tournaments.filter((t) => t.id !== exceptId);
  if (others.some((t) => t.slug === input.slug)) throw new Error("Another event already uses this web address (slug).");
  if (others.some((t) => t.season === input.season && t.round === input.round))
    throw new Error("That season already has an event with this round number.");
}

/**
 * In-memory submissions store for demo mode. It survives hot reloads but
 * resets on each server restart or new serverless instance. Set DATA_PROVIDER=neon to keep submissions.
 */
const g = globalThis as unknown as { __gclSubmissions?: FormSubmission[] };
g.__gclSubmissions ??= [...seedSubmissions];
const store = g.__gclSubmissions;

export const mockRepository: GclRepository = {
  provider: "mock",

  getLeaders: async () => [...leaders].sort((a, b) => a.order - b.order),

  getVenues: async () => venues,
  getTournaments: async (season) =>
    tournaments.filter((t) => !season || t.season === season),
  getTournamentBySlug: async (slug) => tournaments.find((t) => t.slug === slug) ?? null,
  getRoundSummaries: async (id) =>
    roundSummaries.filter((r) => r.tournamentId === id).sort((a, b) => a.position - b.position),

  getSeasons: async () => standingsMeta.map((m) => m.season).sort().reverse(),
  getStandingsMeta: async (season) => standingsMeta.find((m) => m.season === season) ?? null,
  getTeamStandings: async (season) => teamStandings.filter((s) => s.season === season),
  getIndividualStandings: async (season) => individualStandings.filter((s) => s.season === season),

  getSponsors: async () => sponsors,
  getSponsorTiers: async () => sponsorTiers,

  getPosts: async () => posts,
  getGalleries: async () => galleries,

  async createSubmission(input: NewSubmission) {
    if (input.type === "newsletter" && store.some((s) => s.type === "newsletter" && s.email.toLowerCase() === input.email.toLowerCase())) {
      return { id: "already-subscribed" };
    }
    const id = `sub-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
    store.unshift({ ...input, id, status: "new", createdAt: new Date().toISOString() });
    return { id };
  },
  listSubmissions: async () => [...store],

  // Demo-mode writes mutate seed arrays in memory (reset on restart).
  async updatePostStatus(id, status) {
    const post = posts.find((p) => p.id === id);
    if (!post) throw new Error("Post not found");
    post.status = status;
    post.updatedAt = new Date().toISOString();
    if (status === "published" && !post.publishedAt) post.publishedAt = post.updatedAt;
  },
  async replaceTeamStandings(season, rows, source) {
    for (let i = teamStandings.length - 1; i >= 0; i--) if (teamStandings[i].season === season) teamStandings.splice(i, 1);
    rows.forEach((r, i) => teamStandings.push({ ...r, id: `ts-${season}-${i + 1}`, season }));
    const meta = standingsMeta.find((m) => m.season === season);
    const lastUpdated = new Date().toISOString();
    if (meta) Object.assign(meta, { lastUpdated, source });
    else standingsMeta.push({ season, lastUpdated, source });
  },

  async createTournament(input) {
    assertUniqueEvent(input);
    const t = { ...input, id: `t-${Date.now().toString(36)}`, isSample: false };
    tournaments.push(t);
    return t;
  },
  async updateTournament(id, input) {
    const t = tournaments.find((x) => x.id === id);
    if (!t) throw new Error("Event not found");
    assertUniqueEvent(input, id);
    Object.assign(t, input, { isSample: false });
    return t;
  },
  async deleteTournament(id) {
    const i = tournaments.findIndex((x) => x.id === id);
    if (i < 0) throw new Error("Event not found");
    tournaments.splice(i, 1);
  },

  // The media library needs object storage, which demo mode doesn't have.
  listMedia: async () => [],
  getMedia: async () => null,
  createMedia: async () => {
    throw new Error(MEDIA_NEEDS_NEON);
  },
  updateMediaAlt: async () => {
    throw new Error(MEDIA_NEEDS_NEON);
  },
  deleteMedia: async () => {
    throw new Error(MEDIA_NEEDS_NEON);
  },
  findMediaUsage: async (url) =>
    tournaments
      .filter((t) => t.imageUrl === url)
      .map((t) => ({ label: `${t.name} (${t.season}, round ${t.round})`, href: "/admin/tournaments" })),
};
