import { ArrowRight, CalendarPlus, Info } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Countdown } from "@/components/launch/Countdown";
import { LaunchDetails } from "@/components/launch/LaunchDetails";
import { CtaBand, PageHero, Section } from "@/components/ui";
import { prelaunch } from "@/lib/content/editorial";
import { img } from "@/lib/content/images";
import { launch, registerCta, site } from "@/lib/config/site";

export const metadata: Metadata = {
  title: "Official Launch, 8 December 2026",
  description: `${launch.title}, ${launch.dateLabel}, ${launch.venue} (${launch.venueStatus.toLowerCase()}). ${launch.theme}.`,
};

export default function LaunchPage() {
  const eventJsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: launch.title,
    description: launch.theme,
    startDate: launch.date,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: { "@type": "Place", name: launch.venue, address: { "@type": "PostalAddress", addressLocality: "Entebbe", addressCountry: "UG" } },
    organizer: { "@type": "SportsOrganization", name: `${site.name} ${site.country}`, url: site.url },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd) }} />
      <PageHero image={img("tournamentsHero")} eyebrow="Official Launch" title={prelaunch.newChapter} intro={launch.title}>
        <div className="max-w-xl">
          <Countdown size="lg" />
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href={registerCta.href} className="btn-gold !px-6 !py-3">
              {registerCta.label} <ArrowRight size={17} />
            </Link>
            <a href="/launch/calendar.ics" className="group inline-flex items-center gap-1.5 text-sm font-semibold text-white/90 hover:text-gold-300">
              <CalendarPlus size={16} /> Add to calendar
            </a>
          </div>
        </div>
      </PageHero>

      <Section>
        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <article className="card p-7 sm:p-9">
            <p className="eyebrow">Event details</p>
            <h2 className="mt-2 font-display text-2xl font-bold text-forest sm:text-3xl">{launch.title}</h2>
            <LaunchDetails tone="light" className="mt-6" />
            <p className="mt-6 flex items-start gap-2 rounded-2xl bg-gold-100/70 p-4 text-sm text-gold-700">
              <Info size={17} className="mt-0.5 shrink-0" />
              The exact time, programme and other arrangements will be published here once confirmed by the management committee.
            </p>
          </article>
          <aside className="card bg-forest p-7 text-white sm:p-9">
            <h2 className="font-display text-2xl font-bold">What the launch is about</h2>
            <p className="mt-3 text-white/80">{prelaunch.intro}</p>
            <p className="mt-3 text-white/80">{prelaunch.beyond}</p>
            <Link href="/about" className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-300 hover:text-gold">
              Discover the concept <ArrowRight size={15} />
            </Link>
          </aside>
        </div>
      </Section>

      <CtaBand
        image={img("ctaBand")}
        title="Want to be part of it?"
        body="Register your interest in participating, sponsoring or partnering with the League, and we'll keep you updated about the launch."
        primary={{ href: registerCta.href, label: registerCta.label }}
        secondary={{ href: "/partner", label: "Partner With Us" }}
      />
    </>
  );
}
