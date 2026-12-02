import type { GclRepository, NewSubmission } from "./repository";
import { mockRepository as mock } from "./mock-repository";

/**
 * Laravel Cloud adapter (future). Expects a JSON REST API that returns the
 * camelCase shapes in src/lib/types.ts (for example via Laravel API Resources).
 *
 * Suggested endpoints:
 *   GET  /api/leaders
 *   GET  /api/venues
 *   GET  /api/tournaments?season=2027
 *   GET  /api/tournaments/{slug}
 *   GET  /api/tournaments/{id}/rounds
 *   GET  /api/standings/seasons
 *   GET  /api/standings/{season}            → { meta, teams, individuals }
 *   GET  /api/sponsors
 *   GET  /api/posts
 *   GET  /api/galleries
 *   POST /api/submissions
 *   GET  /api/admin/submissions             (token-protected)
 *   PATCH /api/admin/posts/{id}             { status }
 *   PUT  /api/admin/standings/{season}      { rows, source }
 *
 * Until the API exists, each call falls back to seed data.
 */

const base = process.env.LARAVEL_API_URL?.replace(/\/$/, "");
const token = process.env.LARAVEL_API_TOKEN;

async function api<T>(path: string, fallback: () => Promise<T>, init?: RequestInit): Promise<T> {
  if (!base) return fallback();
  const isWrite = Boolean(init?.method && init.method !== "GET");
  try {
    const res = await fetch(`${base}${path}`, {
      ...init,
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...init?.headers,
      },
      ...(init?.cache ? {} : { next: { revalidate: 300 } }),
    });
    if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
    const json = await res.json();
    return (json.data ?? json) as T;
  } catch (err) {
    // Never silently "succeed" a write against seed data once an API is configured.
    if (isWrite) throw err;
    console.warn(`[laravel] ${path} failed, using seed data:`, (err as Error).message);
    return fallback();
  }
}

type StandingsPayload = {
  meta: Awaited<ReturnType<GclRepository["getStandingsMeta"]>>;
  teams: Awaited<ReturnType<GclRepository["getTeamStandings"]>>;
  individuals: Awaited<ReturnType<GclRepository["getIndividualStandings"]>>;
};

const standings = (season: string) =>
  api<StandingsPayload>(`/api/standings/${encodeURIComponent(season)}`, async () => ({
    meta: await mock.getStandingsMeta(season),
    teams: await mock.getTeamStandings(season),
    individuals: await mock.getIndividualStandings(season),
  }));

export const laravelRepository: GclRepository = {
  provider: "laravel",
  getLeaders: () => api("/api/leaders", mock.getLeaders),
  getVenues: () => api("/api/venues", mock.getVenues),
  getTournaments: (season) =>
    api(`/api/tournaments${season ? `?season=${encodeURIComponent(season)}` : ""}`, () => mock.getTournaments(season)),
  getTournamentBySlug: (slug) => api(`/api/tournaments/${encodeURIComponent(slug)}`, () => mock.getTournamentBySlug(slug)),
  getRoundSummaries: (id) => api(`/api/tournaments/${encodeURIComponent(id)}/rounds`, () => mock.getRoundSummaries(id)),
  getSeasons: () => api("/api/standings/seasons", mock.getSeasons),
  getStandingsMeta: async (season) => (await standings(season)).meta,
  getTeamStandings: async (season) => (await standings(season)).teams,
  getIndividualStandings: async (season) => (await standings(season)).individuals,
  getSponsors: () => api("/api/sponsors", mock.getSponsors),
  getSponsorTiers: mock.getSponsorTiers,
  getPosts: () => api("/api/posts", mock.getPosts),
  getGalleries: () => api("/api/galleries", mock.getGalleries),
  createSubmission: (input: NewSubmission) =>
    api("/api/submissions", () => mock.createSubmission(input), { method: "POST", body: JSON.stringify(input), cache: "no-store" }),
  listSubmissions: () => api("/api/admin/submissions", mock.listSubmissions, { cache: "no-store" }),
  updatePostStatus: async (id, status) => {
    await api(`/api/admin/posts/${encodeURIComponent(id)}`, () => mock.updatePostStatus(id, status), {
      method: "PATCH", body: JSON.stringify({ status }), cache: "no-store",
    });
  },
  replaceTeamStandings: async (season, rows, source) => {
    await api(`/api/admin/standings/${encodeURIComponent(season)}`, () => mock.replaceTeamStandings(season, rows, source), {
      method: "PUT", body: JSON.stringify({ rows, source }), cache: "no-store",
    });
  },

  createTournament: (input) =>
    api("/api/admin/tournaments", () => mock.createTournament(input), { method: "POST", body: JSON.stringify(input), cache: "no-store" }),
  updateTournament: (id, input) =>
    api(`/api/admin/tournaments/${encodeURIComponent(id)}`, () => mock.updateTournament(id, input), {
      method: "PUT", body: JSON.stringify(input), cache: "no-store",
    }),
  deleteTournament: async (id) => {
    await api(`/api/admin/tournaments/${encodeURIComponent(id)}`, () => mock.deleteTournament(id), { method: "DELETE", cache: "no-store" });
  },

  // Media metadata endpoints (files would be uploaded to Laravel's own storage)
  listMedia: () => api("/api/admin/media", mock.listMedia, { cache: "no-store" }),
  getMedia: (id) => api(`/api/admin/media/${encodeURIComponent(id)}`, () => mock.getMedia(id), { cache: "no-store" }),
  createMedia: (input) =>
    api("/api/admin/media", () => mock.createMedia(input), { method: "POST", body: JSON.stringify(input), cache: "no-store" }),
  updateMediaAlt: async (id, alt) => {
    await api(`/api/admin/media/${encodeURIComponent(id)}`, () => mock.updateMediaAlt(id, alt), {
      method: "PATCH", body: JSON.stringify({ alt }), cache: "no-store",
    });
  },
  deleteMedia: async (id) => {
    await api(`/api/admin/media/${encodeURIComponent(id)}`, () => mock.deleteMedia(id), { method: "DELETE", cache: "no-store" });
  },
  findMediaUsage: (url) =>
    api(`/api/admin/media/usage?url=${encodeURIComponent(url)}`, () => mock.findMediaUsage(url), { cache: "no-store" }),
};
