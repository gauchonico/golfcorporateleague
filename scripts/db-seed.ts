/**
 * Loads the SAMPLE content (src/lib/data/seed) into Postgres so the live
 * database looks like a running league. Safe to re-run (upserts by id).
 * Form submissions are NOT seeded: that table only holds real enquiries.
 *
 * Usage: npm run db:seed
 * Remove sample data later: npm run db:seed -- --clear
 */
import { Pool, type PoolClient } from "@neondatabase/serverless";
import { galleries, posts } from "../src/lib/data/seed/content";
import { leaders } from "../src/lib/data/seed/leadership";
import { roundSummaries, tournaments, venues } from "../src/lib/data/seed/league";
import { sponsors } from "../src/lib/data/seed/sponsors";
import { individualStandings, standingsMeta, teamStandings } from "../src/lib/data/seed/standings";

const url = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL is not set.");
  process.exit(1);
}

type Row = Record<string, unknown>;

/** Upsert rows keyed by `id` (or another conflict column). */
async function upsert(client: PoolClient, table: string, rows: Row[], key = "id") {
  if (!rows.length) return;
  const cols = Object.keys(rows[0]);
  const updates = cols.filter((c) => c !== key).map((c) => `${c} = excluded.${c}`).join(", ");
  for (const row of rows) {
    const values = cols.map((c) => row[c]);
    const params = cols.map((_, i) => `$${i + 1}`).join(", ");
    await client.query(
      `insert into ${table} (${cols.join(", ")}) values (${params}) on conflict (${key}) do update set ${updates}`,
      values
    );
  }
  console.log(`  ${table}: ${rows.length}`);
}

async function main() {
  const pool = new Pool({ connectionString: url });
  const client = await pool.connect();
  const clear = process.argv.includes("--clear");
  try {
    await client.query("begin");
    if (clear) {
      for (const t of ["round_summaries", "tournaments", "venues", "team_standings", "individual_standings", "standings_meta", "posts", "galleries", "sponsors", "leaders"]) {
        await client.query(`delete from ${t}`);
      }
      await client.query("commit");
      console.log("Sample content removed (form submissions untouched).");
      return;
    }

    console.log("Seeding sample content…");
    await upsert(client, "leaders", leaders.map((l) => ({
      id: l.id, name: l.name, role: l.role, status: l.status, bio: l.bio, photo_url: l.photoUrl, sort_order: l.order,
    })));
    await upsert(client, "venues", venues.map((v) => ({
      id: v.id, slug: v.slug, name: v.name, location: v.location, holes: v.holes, par: v.par,
      length_yards: v.lengthYards, description: v.description, facilities: v.facilities, map_url: v.mapUrl,
    })));
    await upsert(client, "tournaments", tournaments.map((t) => ({
      id: t.id, slug: t.slug, name: t.name, season: t.season, round: t.round, event_date: t.date, tee_time: t.teeTime,
      venue_id: t.venueId, format: t.format, status: t.status, summary: t.summary, registration_url: t.registrationUrl,
      image_url: t.imageUrl, is_sample: t.isSample,
    })));
    await upsert(client, "round_summaries", roundSummaries.map((r) => ({
      id: r.id, tournament_id: r.tournamentId, team_name: r.teamName, points: r.points, position: r.position,
      best_player: r.bestPlayer, best_player_points: r.bestPlayerPoints, notes: r.notes,
    })));
    await upsert(client, "team_standings", teamStandings.map((s) => ({
      id: s.id, season: s.season, position: s.position, team_name: s.teamName, company: s.company, played: s.played,
      points: s.points, best_finish: s.bestFinish, movement: s.movement,
    })));
    await upsert(client, "individual_standings", individualStandings.map((s) => ({
      id: s.id, season: s.season, position: s.position, player_name: s.playerName, team_name: s.teamName, rounds: s.rounds,
      stableford_points: s.stablefordPoints, handicap: s.handicap, best_round: s.bestRound, photo_url: s.photoUrl,
    })));
    await upsert(client, "standings_meta", standingsMeta.map((m) => ({
      season: m.season, last_updated: m.lastUpdated, source: m.source,
    })), "season");
    await upsert(client, "sponsors", sponsors.map((s) => ({
      id: s.id, name: s.name, tier: s.tier, status: s.status, logo_approved: s.logoApproved, logo_url: s.logoUrl, website: s.website,
    })));
    await upsert(client, "posts", posts.map((p) => ({
      id: p.id, slug: p.slug, type: p.type, title: p.title, excerpt: p.excerpt, body: p.body, status: p.status,
      author: p.author, cover_tone: p.coverTone, published_at: p.publishedAt, updated_at: p.updatedAt,
    })));
    await upsert(client, "galleries", galleries.map((g) => ({
      id: g.id, slug: g.slug, title: g.title, gallery_date: g.date, photo_count: g.photoCount, cover_tone: g.coverTone, status: g.status,
    })));
    await client.query("commit");
    console.log("Done.");
  } catch (err) {
    await client.query("rollback");
    throw err;
  } finally {
    client.release();
    await pool.end();
  }
}

main().catch((err) => {
  console.error(err instanceof Error ? err.stack ?? err.message : err);
  process.exitCode = 1; // let stdio flush (Windows pipes drop output on process.exit)
});
