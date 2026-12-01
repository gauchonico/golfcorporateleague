import { ArrowUpRight, Flag, type LucideIcon } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { FairwayArt } from "@/components/brand/FairwayArt";
import type { Photo } from "@/lib/content/images";
import { cn } from "@/lib/utils";

export type HeroFeature = {
  icon: LucideIcon;
  title: ReactNode;
  body?: ReactNode;
  /** Small qualifier shown beside the title, e.g. "Target" or "Planned" */
  tag?: string;
};

/** Small badge-style eyebrow: gold icon dot + sentence-case label. */
export function HeroEyebrow({ children, icon: Icon = Flag }: { children: ReactNode; icon?: LucideIcon }) {
  return (
    <p className="inline-flex items-center gap-2.5 text-sm font-medium text-white/85">
      <span className="grid h-6 w-6 place-items-center rounded-full bg-gold text-forest-950" aria-hidden="true">
        <Icon size={13} strokeWidth={2.5} />
      </span>
      {children}
    </p>
  );
}

/** Bottom row of a hero: thin rule with a gold accent, then plain-text columns (no boxes). */
const featureCols = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
} as const;

export function HeroFeatures({ items, columns = 4 }: { items: HeroFeature[]; columns?: 2 | 3 | 4 }) {
  return (
    <div className="relative mt-14 border-t border-white/15 sm:mt-20">
      <span
        className={cn("absolute -top-px left-0 h-0.5 w-1/2 bg-gold", columns === 2 ? "sm:w-1/2" : columns === 3 ? "sm:w-1/3" : "sm:w-1/4")}
        aria-hidden="true"
      />
      <ul className={cn("grid gap-x-10 gap-y-8 pt-8", featureCols[columns])}>
        {items.map((f, i) => (
          <li key={i}>
            <p className="flex items-center gap-2.5 font-display text-base font-semibold text-white">
              <f.icon size={20} className="shrink-0 text-gold" aria-hidden="true" />
              {f.title}
              {f.tag && (
                <span className="rounded-full border border-gold/50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-gold-300">
                  {f.tag}
                </span>
              )}
            </p>
            {f.body && <p className="mt-3 text-sm leading-relaxed text-white/70">{f.body}</p>}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Dark page hero: badge eyebrow, light-weight headline, intro, actions, optional feature row. */
export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  features,
  featureColumns,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  /** Optional background photo (see lib/content/images.ts) */
  image?: Photo | null;
  /** Optional plain-text columns along the bottom of the hero */
  features?: HeroFeature[];
  featureColumns?: 2 | 3 | 4;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-forest-950 pb-14 pt-36 text-white sm:pb-16 sm:pt-44">
      <FairwayArt className="-z-10" photo={image} priority />
      <div className="container-x">
        <HeroEyebrow>{eyebrow}</HeroEyebrow>
        <h1 className="mt-5 max-w-3xl text-balance text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.6rem]">
          {title}
        </h1>
        {intro && <p className="mt-5 max-w-2xl text-base text-white/80 sm:text-lg">{intro}</p>}
        {children && <div className="mt-8">{children}</div>}
        {features && <HeroFeatures items={features} columns={featureColumns} />}
      </div>
    </section>
  );
}

export function Section({
  id,
  eyebrow,
  title,
  intro,
  action,
  children,
  className,
}: {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  intro?: ReactNode;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("container-x scroll-mt-28 py-16 sm:py-20", className)}>
      {(eyebrow || title) && (
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            {eyebrow && (
              <p className="eyebrow">
                <span className="h-px w-8 bg-fairway" aria-hidden="true" />
                {eyebrow}
              </p>
            )}
            {title && <h2 className="mt-3 text-balance text-3xl font-extrabold text-forest sm:text-4xl">{title}</h2>}
            {intro && <p className="mt-3 text-stone">{intro}</p>}
          </div>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

export function MoreLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:text-fairway">
      {children}
      <ArrowUpRight size={16} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </Link>
  );
}

/** Marks figures that are targets, plans or demo data so nothing reads as a claim. */
export function Badge({
  children,
  tone = "neutral",
  className,
}: {
  children: ReactNode;
  tone?: "neutral" | "gold" | "green" | "sample" | "dark" | "red";
  className?: string;
}) {
  const tones = {
    neutral: "bg-ivory-200 text-stone",
    gold: "bg-gold-100 text-gold-700",
    green: "bg-fairway-100 text-forest",
    sample: "bg-ivory-200 text-charcoal ring-1 ring-stone/30",
    dark: "bg-forest text-ivory",
    red: "bg-red-50 text-red-700",
  };
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide", tones[tone], className)}>
      {children}
    </span>
  );
}

export const SampleBadge = () => <Badge tone="sample">Sample data</Badge>;
export const TargetBadge = () => <Badge tone="gold">Target</Badge>;
export const PlannedBadge = () => <Badge tone="gold">Planned</Badge>;

export function EmptyState({ title, body, action }: { title: string; body?: ReactNode; action?: ReactNode }) {
  return (
    <div className="rounded-3xl border border-dashed border-forest/20 bg-white/60 px-6 py-12 text-center">
      <p className="font-display text-lg font-bold text-forest">{title}</p>
      {body && <p className="mx-auto mt-2 max-w-md text-sm text-stone">{body}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function CtaBand({
  title,
  body,
  primary,
  secondary,
  image,
}: {
  image?: Photo | null;
  title: ReactNode;
  body?: ReactNode;
  primary: { href: string; label: string };
  secondary?: { href: string; label: string };
}) {
  return (
    <section className="container-x">
      <div className="relative isolate overflow-hidden rounded-[2.5rem] bg-forest px-6 py-14 text-white sm:px-14">
        <FairwayArt className="-z-10" photo={image} />
        <div className="max-w-2xl">
          <h2 className="text-balance text-3xl font-extrabold sm:text-4xl">{title}</h2>
          {body && <p className="mt-3 text-white/75">{body}</p>}
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={primary.href} className="btn-gold">{primary.label}</Link>
            {secondary && <Link href={secondary.href} className="btn-ghost-light">{secondary.label}</Link>}
          </div>
        </div>
      </div>
    </section>
  );
}
