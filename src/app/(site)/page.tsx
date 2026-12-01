import { ArrowRight, Building2, CalendarPlus, HeartHandshake, Landmark, Users } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { FairwayArt } from "@/components/brand/FairwayArt";
import { Photo } from "@/components/brand/Photo";
import { Countdown } from "@/components/launch/Countdown";
import { LaunchDetails } from "@/components/launch/LaunchDetails";
import { CtaBand, MoreLink, Section } from "@/components/ui";
import { impactCommitments, participationSectors, prelaunch } from "@/lib/content/editorial";
import { img } from "@/lib/content/images";
import { launch, registerCta, site } from "@/lib/config/site";
import { getPublicSponsors } from "@/lib/services";

export const revalidate = 300;

export const metadata: Metadata = {
  title: { absolute: `${site.name} ${site.country} | Official launch 8 December 2026` },
  description: `${prelaunch.intro} ${prelaunch.launchLine}`,
};

const sectorIcons = { private: Building2, government: Landmark, ngo: HeartHandshake, civil: Users } as const;

export default async function HomePage() {
  const sponsors = await getPublicSponsors();
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "SportsOrganization",
    name: `${site.name} ${site.country}`,
    url: site.url,
    logo: `${site.url}/brand/gcl-crest.png`,
    email: site.email,
    telephone: site.phone.tel,
    sameAs: Object.values(site.social),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />

      {/* ── Hero (approved layout; pre-launch content) ───────────── */}
      <section className="relative isolate flex min-h-[640px] items-end overflow-hidden bg-forest-950 pb-12 pt-36 text-white sm:min-h-[min(92svh,880px)] sm:pb-16">
        <FairwayArt className="-z-10" photo={img("homeHero")} priority />
        <div className="container-x grid items-end gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="eyebrow-dark">
              <span className="h-px w-8 bg-gold" aria-hidden="true" />
              {prelaunch.introTitle}
            </p>
            <h1 className="mt-5 max-w-2xl text-balance text-5xl font-extrabold leading-[1.02] sm:text-6xl lg:text-7xl">
              Where Business Meets the <span className="text-gold">Fairway</span>
            </h1>
            <p className="mt-6 max-w-xl text-base text-white/80 sm:text-lg">{prelaunch.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={registerCta.href} className="btn-gold !px-6 !py-3 text-base">
                {registerCta.label} <ArrowRight size={18} />
              </Link>
              <Link href="/partner" className="btn-ghost-light !px-6 !py-3 text-base">Partner With Us</Link>
            </div>
            <Link href="/about" className="group mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-white/85 hover:text-gold-300">
              Discover the concept <ArrowRight size={16} className="transition group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* Launch card (replaces fixtures/targets for pre-launch) */}
          <div className="glass p-5 sm:p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">Official launch</p>
            <p className="mt-2 font-display text-2xl font-extrabold leading-tight">{launch.dateLabel}</p>
            <p className="text-sm text-white/75">{launch.venue} · {launch.venueStatus.toLowerCase()}</p>
            <Countdown className="mt-5" size="sm" />
            <div className="mt-5 flex flex-wrap gap-2">
              <Link href="/launch" className="btn-gold !py-2">Launch details</Link>
              <a href="/launch/calendar.ics" className="btn-ghost-light !py-2">
                <CalendarPlus size={15} /> Add to calendar
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Introducing the League ───────────────────────────────── */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-[220px_1fr]">
          <p className="eyebrow pt-3">
            <span className="h-2 w-2 rounded-full bg-fairway" aria-hidden="true" />
            The concept
          </p>
          <div>
            <p className="max-w-4xl text-balance font-display text-3xl font-bold leading-snug text-forest sm:text-4xl">
              Golf as a{" "}
              <span className="relative inline-block h-9 w-20 translate-y-1.5 overflow-hidden rounded-full bg-gradient-to-r from-fairway to-gold align-baseline sm:h-11 sm:w-24" aria-hidden="true">
                {img("homeInline") && <Photo photo={img("homeInline")} sizes="96px" className="absolute inset-0" />}
              </span>{" "}
              platform for networking, partnership and <span className="text-fairway">lasting impact</span>.
            </p>
            <p className="mt-6 max-w-3xl text-stone">{prelaunch.beyond}</p>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {participationSectors.map((s) => {
                const Icon = sectorIcons[s.key];
                return (
                  <li key={s.key} className="card p-5">
                    <span className="grid h-10 w-10 place-items-center rounded-2xl bg-fairway-100 text-fairway"><Icon size={19} /></span>
                    <p className="mt-4 font-display font-bold text-forest">{s.title}</p>
                    <p className="mt-1 text-sm text-stone">{s.body}</p>
                  </li>
                );
              })}
            </ul>
            <div className="mt-8"><MoreLink href="/about">Discover the concept</MoreLink></div>
          </div>
        </div>
      </Section>

      {/* ── Official launch ─────────────────────────────────────── */}
      <section className="container-x">
        <div className="relative isolate overflow-hidden rounded-[2.5rem] bg-forest px-5 py-12 text-white sm:px-12 sm:py-14">
          <div className="bg-grain absolute inset-0 -z-10" aria-hidden="true" />
          <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center">
            <div>
              <p className="eyebrow-dark"><span className="h-px w-8 bg-gold" aria-hidden="true" />Official launch</p>
              <h2 className="mt-3 text-balance text-3xl font-extrabold sm:text-4xl">{prelaunch.newChapter}</h2>
              <p className="mt-3 max-w-xl text-white/75">{prelaunch.launchLine}</p>
              <LaunchDetails className="mt-6" />
            </div>
            <div>
              <Countdown size="md" />
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href={registerCta.href} className="btn-gold">{registerCta.label}</Link>
                <Link href="/launch" className="btn-ghost-light">About the launch</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Beyond the fairways ─────────────────────────────────── */}
      <Section
        eyebrow="Our impact"
        title="Beyond the fairways"
        intro="Our strategic commitments to the game, to young people and to the environment."
        action={<MoreLink href="/our-impact">Our impact</MoreLink>}
      >
        <ul className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 lg:grid-cols-4">
          {impactCommitments.map((c) => (
            <li key={c.key} className="card w-[80%] max-w-[300px] shrink-0 snap-center overflow-hidden sm:w-auto sm:max-w-none">
              <Photo photo={img(c.image)} fallbackTone="fairway" sizes="(min-width:1024px) 300px, (min-width:640px) 50vw, 80vw" className="h-40" />
              <div className="p-5">
                <h3 className="font-display text-lg font-bold text-forest">{c.title}</h3>
                <p className="mt-1.5 text-sm text-stone">{c.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      {/* ── Partners (confirmed only) ───────────────────────────── */}
      <Section className="!pt-0">
        <div className="flex flex-col items-center gap-5 rounded-3xl border border-line bg-white/60 px-6 py-8 text-center md:flex-row md:justify-between md:text-left">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-stone">Partners</p>
          {sponsors.length > 0 ? (
            <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
              {sponsors.map((s) => <li key={s.id} className="font-display text-lg font-bold text-forest/70">{s.name}</li>)}
            </ul>
          ) : (
            <p className="text-sm text-stone">Partnership opportunities are open to organisations that share our vision.</p>
          )}
          <MoreLink href="/partner">Partner with us</MoreLink>
        </div>
      </Section>

      <CtaBand
        image={img("ctaBand")}
        title="Be part of the beginning"
        body="Register your interest in participating, sponsoring or partnering with Golf Corporate League Uganda."
        primary={{ href: registerCta.href, label: registerCta.label }}
        secondary={{ href: "/partner", label: "Partner With Us" }}
      />
    </>
  );
}
