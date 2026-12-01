import { Lock, ShieldCheck, Timer } from "lucide-react";
import { img } from "@/lib/content/images";
import type { Metadata } from "next";
import { ContactTabs } from "@/components/forms/ContactTabs";
import { PageHero, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Contact / Join",
  description: "Enter a corporate team, enquire about sponsorship, or get in touch with the Golf Corporate League Uganda.",
};

type Props = { searchParams: Promise<{ form?: string }> };

export default async function ContactPage({ searchParams }: Props) {
  const { form } = await searchParams;
  const initial = form === "sponsor" || form === "general" ? form : "team";

  return (
    <>
      <PageHero
        image={img("contactHero")} eyebrow="Contact / Join"
        title="Let's get you on the tee sheet."
        intro="Choose the form that fits. Each one goes to the right GCL team."
      />
      <Section>
        <ContactTabs initial={initial} />
        <ul className="mt-12 grid gap-4 text-sm text-stone sm:grid-cols-3">
          <li className="flex items-start gap-3"><Lock size={18} className="mt-0.5 shrink-0 text-fairway" />Submissions are stored privately. Only authorised GCL staff can view or export them.</li>
          <li className="flex items-start gap-3"><ShieldCheck size={18} className="mt-0.5 shrink-0 text-fairway" />Spam protection and validation on every form. We never sell your data.</li>
          <li className="flex items-start gap-3"><Timer size={18} className="mt-0.5 shrink-0 text-fairway" />We aim to respond within a few working days.</li>
        </ul>
      </Section>
    </>
  );
}
