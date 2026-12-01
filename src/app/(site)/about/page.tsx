import { Briefcase, Eye, HeartHandshake, Scale, Target, Trophy } from "lucide-react";
import { img } from "@/lib/content/images";
import type { Metadata } from "next";
import { Badge, CtaBand, PageHero, PlannedBadge, Section } from "@/components/ui";
import { mission, roadmap, strategicPillars, vision } from "@/lib/content/editorial";
import { featureFlags } from "@/lib/config/site";
import { getPublicLeaders } from "@/lib/services";
import { initials } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About",
  description: "The vision, mission, strategic pillars and leadership of the Golf Corporate League Uganda.",
};

const pillarIcons = { sport: Trophy, business: Briefcase, impact: HeartHandshake, governance: Scale } as const;

export default async function AboutPage() {
  const leaders = await getPublicLeaders();

  return (
    <>
      <PageHero
        image={img("aboutHero")} eyebrow="About GCL"
        title="Built on the fairway. Driven by purpose."
        intro="The Golf Corporate League brings Uganda's business community together through competitive team golf, and puts the league's reach behind young golfers and greener courses."
        featureColumns={2}
        features={[
          { icon: Eye, title: "Our vision", body: vision },
          { icon: Target, title: "Our mission", body: mission },
        ]}
      />

      <Section eyebrow="Strategic pillars" title="What guides every decision">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {strategicPillars.map((p) => {
            const Icon = pillarIcons[p.key as keyof typeof pillarIcons];
            return (
              <article key={p.key} className="card p-6">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gold-100 text-forest"><Icon size={20} /></span>
                <h3 className="mt-5 font-display text-xl font-bold text-forest">{p.title}</h3>
                <p className="mt-2 text-sm text-stone">{p.body}</p>
              </article>
            );
          })}
        </div>
      </Section>

      <Section
        eyebrow="3-year roadmap"
        title={<>Where we plan to go <PlannedBadge /></>}
        intro="This roadmap is a planned ambition, not a commitment or a record of results. Milestones depend on partner support and will be updated as the league develops."
      >
        <ol className="relative grid gap-5 lg:grid-cols-3">
          {roadmap.map((r, i) => (
            <li key={r.year} className="card relative p-7">
              <div className="flex items-center justify-between">
                <span className="font-display text-sm font-bold uppercase tracking-wider text-fairway">{r.year}</span>
                <span className="grid h-9 w-9 place-items-center rounded-full bg-forest font-display text-sm font-bold text-gold">{i + 1}</span>
              </div>
              <h3 className="mt-3 font-display text-xl font-bold text-forest">{r.title}</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-stone">
                {r.items.map((it) => (
                  <li key={it} className="flex gap-2.5"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />{it}</li>
                ))}
              </ul>
              <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-gold-700">Planned</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section eyebrow="Leadership" title="The team behind the league">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {leaders.map((l) => (
            <li key={l.id} className="card flex items-center gap-5 p-6">
              {l.photoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={l.photoUrl} alt="" className="h-20 w-20 shrink-0 rounded-2xl object-cover" />
              ) : (
                <span
                  className={`grid h-20 w-20 shrink-0 place-items-center rounded-2xl font-display text-2xl font-extrabold ${l.status === "pending" ? "border-2 border-dashed border-line text-stone" : "bg-gradient-to-br from-forest to-fairway text-gold-300"}`}
                  aria-hidden="true"
                >
                  {l.status === "pending" ? "?" : initials(l.name)}
                </span>
              )}
              <div>
                <h3 className="font-display text-lg font-bold text-forest">{l.name}</h3>
                <p className="text-sm text-stone">{l.role ?? "Leadership Team"}</p>
                {l.status === "pending" && <Badge tone="gold" className="mt-2">Appointment pending</Badge>}
                {l.bio && <p className="mt-2 text-sm text-stone">{l.bio}</p>}
              </div>
            </li>
          ))}
        </ul>
        {!featureFlags.showPendingRoles && (
          <p className="mt-6 text-xs text-stone">Additional roles will be announced once appointments are confirmed.</p>
        )}
      </Section>

      <CtaBand
        image={img("ctaBand")}
        title="Be part of the first season"
        primary={{ href: "/contact?form=team", label: "Join the League" }}
        secondary={{ href: "/sponsors", label: "Partnership opportunities" }}
      />
    </>
  );
}
