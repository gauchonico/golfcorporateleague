import { getSql } from "@/lib/db";
import type {
  FormSubmission,
  Gallery,
  IndividualStanding,
  Leader,
  Post,
  RoundSummary,
  Sponsor,
  StandingsMeta,
  TeamStanding,
  Tournament,
  Venue,
} from "@/lib/types";
import { mockRepository as mock } from "./mock-repository";
import type { GclRepository } from "./repository";

/**
 * Lakebase Postgres (Neon) repository. Tables: db/migrations/0001_init.sql.
 *
 * Reads fall back to seed data if a query fails or returns nothing, so a
 * half-configured database still renders. Writes never fall back: if the
 * database is configured and a write fails, the error surfaces.
 */

type Row = Record<string, unknown>;

async function read<T>(
  label: string,
  query: (sql: NonNullable<ReturnType<typeof getSql>>) => Promise<Row[]>,
  map: (r: Row) => T,
  fallback: () => Promise<T[]>
): Promise<T[]> {
  const sql = getSql();
  if (!sql) return fallback();
  try {
    let rows: Row[];
    try {
      rows = await query(sql);
    } catch (first) {
      // One retry for transient network errors (e.g. many parallel builds)
      if (!/fetch failed|ECONNRESET|ETIMEDOUT|socket/i.test(String((first as Error).message))) throw first;
      await new Promise((r) => setTimeout(r, 300));
      rows = await query(sql);
    }
    if (!rows.length) return fallback();
    return rows.map(map);
  } catch (err) {
    console.warn(`[neon] ${label} read failed, using seed data:`, (err as Error).message);
    return fallback();
  }
}

function requireSql() {
  const sql = getSql();
  if (!sql) throw new Error("DATABASE_URL is not configured");
  return sql;
}

const s = (v: unknown) => (v == null ? null : String(v));
const n = (v: unknown) => (v == null ? null : Number(v));
const iso = (v: unknown) => (v instanceof Date ? v.toISOString() : v == null ? null : String(v));
/**
 * Postgres `date` columns come back as a JS Date at LOCAL midnight. Use local
 * components; toISOString() would shift the day in timezones ahead of UTC.
 */
const isoDate = (v: unknown) => {
  if (v == null) return null;
  if (v instanceof Date) {
    const p = (n: number) => String(n).padStart(2, "0");
    return `${v.getFullYear()}-${p(v.getMonth() + 1)}-${p(v.getDate())}`;
  }
  return String(v).slice(0, 10);
};

const toLeader = (r: Row): Leader => ({
  id: String(r.id), name: String(r.name), role: s(r.role), status: r.status as Leader["status"],
  bio: s(r.bio), photoUrl: s(r.photo_url), order: Number(r.sort_order ?? 0),
});
const toVenue = (r: Row): Venue => ({
  id: String(r.id), slug: String(r.slug), name: String(r.name), location: String(r.location), holes: Number(r.holes),
  par: n(r.par), lengthYards: n(r.length_yards), description: String(r.description ?? ""),
  facilities: (r.facilities as string[]) ?? [], mapUrl: s(r.map_url),
});
const toTournament = (r: Row): Tournament => ({
  id: String(r.id), slug: String(r.slug), name: String(r.name), season: String(r.season), round: Number(r.round),
  date: isoDate(r.event_date), teeTime: s(r.tee_time), venueId: s(r.venue_id), format: r.format as Tournament["format"],
  status: r.status as Tournament["status"], summary: String(r.summary ?? ""), registrationUrl: s(r.registration_url),
  imageUrl: s(r.image_url), isSample: Boolean(r.is_sample),
});
const toRound = (r: Row): RoundSummary => ({
  id: String(r.id), tournamentId: String(r.tournament_id), teamName: String(r.team_name), points: Number(r.points),
  position: Number(r.position), bestPlayer: s(r.best_player), bestPlayerPoints: n(r.best_player_points), notes: s(r.notes),
});
const toTeam = (r: Row): TeamStanding => ({
  id: String(r.id), season: String(r.season), position: Number(r.position), teamName: String(r.team_name),
  company: s(r.company), played: Number(r.played), points: Number(r.points), bestFinish: n(r.best_finish),
  movement: Number(r.movement ?? 0),
});
const toIndividual = (r: Row): IndividualStanding => ({
  id: String(r.id), season: String(r.season), position: Number(r.position), playerName: String(r.player_name),
  teamName: String(r.team_name), rounds: Number(r.rounds), stablefordPoints: Number(r.stableford_points),
  handicap: n(r.handicap), bestRound: n(r.best_round), photoUrl: s(r.photo_url),
});
const toMeta = (r: Row): StandingsMeta => ({
  season: String(r.season), lastUpdated: iso(r.last_updated) ?? "", source: r.source as StandingsMeta["source"],
});
const toSponsor = (r: Row): Sponsor => ({
  id: String(r.id), name: String(r.name), tier: r.tier as Sponsor["tier"], status: r.status as Sponsor["status"],
  logoApproved: Boolean(r.logo_approved), logoUrl: s(r.logo_url), website: s(r.website),
});
const toPost = (r: Row): Post => ({
  id: String(r.id), slug: String(r.slug), type: r.type as Post["type"], title: String(r.title),
  excerpt: String(r.excerpt ?? ""), body: String(r.body ?? ""), publishedAt: iso(r.published_at),
  status: r.status as Post["status"], author: String(r.author ?? ""),
  coverTone: (r.cover_tone as Post["coverTone"]) ?? "forest", updatedAt: iso(r.updated_at) ?? "",
});
const toGallery = (r: Row): Gallery => ({
  id: String(r.id), slug: String(r.slug), title: String(r.title), date: isoDate(r.gallery_date) ?? "",
  photoCount: Number(r.photo_count ?? 0), coverTone: (r.cover_tone as Gallery["coverTone"]) ?? "fairway",
  status: r.status as Gallery["status"],
});
const toSubmission = (r: Row): FormSubmission => ({
  id: String(r.id), type: r.type as FormSubmission["type"], name: String(r.name), email: String(r.email),
  phone: s(r.phone), organisation: s(r.organisation), message: s(r.message),
  payload: (r.payload as Record<string, unknown>) ?? {}, routedTo: String(r.routed_to),
  status: r.status as FormSubmission["status"], createdAt: iso(r.created_at) ?? "",
});

export const neonRepository: GclRepository = {
  provider: "neon",

  getLeaders: () => read("leaders", (sql) => sql`select * from leaders order by sort_order`, toLeader, mock.getLeaders),

  getVenues: () => read("venues", (sql) => sql`select * from venues order by name`, toVenue, mock.getVenues),
  getTournaments: (season) =>
    read(
      "tournaments",
      (sql) =>
        season
          ? sql`select * from tournaments where season = ${season} order by round`
          : sql`select * from tournaments order by season desc, round`,
      toTournament,
      () => mock.getTournaments(season)
    ),
  getTournamentBySlug: async (slug) =>
    (
      await read("tournament", (sql) => sql`select * from tournaments where slug = ${slug} limit 1`, toTournament, async () => {
        const t = await mock.getTournamentBySlug(slug);
        return t ? [t] : [];
      })
    )[0] ?? null,
  getRoundSummaries: (id) =>
    read("round_summaries", (sql) => sql`select * from round_summaries where tournament_id = ${id} order by position`, toRound, () =>
      mock.getRoundSummaries(id)
    ),

  getSeasons: async () => {
    const metas = await read("standings_meta", (sql) => sql`select * from standings_meta`, toMeta, async () =>
      (await mock.getSeasons()).map((season) => ({ season, lastUpdated: "", source: "sample" as const }))
    );
    return metas.map((m) => m.season).sort().reverse();
  },
  getStandingsMeta: async (season) =>
    (
      await read("standings_meta", (sql) => sql`select * from standings_meta where season = ${season}`, toMeta, async () => {
        const m = await mock.getStandingsMeta(season);
        return m ? [m] : [];
      })
    )[0] ?? null,
  getTeamStandings: (season) =>
    read("team_standings", (sql) => sql`select * from team_standings where season = ${season} order by position`, toTeam, () =>
      mock.getTeamStandings(season)
    ),
  getIndividualStandings: (season) =>
    read(
      "individual_standings",
      (sql) => sql`select * from individual_standings where season = ${season} order by position`,
      toIndividual,
      () => mock.getIndividualStandings(season)
    ),

  getSponsors: () => read("sponsors", (sql) => sql`select * from sponsors`, toSponsor, mock.getSponsors),
  getSponsorTiers: mock.getSponsorTiers, // editorial, kept in code

  getPosts: () => read("posts", (sql) => sql`select * from posts order by updated_at desc`, toPost, mock.getPosts),
  getGalleries: () => read("galleries", (sql) => sql`select * from galleries order by gallery_date desc`, toGallery, mock.getGalleries),

  async createSubmission(input) {
    const sql = getSql();
    if (!sql) return mock.createSubmission(input);
    const rows = await sql`
      insert into form_submissions (type, name, email, phone, organisation, message, payload, routed_to)
      values (${input.type}, ${input.name}, ${input.email}, ${input.phone}, ${input.organisation}, ${input.message},
              ${JSON.stringify(input.payload)}::jsonb, ${input.routedTo})
      on conflict do nothing
      returning id`;
    return { id: rows[0] ? String(rows[0].id) : "already-subscribed" };
  },

  async listSubmissions() {
    const sql = getSql();
    if (!sql) return mock.listSubmissions();
    const rows = await sql`select * from form_submissions order by created_at desc limit 1000`;
    return rows.map(toSubmission);
  },

  async updatePostStatus(id, status) {
    const sql = requireSql();
    const rows = await sql`
      update posts
         set status = ${status},
             updated_at = now(),
             published_at = case when ${status} = 'published' and published_at is null then now() else published_at end
       where id = ${id}
       returning id`;
    if (!rows.length) throw new Error("Post not found");
  },

  async replaceTeamStandings(season, rows, source) {
    const sql = requireSql();
    // One HTTP transaction: delete + inserts + meta all succeed or none do
    await sql.transaction([
      sql`delete from team_standings where season = ${season}`,
      ...rows.map(
        (r) => sql`
          insert into team_standings (season, position, team_name, company, played, points, best_finish, movement)
          values (${season}, ${r.position}, ${r.teamName}, ${r.company}, ${r.played}, ${r.points}, ${r.bestFinish}, ${r.movement})`
      ),
      sql`
        insert into standings_meta (season, last_updated, source) values (${season}, now(), ${source})
        on conflict (season) do update set last_updated = excluded.last_updated, source = excluded.source`,
    ]);
  },
};
