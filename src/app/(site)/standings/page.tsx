import { CalendarClock } from "lucide-react";
import { img } from "@/lib/content/images";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { IndividualPodium, IndividualStandingsTable, TeamStandingsTable } from "@/components/league";
import { SeasonFilter } from "@/components/league/SeasonFilter";
import { EmptyState, PageHero, SampleBadge, Section } from "@/components/ui";
import { getRepository } from "@/lib/services";
import { cn, formatDateTime } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Standings",
  description: "GCL team and individual standings by season.",
};

type Props = { searchParams: Promise<{ season?: string; view?: string }> };

export default async function StandingsPage({ searchParams }: Props) {
  const sp = await searchParams;
  const repo = getRepository();
  const seasons = await repo.getSeasons();
  // Default to the most recent season that actually has standings
  let latestWithData = seasons[0];
  for (const s of seasons) {
    if ((await repo.getTeamStandings(s)).length) {
      latestWithData = s;
      break;
    }
  }
  const season = sp.season && seasons.includes(sp.season) ? sp.season : latestWithData ?? String(new Date().getFullYear());
  const view = sp.view === "individual" ? "individual" : "team";

  const [meta, teams, individuals] = await Promise.all([
    repo.getStandingsMeta(season),
    repo.getTeamStandings(season),
    repo.getIndividualStandings(season),
  ]);
  const isSample = meta?.source === "sample";

  return (
    <>
      <PageHero image={img("standingsHero")} eyebrow="Standings" title="Season standings" intro="League points from every completed round, updated by the league office after each event." />

      <Section>
        <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <Suspense>
              <SeasonFilter seasons={seasons} current={season} />
            </Suspense>
            <nav aria-label="Standings view" className="flex rounded-full border border-line bg-white p-1 text-sm">
              {(["team", "individual"] as const).map((v) => (
                <Link
                  key={v}
                  href={`/standings?season=${season}&view=${v}`}
                  scroll={false}
                  aria-current={view === v ? "page" : undefined}
                  className={cn("rounded-full px-4 py-1.5 font-semibold capitalize", view === v ? "bg-forest text-white" : "text-stone hover:text-forest")}
                >
                  {v === "team" ? "Teams" : "Individuals"}
                </Link>
              ))}
            </nav>
          </div>
          <p className="flex flex-wrap items-center gap-2 text-sm text-stone">
            <CalendarClock size={16} className="text-fairway" />
            Last updated: <strong className="text-forest">{meta ? formatDateTime(meta.lastUpdated) : "Not yet published"}</strong>
            {isSample && <SampleBadge />}
          </p>
        </div>

        {view === "team" ? (
          teams.length ? <TeamStandingsTable rows={teams} /> : (
            <EmptyState title={`No standings for ${season} yet`} body="Standings will appear after the first round of the season is played." />
          )
        ) : individuals.length ? (
          <>
            <IndividualPodium rows={individuals} />
            <IndividualStandingsTable rows={individuals} />
          </>
        ) : (
          <EmptyState title={`No individual rankings for ${season} yet`} body="Individual rankings are published alongside team standings." />
        )}

        <p className="mt-6 text-xs text-stone">
          Team standings rank by total league points. Tie-breaks follow the conditions of competition in the entry pack.
          Individual rankings use total Stableford points from individual-scoring rounds.
        </p>
      </Section>
    </>
  );
}
