import type { Metadata } from "next";
import { PageHero, Section } from "@/components/ui";

export const metadata: Metadata = { title: "Privacy Policy" };

/** Template only. Have it reviewed against Uganda's Data Protection and Privacy Act, 2019 before launch. */
export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" intro="Draft for review. Last updated: to be confirmed." />
      <Section>
        <div className="prose-gcl mx-auto max-w-3xl">
          <h2 className="mb-3 mt-2 text-2xl font-bold text-forest">What we collect</h2>
          <p>When you submit a form we collect your name, email, optional phone number, organisation and the details you provide. We also record the date of submission and basic technical information (such as browser type) to help prevent spam.</p>
          <h2 className="mb-3 mt-8 text-2xl font-bold text-forest">How we use it</h2>
          <p>We use your details only to respond to your enquiry: team entry, partnership or general contact. We do not sell or share your data with third parties for marketing.</p>
          <h2 className="mb-3 mt-8 text-2xl font-bold text-forest">Storage &amp; access</h2>
          <p>Submissions are stored in a private database with access limited to authorised GCL staff. Data is kept only as long as needed for the purpose it was collected.</p>
          <h2 className="mb-3 mt-8 text-2xl font-bold text-forest">Your rights</h2>
          <p>You may ask to access, correct or delete your personal data at any time through the general contact form.</p>
          <p className="mt-8 rounded-2xl bg-gold-100 p-4 text-sm">This is a placeholder policy. It must be reviewed by GCL&apos;s legal advisers, including for compliance with Uganda&apos;s Data Protection and Privacy Act, 2019, before the site goes live.</p>
        </div>
      </Section>
    </>
  );
}
