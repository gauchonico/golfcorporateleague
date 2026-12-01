import { GraduationCap, Leaf, Sparkles, Users } from "lucide-react";
import type { Metadata } from "next";
import { Photo } from "@/components/brand/Photo";
import { CtaBand, PageHero, Section } from "@/components/ui";
import { impactCommitments, prelaunch } from "@/lib/content/editorial";
import { img } from "@/lib/content/images";

export const metadata: Metadata = {
  title: "Our Impact",
  description: "Golf Corporate League Uganda's commitments to golf in schools, girls and young people, the next generation of golfers and environmental sustainability.",
};

export default function OurImpactPage() {
  return (
    <>
      <PageHero
        image={img("schoolGolfHero")}
        eyebrow="Our Impact"
        title="Beyond the fairways."
        intro={prelaunch.beyond}
        features={[
          { icon: GraduationCap, title: "Golf in schools" },
          { icon: Users, title: "Girls & young people" },
          { icon: Sparkles, title: "Next generation" },
          { icon: Leaf, title: "Sustainability" },
        ]}
      />

      <Section eyebrow="Our commitments" title="Growing the game, responsibly" intro="These are our strategic commitments. Programme details will be shared as they are confirmed.">
        <ul className="grid gap-6 md:grid-cols-2">
          {impactCommitments.map((c, i) => (
            <li key={c.key} className="card grid overflow-hidden sm:grid-cols-[200px_1fr]">
              <Photo photo={img(c.image)} fallbackTone={i % 2 ? "forest" : "fairway"} sizes="(min-width:640px) 200px, 100vw" className="h-44 sm:h-full" />
              <div className="p-6">
                <span className="font-display text-sm font-bold text-gold-700">0{i + 1}</span>
                <h2 className="mt-1 font-display text-xl font-bold text-forest">{c.title}</h2>
                <p className="mt-2 text-stone">{c.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand
        image={img("ctaBand")}
        title="Share our commitment?"
        body="Organisations that want to support golf development and sustainability are invited to get in touch."
        primary={{ href: "/partner", label: "Partner With Us" }}
        secondary={{ href: "/register-interest", label: "Register Your Interest" }}
      />
    </>
  );
}
