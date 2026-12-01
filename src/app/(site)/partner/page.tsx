import { Handshake, Leaf, Network, Sparkles } from "lucide-react";
import type { Metadata } from "next";
import { InterestForm } from "@/components/forms/InterestForm";
import { PageHero, Section } from "@/components/ui";
import { partnerReasons } from "@/lib/content/editorial";
import { img } from "@/lib/content/images";
import { site } from "@/lib/config/site";

export const metadata: Metadata = {
  title: "Partner With Us",
  description: "An invitation to organisations interested in partnering with or sponsoring Golf Corporate League Uganda.",
};

const icons = [Network, Sparkles, Leaf, Handshake];

export default function PartnerPage() {
  return (
    <>
      <PageHero
        image={img("sponsorsHero")}
        eyebrow="Partner With Us"
        title="Help shape a new chapter in Ugandan golf."
        intro="We welcome organisations that share our vision for golf, networking and lasting impact to partner with or sponsor the League."
      >
        <a href="#enquire" className="btn-gold !px-6 !py-3">Start a conversation</a>
      </PageHero>

      <Section eyebrow="Why partner" title="Be part of something new">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {partnerReasons.map((r, i) => {
            const Icon = icons[i];
            return (
              <li key={r.title} className="card p-6">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-fairway-100 text-fairway"><Icon size={20} /></span>
                <h2 className="mt-5 font-display text-lg font-bold text-forest">{r.title}</h2>
                <p className="mt-2 text-sm text-stone">{r.body}</p>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section id="enquire" eyebrow="Get in touch" title="Talk to us about partnering" className="!pt-0">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.6fr]">
          <div className="space-y-4 text-stone">
            <p>
              Partnership and sponsorship opportunities are shared directly with interested organisations. Tell us a little
              about your organisation and we&apos;ll be in touch.
            </p>
            <div className="card space-y-2 p-5 text-sm">
              <p className="font-semibold text-forest">Prefer to reach us directly?</p>
              <p><a href={`mailto:${site.email}`} className="font-medium text-forest underline-offset-2 hover:underline">{site.email}</a></p>
              <p><a href={`tel:${site.phone.tel}`} className="font-medium text-forest underline-offset-2 hover:underline">{site.phone.display}</a></p>
            </div>
          </div>
          <InterestForm defaultInterest="sponsorship" />
        </div>
      </Section>
    </>
  );
}
