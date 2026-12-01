import { Building2, CheckCircle2, ChevronDown, Flag, UserCheck, Users } from "lucide-react";
import { img } from "@/lib/content/images";
import type { Metadata } from "next";
import { CtaBand, PageHero, Section } from "@/components/ui";
import { formats, leagueFaqs, leagueRules } from "@/lib/content/editorial";

export const metadata: Metadata = {
  title: "The League",
  description: "How the Golf Corporate League works: 16 corporate teams, squads of up to 6, 4 players per event, and three competition formats.",
};

export default function LeaguePage() {
  return (
    <>
      <PageHero
        image={img("leagueHero")} eyebrow="The League"
        title="Team golf, built for business."
        intro="A season of competitive rounds between corporate teams, with handicap-based formats so every team has a real chance and every round counts."
        features={[
          { icon: Building2, title: "16 corporate teams", body: "One season, sixteen company entries competing for the league title." },
          { icon: Users, title: "Squads of up to 6", body: "Register up to six players and rotate them across the season." },
          { icon: UserCheck, title: "4 players per event", body: "Pick your strongest four for each round's format and course." },
          { icon: Flag, title: "3 formats", body: "Stableford, Four-Ball Better Ball and Texas Scramble." },
        ]}
      />

      <Section eyebrow="Competition concept" title="How a season works">
        <ol className="grid gap-5 md:grid-cols-4">
          {[
            ["Enter", "Companies register a team of up to 6 players for the season."],
            ["Select", "Before each event, teams choose 4 players from their squad."],
            ["Compete", "Rounds rotate through Stableford, Four-Ball Better Ball and Texas Scramble."],
            ["Climb", "Finishing positions earn league points toward the season standings."],
          ].map(([t, b], i) => (
            <li key={t} className="card p-6">
              <span className="font-display text-4xl font-extrabold text-gold-700">0{i + 1}</span>
              <h3 className="mt-3 font-display text-lg font-bold text-forest">{t}</h3>
              <p className="mt-1 text-sm text-stone">{b}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section eyebrow="Formats" title="Three ways to play" className="!pt-0">
        <div className="grid gap-5 lg:grid-cols-3">
          {formats.map((f, i) => (
            <article key={f.name} className={i === 0 ? "card bg-forest p-7 text-white" : "card p-7"}>
              <h3 className={`font-display text-2xl font-bold ${i === 0 ? "text-gold" : "text-forest"}`}>{f.name}</h3>
              <p className={`mt-2 text-sm ${i === 0 ? "text-white/75" : "text-stone"}`}>{f.summary}</p>
              <ul className="mt-5 space-y-2 text-sm">
                {f.scoring.map((s) => (
                  <li key={s} className="flex gap-2">
                    <CheckCircle2 size={16} className={`mt-0.5 shrink-0 ${i === 0 ? "text-gold" : "text-fairway"}`} />
                    {s}
                  </li>
                ))}
              </ul>
              <p className={`mt-5 rounded-2xl p-3 text-xs ${i === 0 ? "bg-white/10" : "bg-ivory text-forest"}`}>
                <strong>Team scoring:</strong> {f.teamRule}
              </p>
            </article>
          ))}
        </div>
      </Section>

      <Section eyebrow="Rules" title="League rules at a glance" intro="Full conditions of competition are published in the entry pack.">
        <ol className="card divide-y divide-line/70">
          {leagueRules.map((r, i) => (
            <li key={r} className="flex gap-4 p-5">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-fairway-100 font-display text-sm font-bold text-forest">{i + 1}</span>
              <p className="pt-1 text-charcoal">{r}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section eyebrow="FAQs" title="Frequently asked questions">
        <div className="grid gap-3">
          {leagueFaqs.map((f) => (
            <details key={f.q} className="card group p-0 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer items-center justify-between gap-4 p-5 font-display text-lg font-bold text-forest">
                {f.q}
                <ChevronDown size={20} className="shrink-0 transition group-open:rotate-180" />
              </summary>
              <p className="px-5 pb-5 text-stone">{f.a}</p>
            </details>
          ))}
        </div>
      </Section>

      <CtaBand
        image={img("ctaBand")}
        title="Ready to tee off?"
        body="Team places are limited to 16 per season."
        primary={{ href: "/contact?form=team", label: "Register team interest" }}
        secondary={{ href: "/tournaments", label: "View fixtures" }}
      />
    </>
  );
}
