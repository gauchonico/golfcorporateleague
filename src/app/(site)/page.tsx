import { ArrowRight, Images, Leaf, Recycle, Sprout, Trees, Users } from "lucide-react";
import { img } from "@/lib/content/images";
import Link from "next/link";
import { FairwayArt } from "@/components/brand/FairwayArt";
import { Photo } from "@/components/brand/Photo";
import { coverFor } from "@/lib/content/images";
import { EventGrid, NextTournamentCard } from "@/components/league";
import { Badge, CtaBand, MoreLink, Section, TargetBadge } from "@/components/ui";
import { leagueAtAGlance } from "@/lib/content/editorial";
import { site } from "@/lib/config/site";
import { esgInitiatives, schoolGolfTargets } from "@/lib/data/seed/programmes";
import {
  getNextTournament,
  getPublicSponsors,
  getPublishedGalleries,
  getPublishedPosts,
  getTournamentsWithVenues,
} from "@/lib/services";
import { formatDate } from "@/lib/utils";

export const revalidate = 300;

export default async function HomePage() {
  const [next, fixtures, sponsors, posts, galleries] = await Promise.all([
    getNextTournament(),
    getTournamentsWithVenues(),
    getPublicSponsors(),
    getPublishedPosts(),
    getPublishedGalleries(),
  ]);
  const upcoming = fixtures.filter((t) => t.status === "upcoming" || t.status === "registration_open").slice(0, 4);

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative isolate flex min-h-[640px] sm:min-h-[min(92svh,880px)] items-end overflow-hidden bg-forest-950 pb-12 pt-36 text-white sm:pb-16">
        <FairwayArt className="-z-10" photo={img("homeHero")} priority />
        <div className="container-x grid items-end gap-10 lg:grid-cols-[1.25fr_1fr]">
          <div>
            <p className="eyebrow-dark">
              <span className="h-px w-8 bg-gold" aria-hidden="true" />
              {site.strapline}
            </p>
            <h1 className="mt-5 max-w-2xl text-balance text-5xl font-extrabold leading-[1.02] sm:text-6xl lg:text-7xl">
              Where Business Meets the <span className="text-gold">Fairway</span>
            </h1>
            <p className="mt-6 max-w-xl text-base text-white/75 sm:text-lg">
              Uganda&apos;s corporate golf league. Sixteen company teams compete over a season of rounds, build lasting
              business relationships and support school golf, girls&apos; development and greener host courses.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact?form=team" className="btn-gold !px-6 !py-3 text-base">
                Join the League <ArrowRight size={18} />
              </Link>
              <Link href="/sponsors#enquire" className="btn-ghost-light !px-6 !py-3 text-base">
                Become a Partner
              </Link>
            </div>
            <ul className="mt-10 flex flex-wrap gap-2" aria-label="Competition formats">
              {["Stableford", "Four-Ball Better Ball", "Texas Scramble"].map((f, i) => (
                <li
                  key={f}
                  className={i === 0 ? "rounded-full bg-gold px-3.5 py-1.5 text-xs font-semibold text-forest-950" : "rounded-full border border-white/20 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white/80 backdrop-blur"}
                >
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-[1fr_190px]">
            <NextTournamentCard t={next} dark />
            <div className="glass hidden flex-col items-center justify-center p-5 text-center sm:flex">
              <svg viewBox="0 0 120 120" className="h-28 w-28" aria-hidden="true">
                <circle cx="60" cy="60" r="50" fill="none" stroke="rgb(255 255 255 / 0.15)" strokeWidth="10" />
                <circle
                  cx="60" cy="60" r="50" fill="none" stroke="#C7A45D" strokeWidth="10" strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 50 * 0.5} ${2 * Math.PI * 50}`} transform="rotate(-90 60 60)"
                />
                <text x="60" y="58" textAnchor="middle" fill="#fff" fontSize="26" fontWeight="800">≥50%</text>
                <text x="60" y="78" textAnchor="middle" fill="rgb(255 255 255 / 0.7)" fontSize="10">girls</text>
              </svg>
              <p className="mt-2 text-sm font-semibold">School Golf participation</p>
              <p className="text-xs text-white/60">Programme target</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── League at a glance ───────────────────────────────── */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-[220px_1fr]">
          <p className="eyebrow pt-3">
            <span className="h-2 w-2 rounded-full bg-fairway" aria-hidden="true" />
            League at a glance
          </p>
          <div>
            <p className="max-w-4xl text-balance font-display text-3xl font-bold leading-snug text-forest sm:text-4xl lg:text-[2.75rem]">
              A season-long league where{" "}
              <span className="relative inline-block h-9 w-20 translate-y-1.5 overflow-hidden rounded-full bg-gradient-to-r from-fairway to-gold align-baseline sm:h-11 sm:w-24" aria-hidden="true">
                {img("homeInline") && <Photo photo={img("homeInline")} sizes="96px" className="absolute inset-0" />}
              </span>{" "}
              corporate teams compete, connect and <span className="text-fairway">give back</span>.
            </p>
            <dl className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {leagueAtAGlance.map((s) => (
                <div key={s.label} className="card p-6">
                  <dt className="text-sm text-stone">{s.label}</dt>
                  <dd className="mt-1 font-display text-5xl font-extrabold text-forest">{s.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8"><MoreLink href="/the-league">How the league works</MoreLink></div>
          </div>
        </div>
      </Section>

      {/* ── Upcoming tournaments ─────────────────────────────── */}
      <section className="container-x">
        <div className="relative isolate overflow-hidden rounded-[2.5rem] bg-forest px-5 py-14 text-white sm:px-12">
          <div className="bg-grain absolute inset-0 -z-10" aria-hidden="true" />
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow-dark"><span className="h-px w-8 bg-gold" aria-hidden="true" />Upcoming tournaments</p>
              <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">The season ahead</h2>
              <p className="mt-2 max-w-xl text-white/70">
                Dates and venues are confirmed with host clubs before publication. Until then, events show as
                &ldquo;To be announced&rdquo;.
              </p>
            </div>
            <Link href="/tournaments" className="btn-gold self-start sm:self-auto">All fixtures</Link>
          </div>
          <div className="mt-10 grid gap-3">
            {upcoming.length ? (
              <EventGrid events={upcoming} bleed="-mx-5 px-5" />
            ) : (
              <div className="glass p-8 text-center">
                <p className="font-display text-2xl font-bold">To be announced</p>
                <p className="mt-1 text-sm text-white/70">The fixture list will be published soon.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── Partner strip (confirmed sponsors only) ──────────── */}
      <Section className="!py-14">
        <div className="flex flex-col items-center gap-6 rounded-3xl border border-line bg-white/60 px-6 py-8 text-center md:flex-row md:justify-between md:text-left">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-stone">Our partners</p>
          {sponsors.length > 0 ? (
            <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
              {sponsors.map((s) => (
                <li key={s.id} className="font-display text-lg font-bold text-forest/70">
                  {s.logoUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={s.logoUrl} alt={s.name} className="h-10 w-auto grayscale transition hover:grayscale-0" />
                  ) : (
                    s.name
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-stone">Founding partners will be announced soon. Partnership places are open.</p>
          )}
          <MoreLink href="/sponsors">Partner with GCL</MoreLink>
        </div>
      </Section>

      {/* ── Impact highlights ────────────────────────────────── */}
      <Section
        eyebrow="Impact"
        title="Golf that leaves a legacy"
        intro="Every season backs two programmes: introducing young people, especially girls, to golf, and improving the environment at host courses."
      >
        <div className="grid gap-6 lg:grid-cols-2">
          <article className="card relative overflow-hidden p-7 sm:p-9">
            {img("homeSchoolGolf") && (
              <Photo photo={img("homeSchoolGolf")} sizes="(min-width:1024px) 600px, 100vw" className="-mx-7 -mt-7 mb-7 h-48 sm:-mx-9 sm:-mt-9 sm:mb-8" />
            )}
            <div className="flex items-center justify-between gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-fairway-100 text-fairway"><Users size={22} /></span>
              <TargetBadge />
            </div>
            <h3 className="mt-5 font-display text-2xl font-bold text-forest">School Golf &amp; Girls&apos; Development</h3>
            <p className="mt-2 text-stone">Coaching, mentoring and equipment for partner schools, with girls making up at least half of participants.</p>
            <dl className="mt-8 grid grid-cols-3 gap-3">
              {schoolGolfTargets.map((t) => (
                <div key={t.label} className="flex aspect-square flex-col-reverse items-center justify-center rounded-full border-2 border-dashed border-fairway/30 bg-ivory text-center">
                  <dt className="px-2 text-[11px] leading-tight text-stone sm:text-xs">{t.label}</dt>
                  <dd className="font-display text-2xl font-extrabold text-forest sm:text-3xl">{t.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8"><MoreLink href="/school-golf">Explore the programme</MoreLink></div>
          </article>

          <article className="card relative overflow-hidden bg-forest p-7 text-white sm:p-9">
            {img("homeEsg") && (
              <Photo photo={img("homeEsg")} sizes="(min-width:1024px) 600px, 100vw" className="-mx-7 -mt-7 mb-7 h-48 sm:-mx-9 sm:-mt-9 sm:mb-8" />
            )}
            <div className="flex items-center justify-between gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10 text-gold"><Leaf size={22} /></span>
              <Badge tone="gold">Planned</Badge>
            </div>
            <h3 className="mt-5 font-display text-2xl font-bold">ESG &amp; Sustainability</h3>
            <p className="mt-2 text-white/70">Practical, measurable work at every host course, tracked from baseline to end-line.</p>
            <ul className="mt-8 grid gap-3">
              {esgInitiatives.map((e) => {
                const Icon = e.icon === "tree" ? Trees : e.icon === "recycle" ? Recycle : Sprout;
                return (
                  <li key={e.id} className="flex items-start gap-3 rounded-2xl bg-white/5 p-4">
                    <Icon size={18} className="mt-0.5 shrink-0 text-gold" />
                    <div>
                      <p className="font-semibold">{e.title}</p>
                      <p className="text-sm text-white/65">{e.description}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="mt-8">
              <Link href="/esg" className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold-300 hover:text-gold">
                Our ESG commitments <ArrowRight size={15} />
              </Link>
            </div>
          </article>
        </div>
      </Section>

      {/* ── News & gallery ───────────────────────────────────── */}
      <Section eyebrow="Media Centre" title="News & gallery" action={<MoreLink href="/media">Visit the Media Centre</MoreLink>}>
        <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          <div className="grid gap-5 sm:grid-cols-2">
            {posts.slice(0, 2).map((p) => (
              <Link key={p.id} href={`/media/${p.slug}`} className="card group overflow-hidden">
                <Photo photo={coverFor(p.id)} fallbackTone={p.coverTone} label={p.type === "press_release" ? "Press release" : "News"} sizes="(min-width:1024px) 400px, 100vw" className="h-44" />
                <div className="p-5">
                  <p className="text-xs text-stone">{formatDate(p.publishedAt)}</p>
                  <h3 className="mt-1 font-display text-lg font-bold leading-snug text-forest group-hover:text-fairway">{p.title}</h3>
                  <p className="mt-2 line-clamp-2 text-sm text-stone">{p.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="card p-5">
            <p className="flex items-center gap-2 font-display font-bold text-forest"><Images size={18} className="text-fairway" />Latest galleries</p>
            <ul className="mt-4 grid gap-3">
              {galleries.slice(0, 3).map((g) => (
                <li key={g.id}>
                  <Link href="/media#galleries" className="group flex items-center gap-3">
                    <Photo photo={coverFor(g.id)} fallbackTone={g.coverTone} sizes="80px" className="h-16 w-20 shrink-0 rounded-xl" />
                    <span>
                      <span className="block font-semibold text-charcoal group-hover:text-fairway">{g.title}</span>
                      <span className="text-xs text-stone">{g.photoCount} photos · {formatDate(g.date)}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <CtaBand
        image={img("ctaBand")}
        title="Bring your company to the fairway"
        body="Register interest for a team place, or talk to us about partnering with the league and its impact programmes."
        primary={{ href: "/contact?form=team", label: "Join the League" }}
        secondary={{ href: "/sponsors#enquire", label: "Become a Partner" }}
      />
    </>
  );
}
