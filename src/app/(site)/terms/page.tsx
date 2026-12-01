import type { Metadata } from "next";
import { PageHero, Section } from "@/components/ui";

export const metadata: Metadata = { title: "Terms of Use" };

export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms of Use" intro="Draft for review. Last updated: to be confirmed." />
      <Section>
        <div className="prose-gcl mx-auto max-w-3xl">
          <h2 className="mb-3 mt-2 text-2xl font-bold text-forest">Use of this website</h2>
          <p>This website provides information about the Golf Corporate League Uganda. Content is provided for general information and may change without notice.</p>
          <h2 className="mb-3 mt-8 text-2xl font-bold text-forest">Targets &amp; plans</h2>
          <p>Figures marked as targets, planned or sample data describe ambitions or demonstration content. They are not statements of results.</p>
          <h2 className="mb-3 mt-8 text-2xl font-bold text-forest">Intellectual property</h2>
          <p>The GCL name, shield and materials are the property of the Golf Corporate League. Partner names and logos belong to their owners and appear with permission.</p>
          <h2 className="mb-3 mt-8 text-2xl font-bold text-forest">Competition rules</h2>
          <p>League participation is governed by the conditions of competition in the entry pack, which take precedence over any summary on this website.</p>
          <p className="mt-8 rounded-2xl bg-gold-100 p-4 text-sm">Placeholder terms. They need legal review before launch.</p>
        </div>
      </Section>
    </>
  );
}
