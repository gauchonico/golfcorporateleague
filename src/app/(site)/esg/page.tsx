import { BarChart3, Recycle, Trees } from "lucide-react";
import { img } from "@/lib/content/images";
import type { Metadata } from "next";
import { Photo } from "@/components/brand/Photo";
import { Badge, CtaBand, PageHero, PlannedBadge, Section } from "@/components/ui";
import { esgInitiatives, evaluationPhases } from "@/lib/data/seed/programmes";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "ESG & Sustainability",
  description: "Tree planting, waste separation at host courses, and transparent baseline, mid-term and end-line evaluation.",
};

const icons = { tree: Trees, recycle: Recycle, chart: BarChart3, droplet: BarChart3 };
const photos = { tree: "esgTrees", recycle: "esgBins", chart: "esgMeasure", droplet: "esgMeasure" } as const;

export default function EsgPage() {
  return (
    <>
      <PageHero
        image={img("esgHero")} eyebrow="ESG & Sustainability"
        title="Leave every course better than we found it."
        intro="Practical environmental work at host courses and partner schools, measured from day one and reported openly."
      />

      <Section eyebrow="Initiatives" title={<>What we&apos;re committing to <PlannedBadge /></>}>
        <div className="grid gap-5 lg:grid-cols-3">
          {esgInitiatives.map((e) => {
            const Icon = icons[e.icon];
            return (
              <article key={e.id} className="card flex flex-col overflow-hidden p-7">
                <Photo photo={img(photos[e.icon])} sizes="(min-width:1024px) 400px, 100vw" className="-mx-7 -mt-7 mb-6 h-44" />
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-forest text-gold"><Icon size={22} /></span>
                <h3 className="mt-5 font-display text-xl font-bold text-forest">{e.title}</h3>
                <p className="mt-2 flex-1 text-sm text-stone">{e.description}</p>
                <dl className="mt-6 rounded-2xl bg-ivory p-4 text-sm">
                  <dt className="text-xs uppercase tracking-wider text-stone">{e.metricLabel}</dt>
                  <dd className="mt-0.5 font-semibold text-forest">{e.target}</dd>
                </dl>
              </article>
            );
          })}
        </div>
      </Section>

      <Section
        eyebrow="Measurement"
        title="Baseline → Mid-term → End-line"
        intro="Every programme cycle is evaluated three times, so partners can see real change instead of activity counts."
        className="!pt-0"
      >
        <ol className="grid gap-5 lg:grid-cols-3">
          {evaluationPhases.map((p, i) => (
            <li key={p.phase} className="card relative p-7">
              <div className="flex items-center justify-between">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-gold font-display font-extrabold text-forest-950">{i + 1}</span>
                <Badge tone={p.status === "complete" ? "green" : p.status === "in_progress" ? "dark" : "gold"}>
                  {p.status.replace("_", " ")}
                </Badge>
              </div>
              <h3 className="mt-4 font-display text-2xl font-bold text-forest">{p.phase}</h3>
              <p className="text-sm font-medium text-fairway">{p.timing}</p>
              <ul className="mt-4 space-y-2 text-sm text-stone">
                {p.focus.map((f) => (
                  <li key={f} className="flex gap-2"><span className={cn("mt-2 h-1.5 w-1.5 shrink-0 rounded-full", "bg-fairway")} />{f}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </Section>

      <CtaBand
        image={img("ctaBand")}
        title="Partner on sustainability"
        body="Tree planting, bin stations and evaluation reports can be co-branded with ESG partners."
        primary={{ href: "/sponsors#enquire", label: "Talk to partnerships" }}
      />
    </>
  );
}
