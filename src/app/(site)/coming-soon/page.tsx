import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Countdown } from "@/components/launch/Countdown";
import { GolfAnimation } from "@/components/launch/GolfAnimation";
import { launch, registerCta } from "@/lib/config/site";

/**
 * Shown for every unpublished pre-launch page (rewritten by src/proxy.ts),
 * so hidden content can't be reached by direct URL. Never indexed.
 */
export const metadata: Metadata = {
  title: "Coming soon",
  robots: { index: false, follow: false },
};

export default function ComingSoonPage() {
  return (
    <section className="relative isolate overflow-hidden bg-forest-950 pb-16 pt-32 text-white sm:pb-24 sm:pt-40">
      <div className="bg-grain absolute inset-0 -z-10 opacity-60" aria-hidden="true" />
      <div className="container-x grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
            Coming soon
          </p>
          <h1 className="mt-5 max-w-xl text-balance text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            We&apos;re lining up this shot.
          </h1>
          <p className="mt-5 max-w-lg text-base text-white/80 sm:text-lg">
            This page will be available after the official launch of Golf Corporate League Uganda on {launch.dateLabel}.
          </p>
          <Countdown className="mt-8 max-w-md" size="sm" />
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href={registerCta.href} className="btn-gold !px-6 !py-3">
              {registerCta.label} <ArrowRight size={17} />
            </Link>
            <Link href="/" className="group inline-flex items-center gap-1.5 text-sm font-semibold text-white/90 hover:text-gold-300">
              Back to home <ArrowRight size={16} className="transition group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
        <div className="rounded-[2rem] p-2 ring-1 ring-white/10">
          <GolfAnimation />
        </div>
      </div>
    </section>
  );
}
