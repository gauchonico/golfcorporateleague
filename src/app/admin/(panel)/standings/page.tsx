import Link from "next/link";
import { StandingsEditor } from "@/components/admin/StandingsEditor";
import { getRepository } from "@/lib/services";
import { formatDateTime } from "@/lib/utils";

type Props = { searchParams: Promise<{ season?: string }> };

export default async function AdminStandingsPage({ searchParams }: Props) {
  const repo = getRepository();
  const seasons = await repo.getSeasons();
  const { season: q } = await searchParams;
  const season = q && /^\d{4}$/.test(q) ? q : seasons[0] ?? String(new Date().getFullYear());
  const [rows, meta] = await Promise.all([repo.getTeamStandings(season), repo.getStandingsMeta(season)]);

  return (
    <div className="space-y-4 px-1">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-extrabold text-forest">Standings</h1>
          <p className="text-sm text-stone">
            Edit the table directly or import a CSV. Saving replaces the season&apos;s team standings and updates the
            public &ldquo;last updated&rdquo; date. Last update: <strong>{meta ? `${formatDateTime(meta.lastUpdated)} (${meta.source})` : "never"}</strong>
          </p>
        </div>
        <nav aria-label="Seasons" className="flex gap-1.5">
          {seasons.map((s) => (
            <Link key={s} href={`/admin/standings?season=${s}`} className={s === season ? "rounded-full bg-forest px-3 py-1.5 text-sm font-semibold text-white" : "rounded-full bg-white px-3 py-1.5 text-sm text-stone"}>
              {s}
            </Link>
          ))}
        </nav>
      </div>
      <StandingsEditor
        key={season}
        season={season}
        seasons={seasons}
        initial={rows.map(({ id: _id, season: _s, ...r }) => r)}
      />
    </div>
  );
}
