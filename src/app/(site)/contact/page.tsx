import { Globe, Mail, Phone } from "lucide-react";
import type { Metadata } from "next";
import { SocialLinks } from "@/components/brand/SocialLinks";
import { InterestForm } from "@/components/forms/InterestForm";
import { PageHero, Section } from "@/components/ui";
import { img } from "@/lib/content/images";
import { site } from "@/lib/config/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Golf Corporate League Uganda by email, phone or social media, or send us an enquiry.",
};

export default function ContactPage() {
  const rows = [
    { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
    { icon: Phone, label: "Telephone", value: site.phone.display, href: `tel:${site.phone.tel}` },
    { icon: Globe, label: "Website", value: `www.${site.domain}`, href: site.url },
  ];

  return (
    <>
      <PageHero image={img("contactHero")} eyebrow="Contact" title="We'd love to hear from you." intro="Questions about the League, the launch or partnering with us? Get in touch." />
      <Section>
        <div className="grid gap-8 lg:grid-cols-[340px_1fr]">
          <aside className="space-y-4">
            <ul className="card divide-y divide-line/60">
              {rows.map((r) => (
                <li key={r.label}>
                  <a href={r.href} className="flex items-center gap-4 p-5 hover:bg-ivory/60">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-fairway-100 text-fairway"><r.icon size={19} /></span>
                    <span>
                      <span className="block text-xs font-semibold uppercase tracking-wider text-stone">{r.label}</span>
                      <span className="font-semibold text-forest">{r.value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="card p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-stone">Follow us</p>
              <SocialLinks tone="dark" className="mt-3" />
            </div>
          </aside>
          <div>
            <h2 className="mb-4 font-display text-2xl font-bold text-forest">Send us an enquiry</h2>
            <InterestForm defaultInterest="general" />
          </div>
        </div>
      </Section>
    </>
  );
}
