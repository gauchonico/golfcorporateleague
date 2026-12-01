import type { Metadata } from "next";
import { img } from "@/lib/content/images";
import Link from "next/link";
import { ArrowRight, CalendarDays, Flag, MapPin, Trophy } from "lucide-react";
import { EventGrid, RoundSummaryCard, VenueBlock } from "@/components/league";
import { formatShort } from "@/lib/content/editorial";
import { formatDate } from "@/lib/utils";
import { CtaBand, EmptyState, PageHero, Section } from "@/components/ui";
import { getNextTournament, getRepository, getTournamentsWithVenues } from "@/lib/services";

export const metadata: Metadata = {
  title: "Tournaments",
  description: "GCL fixtures, host venues, registration and results from past rounds.",
};
export const revalidate = 300;

export default async function TournamentsPage() {
  const repo = getRepository();
  const [all, next, venues] = await Promise.all([getTournamentsWithVenues(), getNextTournament(), repo.getVenues()]);
  const upcoming = all.filter((t) => t.status !== "completed");
  const past = all.filter((t) => t.status === "completed").sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));
  const pastWithRounds = await Promise.all(past.map(async (t) => ({ t, rows: await repo.getRoundSummaries(t.id) })));

  return (
    <>
      <PageHero
        image={img("tournamentsHero")} eyebrow="Tournaments"
        title="Fixtures, venues & results"
        intro="Every league round in one place. Dates are published once confirmed with host clubs."
        features={
          next
            ? [
                { icon: Trophy, title: "Next event", body: <>{next.name}<br />Round {next.round} · {next.season} season</> },
                { icon: CalendarDays, title: next.date ? formatDate(next.date) : "Date to be announced", body: next.date ? (next.teeTime ? `First tee ${next.teeTime}` : "Tee times to follow") : "Published once confirmed with the host club." },
                { icon: MapPin, title: next.venue?.name ?? "Venue to be announced", body: next.venue?.location ?? "Host course to be confirmed." },
                { icon: Flag, title: next.format, body: formatShort[next.format] },
              ]
            : [
                { icon: Trophy, title: "Next event", body: "To be announced." },
                { icon: CalendarDays, title: "Season calendar", body: "Published once dates are confirmed with host clubs." },
                { icon: MapPin, title: "Host courses", body: "Venues are announced with each fixture." },
                { icon: Flag, title: "3 formats", body: "Stableford, Four-Ball Better Ball and Texas Scramble." },
              ]
        }
      >
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link href={next?.registrationUrl ?? "/contact?form=team"} className="btn-gold !px-6 !py-3">
            Register interest <ArrowRight size={17} />
          </Link>
          {next && (
            <Link href={`/tournaments/${next.slug}`} className="group inline-flex items-center gap-1.5 text-sm font-semibold text-white/90 hover:text-gold-300">
              View event details <ArrowRight size={16} className="transition group-hover:translate-x-0.5" />
            </Link>
          )}
        </div>
      </PageHero>

      <Section id="fixtures" eyebrow="Fixtures" title="Upcoming rounds">
        {upcoming.length ? (
          <EventGrid events={upcoming.slice(0, 4)} />
        ) : (
          <EmptyState title="To be announced" body="The fixture list will be published soon." />
        )}
        <div className="mt-8 flex flex-col gap-4 rounded-3xl bg-gold-100/60 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-lg font-bold text-forest">Registration &amp; interest</p>
            <p className="text-sm text-stone">Team entries are handled by the league office. Register interest and we&apos;ll send the entry pack.</p>
          </div>
          <Link href="/contact?form=team" className="btn-forest shrink-0">Register interest</Link>
        </div>
      </Section>

      <Section id="venues" eyebrow="Venues" title="Host courses" intro="Course details are confirmed with each club before the event." className="!pt-0">
        <div className="grid gap-5 lg:grid-cols-2">{venues.map((v) => <VenueBlock key={v.id} v={v} />)}</div>
      </Section>

      <Section id="results" eyebrow="Past events" title="Results & round summaries" intro="Clean round summaries: positions, team points and standout individual performances.">
        {pastWithRounds.length ? (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {pastWithRounds.map(({ t, rows }) => <RoundSummaryCard key={t.id} t={t} rows={rows} />)}
          </div>
        ) : (
          <EmptyState title="No completed rounds yet" body="Results will appear here after each event." />
        )}
      </Section>

      <CtaBand
        image={img("ctaBand")}
        title="See where every team stands"
        primary={{ href: "/standings", label: "View standings" }}
        secondary={{ href: "/the-league", label: "Formats & rules" }}
      />
    </>
  );
}
