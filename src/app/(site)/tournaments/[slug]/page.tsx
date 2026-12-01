import { ArrowRight, CalendarDays, Clock, Flag, MapPin } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RoundSummaryCard, VenueBlock } from "@/components/league";
import { PageHero, SampleBadge, Section } from "@/components/ui";
import { formatShort, formats } from "@/lib/content/editorial";
import { eventPhoto } from "@/lib/content/images";
import { getRepository, getTournamentsWithVenues } from "@/lib/services";
import { formatDate } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

async function load(slug: string) {
  const all = await getTournamentsWithVenues();
  return all.find((t) => t.slug === slug) ?? null;
}

export async function generateStaticParams() {
  return (await getTournamentsWithVenues()).map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = await load((await params).slug);
  return t ? { title: t.name, description: t.summary } : { title: "Tournament not found" };
}

export default async function TournamentPage({ params }: Props) {
  const t = await load((await params).slug);
  if (!t) notFound();
  const rows = t.status === "completed" ? await getRepository().getRoundSummaries(t.id) : [];
  const format = formats.find((f) => f.name === t.format);

  return (
    <>
      <PageHero
        image={eventPhoto(t)}
        eyebrow={`Round ${t.round} · Season ${t.season}`}
        title={t.name}
        intro={t.summary}
        features={[
          { icon: CalendarDays, title: t.date ? formatDate(t.date) : "Date to be announced", body: t.date ? "Confirmed with the host club." : "Published once confirmed with the host club." },
          { icon: Clock, title: t.teeTime ? `First tee ${t.teeTime}` : "Tee times TBA", body: "Draw and tee times are sent to registered teams." },
          { icon: MapPin, title: t.venue?.name ?? "Venue to be announced", body: t.venue?.location ?? "Host course to be confirmed." },
          { icon: Flag, title: t.format, body: formatShort[t.format] },
        ]}
      >
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          {t.status !== "completed" ? (
            <Link href={t.registrationUrl ?? "/contact?form=team"} className="btn-gold !px-6 !py-3">
              Register interest <ArrowRight size={17} />
            </Link>
          ) : (
            <a href="#results" className="btn-gold !px-6 !py-3">
              View results <ArrowRight size={17} />
            </a>
          )}
          <Link href="/tournaments" className="group inline-flex items-center gap-1.5 text-sm font-semibold text-white/90 hover:text-gold-300">
            All tournaments <ArrowRight size={16} className="transition group-hover:translate-x-0.5" />
          </Link>
          {t.isSample && <SampleBadge />}
        </div>
      </PageHero>

      <Section className="space-y-6">
        {rows.length > 0 && (
          <div id="results" className="scroll-mt-28">
            <RoundSummaryCard t={t} rows={rows} />
          </div>
        )}
        <div className="grid gap-6 lg:grid-cols-2">
          {format && (
            <article className="card p-7">
              <p className="eyebrow">Format</p>
              <h2 className="mt-2 font-display text-2xl font-bold text-forest">{format.name}</h2>
              <p className="mt-2 text-stone">{format.summary}</p>
              <p className="mt-4 rounded-2xl bg-ivory p-3 text-sm text-forest"><strong>Team scoring:</strong> {format.teamRule}</p>
            </article>
          )}
          {t.venue && <VenueBlock v={t.venue} />}
        </div>
      </Section>
    </>
  );
}
