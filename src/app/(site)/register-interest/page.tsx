import { Building2, Handshake, MessageCircle, Trophy } from "lucide-react";
import type { Metadata } from "next";
import { InterestForm } from "@/components/forms/InterestForm";
import { PageHero, Section } from "@/components/ui";
import { img } from "@/lib/content/images";

export const metadata: Metadata = {
  title: "Register Your Interest",
  description: "Express your interest in participating, sponsoring or partnering with Golf Corporate League Uganda.",
};

export default function RegisterInterestPage() {
  return (
    <>
      <PageHero
        image={img("leagueHero")}
        eyebrow="Register Your Interest"
        title="Be among the first to get involved."
        intro="Share your details and the nature of your interest. This is an expression of interest, not a tournament or team registration."
        features={[
          { icon: Trophy, title: "Participation", body: "Your organisation would like to take part in the League." },
          { icon: Building2, title: "Sponsorship", body: "Support the League and its impact commitments." },
          { icon: Handshake, title: "Partnership", body: "Collaborate with us on golf, networking or impact." },
          { icon: MessageCircle, title: "General enquiry", body: "Anything else you'd like to ask us." },
        ]}
      />
      <Section>
        <div className="mx-auto max-w-3xl">
          <InterestForm />
        </div>
      </Section>
    </>
  );
}
