import { Building2, CheckCircle2, Eye, HeartHandshake, Landmark, Target, Users } from "lucide-react";
import type { Metadata } from "next";
import { CtaBand, PageHero, Section } from "@/components/ui";
import { conceptParagraphs, mission, objectives, participationSectors, vision } from "@/lib/content/editorial";
import { img } from "@/lib/content/images";
import { featureFlags, registerCta } from "@/lib/config/site";
import { getPublicLeaders } from "@/lib/services";
import { initials } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About the League",
  description: "The background, concept, vision and mission of Golf Corporate League Uganda, and who can take part.",
};

const sectorIcons = { private: Building2, government: Landmark, ngo: HeartHandshake, civil: Users } as const;

export default async function AboutPage() {
  // Leadership stays unpublished until management/governance information is approved (pre-launch brief §3)
  const leaders = featureFlags.showLeadership ? await getPublicLeaders() : [];

  return (
    <>
      <PageHero
        image={img("aboutHero")}
        eyebrow="About the League"
        title="Golf as a platform for connection."
        intro="Golf Corporate League Uganda brings institutions together through golf, professional networking, strategic partnerships and sustainable impact."
        featureColumns={2}
        features={[
          { icon: Eye, title: "Our vision", body: vision },
          { icon: Target, title: "Our mission", body: mission },
        ]}
      />

      <Section eyebrow="Background" title="The concept">
        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <div className="prose-gcl max-w-3xl text-lg">
            {conceptParagraphs.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
          </div>
          <aside className="card self-start bg-forest p-7 text-white">
            <p className="eyebrow-dark">Our objectives</p>
            <ul className="mt-4 space-y-3 text-sm">
              {objectives.map((o) => (
                <li key={o} className="flex gap-2.5">
                  <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-gold" />
                  <span className="text-white/90">{o}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </Section>

      <Section
        eyebrow="Participation"
        title="Who can take part"
        intro="The League is open to organisations from across Uganda's institutional landscape."
        className="!pt-0"
      >
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {participationSectors.map((s) => {
            const Icon = sectorIcons[s.key];
            return (
              <li key={s.key} className="card p-6">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gold-100 text-forest"><Icon size={20} /></span>
                <h3 className="mt-5 font-display text-lg font-bold text-forest">{s.title}</h3>
                <p className="mt-2 text-sm text-stone">{s.body}</p>
              </li>
            );
          })}
        </ul>
      </Section>

      {leaders.length > 0 && (
        <Section eyebrow="Leadership" title="The team behind the league">
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {leaders.map((l) => (
              <li key={l.id} className="card flex items-center gap-5 p-6">
                <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-forest to-fairway font-display text-xl font-extrabold text-gold-300" aria-hidden="true">
                  {initials(l.name)}
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-forest">{l.name}</h3>
                  <p className="text-sm text-stone">{l.role ?? "Leadership Team"}</p>
                </div>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <CtaBand
        image={img("ctaBand")}
        title="Join us from the very beginning"
        body="Register your interest in participating, or talk to us about partnering with the League."
        primary={{ href: registerCta.href, label: registerCta.label }}
        secondary={{ href: "/partner", label: "Partner With Us" }}
      />
    </>
  );
}
