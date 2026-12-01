import { Check, FileText, Mail } from "lucide-react";
import { img } from "@/lib/content/images";
import type { Metadata } from "next";
import { GclForm } from "@/components/forms/GclForm";
import { PageHero, Section } from "@/components/ui";
import { getPublicSponsors, getRepository } from "@/lib/services";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Sponsors & Partners",
  description: "Partner with the Golf Corporate League Uganda: Title, Gold and Silver partnerships, plus School Golf and ESG programme partnerships.",
};
export const revalidate = 300;

export default async function SponsorsPage() {
  const [tiers, sponsors] = await Promise.all([getRepository().getSponsorTiers(), getPublicSponsors()]);

  return (
    <>
      <PageHero
        image={img("sponsorsHero")} eyebrow="Sponsors & Partners"
        title="Partner with purpose."
        intro="Put your brand in front of Uganda's corporate leaders at every round, and back programmes that grow the game and protect host courses."
      >
        <a href="#enquire" className="btn-gold">Request the prospectus</a>
      </PageHero>

      <Section eyebrow="Partnership tiers" title="Three ways to partner" intro="Packages are tailored to each partner. Investment details are in the prospectus, sent on request.">
        <div className="grid gap-5 lg:grid-cols-3">
          {tiers.map((t) => {
            const featured = t.tier === "title";
            return (
              <article key={t.tier} className={cn("card flex flex-col p-7", featured && "bg-forest text-white ring-2 ring-gold")}>
                <p className={cn("text-xs font-semibold uppercase tracking-[0.18em]", featured ? "text-gold" : "text-fairway")}>{t.availability}</p>
                <h3 className={cn("mt-2 font-display text-3xl font-extrabold", featured ? "text-white" : "text-forest")}>{t.label}</h3>
                <p className={cn("mt-1 text-sm", featured ? "text-white/70" : "text-stone")}>{t.headline}</p>
                <ul className="mt-6 flex-1 space-y-3 text-sm">
                  {t.benefits.map((b) => (
                    <li key={b} className="flex gap-2.5">
                      <Check size={16} className={cn("mt-0.5 shrink-0", featured ? "text-gold" : "text-fairway")} />
                      {b}
                    </li>
                  ))}
                </ul>
                <p className={cn("mt-6 flex items-center gap-2 rounded-2xl p-3 text-xs", featured ? "bg-white/10" : "bg-ivory text-forest")}>
                  <FileText size={14} /> Investment details in the prospectus
                </p>
              </article>
            );
          })}
        </div>
      </Section>

      <Section eyebrow="Current partners" title="Our partners" className="!pt-0">
        {sponsors.length ? (
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {sponsors.map((s) => (
              <li key={s.id} className="card grid h-28 place-items-center p-4 text-center">
                {s.logoUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={s.logoUrl} alt={s.name} className="max-h-14 w-auto" />
                ) : (
                  <span className="font-display font-bold text-forest">{s.name}</span>
                )}
                <span className="text-[11px] uppercase tracking-wider text-stone">{s.tier}</span>
              </li>
            ))}
          </ul>
        ) : (
          <div className="rounded-3xl border border-dashed border-forest/20 bg-white/60 p-8 text-center">
            <p className="font-display text-lg font-bold text-forest">Founding partner places are open</p>
            <p className="mx-auto mt-1 max-w-md text-sm text-stone">Partners are listed here once agreements are confirmed. Logos appear only with written approval.</p>
          </div>
        )}
      </Section>

      <Section id="enquire" eyebrow="Enquire" title="Request the partnership prospectus">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.6fr]">
          <div className="space-y-4">
            <p className="text-stone">
              Tell us a little about your organisation and objectives. Your enquiry goes straight to the GCL
              partnerships team, who will send the prospectus and arrange a conversation.
            </p>
            <div className="card flex items-start gap-3 p-5">
              <Mail size={18} className="mt-0.5 text-fairway" />
              <div className="text-sm">
                <p className="font-semibold text-forest">Partnerships team</p>
                <p className="text-stone">We usually respond within a few working days.</p>
              </div>
            </div>
          </div>
          <GclForm variant="sponsor" prospectus />
        </div>
      </Section>
    </>
  );
}
