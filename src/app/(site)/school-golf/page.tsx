import { GraduationCap, Quote, School, Sparkles } from "lucide-react";
import Image from "next/image";
import { img } from "@/lib/content/images";
import type { Metadata } from "next";
import { Photo } from "@/components/brand/Photo";
import { CtaBand, PageHero, SampleBadge, Section } from "@/components/ui";
import { impactStories, schoolGolfPillars } from "@/lib/data/seed/programmes";

export const metadata: Metadata = {
  title: "School Golf & Girls' Development",
  description: "GCL's programme introducing school learners, especially girls, to golf through coaching, mentoring and equipment.",
};

const howPhotos = ["howCoaching", "howMentoring", "howEquipment", "howPathways"] as const;

export default function SchoolGolfPage() {
  return (
    <>
      <PageHero
        image={img("schoolGolfHero")} eyebrow="School Golf & Girls' Development"
        title="Opening the fairway to the next generation."
        intro="Coaching, mentoring and equipment that bring golf to school learners, with girls at the centre of the programme. Figures below are year-one programme targets, not results."
        featureColumns={3}
        features={[
          { icon: School, title: "6 partner schools", tag: "Target", body: "Partner schools in the programme's first year." },
          { icon: GraduationCap, title: "120 learners", tag: "Target", body: "Learners introduced to golf through coaching clinics." },
          { icon: Sparkles, title: "≥50% girls", tag: "Target", body: "Girls as at least half of all participants, with mentoring support." },
        ]}
      />

      <Section eyebrow="How it works" title="Four ways we support learners">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {schoolGolfPillars.map((p, i) => {
            return (
              <article key={p.title} className="card overflow-hidden">
                <Photo photo={img(howPhotos[i])} fallbackTone="fairway" sizes="(min-width:1024px) 300px, (min-width:640px) 50vw, 100vw" className="h-44" />
                <div className="p-6">
                <h3 className="font-display text-lg font-bold text-forest">{p.title}</h3>
                <p className="mt-2 text-sm text-stone">{p.body}</p>
                </div>
              </article>
            );
          })}
        </div>
      </Section>

      <Section eyebrow="Girls' development" title="Why girls come first">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="card overflow-hidden bg-forest p-8 text-white">
            <Photo photo={img("schoolGolfStory")} sizes="(min-width:1024px) 600px, 100vw" className="-mx-8 -mt-8 mb-6 h-52" />
            <p className="text-lg leading-relaxed text-white/85">
              Golf builds confidence, focus and networks that last well beyond the course. By aiming for at least half of
              participants to be girls, and pairing them with mentors from Uganda&apos;s business community, the programme
              opens doors to sport, education and leadership.
            </p>
            <p className="mt-6 text-sm font-semibold text-gold">Target: ≥50% girls across all programme activities</p>
          </div>
          <div className="grid gap-4">
            {impactStories.map((s) => (
              <figure key={s.id} className="card flex gap-4 overflow-hidden p-4 sm:p-5">
                {s.imageUrl && (
                  <span className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl sm:h-24 sm:w-24">
                    <Image src={s.imageUrl} alt="" fill sizes="96px" className="object-cover" />
                  </span>
                )}
                <div className="min-w-0">
                  <p className="font-display font-bold leading-snug text-forest">{s.title}</p>
                  <blockquote className="mt-1 text-sm text-charcoal">
                    <Quote size={14} className="mr-1 inline -translate-y-0.5 text-gold-700" aria-hidden="true" />
                    {s.quote}
                  </blockquote>
                  <figcaption className="mt-2 flex flex-wrap items-center gap-2 text-xs text-stone">
                    <span>{s.attribution}</span>
                    {s.isSample && <SampleBadge />}
                  </figcaption>
                </div>
              </figure>
            ))}
          </div>
        </div>
      </Section>

      <CtaBand
        image={img("ctaBand")}
        title="Support a school, mentor a learner"
        body="Corporate teams, partners and volunteers can all take part. Equipment donations are welcome."
        primary={{ href: "/contact?form=general", label: "Get involved" }}
        secondary={{ href: "/sponsors#enquire", label: "Programme partnerships" }}
      />
    </>
  );
}
