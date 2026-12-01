import Image from "next/image";
import Link from "next/link";
import { FairwayArt } from "@/components/brand/FairwayArt";
import { Logo } from "@/components/brand/Logo";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { img } from "@/lib/content/images";
import { contactRouting, mainNav, site } from "@/lib/config/site";

/**
 * Full-bleed photographic footer: newsletter on a light fade at the top, the
 * course image in the middle, and a slim info + legal bar at the bottom.
 */
export function SiteFooter() {
  const year = new Date().getFullYear();
  const photo = img("footer");
  const socials = Object.entries(site.social).filter(([, url]) => url);
  const explore = mainNav.filter((n) => n.href !== "/" && n.href !== "/contact");

  return (
    <footer className="relative isolate mt-24 overflow-hidden text-white">
      {/* Background: photo (or brand illustration) with ivory fade on top, forest at the bottom */}
      {photo ? (
        <Image src={photo.src} alt="" fill sizes="100vw" className="-z-20 object-cover object-[center_72%]" />
      ) : (
        <FairwayArt className="-z-20" />
      )}
      <div
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,var(--color-ivory)_0%,color-mix(in_srgb,var(--color-ivory)_85%,transparent)_22%,color-mix(in_srgb,var(--color-ivory)_10%,transparent)_45%,color-mix(in_srgb,var(--color-forest-950)_35%,transparent)_70%,color-mix(in_srgb,var(--color-forest-950)_92%,transparent)_100%)]"
        aria-hidden="true"
      />

      {/* Newsletter */}
      <div className="container-x pb-28 pt-16 text-center sm:pb-56 sm:pt-20">
        <h2 className="mx-auto max-w-2xl text-balance font-display text-3xl font-extrabold leading-tight text-forest sm:text-4xl">
          Stay close to the fairway
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-sm text-forest/75 sm:text-base">
          League news, fixtures, results and impact updates, straight to your inbox.
        </p>
        <div className="mt-7">
          <NewsletterForm />
        </div>
      </div>

      {/* Info row */}
      <div className="container-x grid gap-8 pb-10 text-sm sm:grid-cols-2 lg:grid-cols-[1.3fr_1.6fr_1fr_1fr]">
        <div>
          <Logo className="[&_svg]:h-8 [&_svg]:w-7" />
          <p className="mt-3 max-w-xs text-xs text-white/70">{site.tagline}</p>
        </div>
        <nav aria-label="Footer">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-white">Explore</p>
          <ul className="grid grid-cols-2 gap-x-6 text-sm text-white/75 sm:gap-y-1.5 sm:text-xs">
            {explore.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="inline-block py-1.5 transition hover:text-gold-300 sm:py-0">{n.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-white">Address</p>
          <address className="text-sm not-italic leading-relaxed text-white/75 sm:text-xs">
            {site.address.map((line) => (
              <span key={line} className="block">{line}</span>
            ))}
          </address>
        </div>
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-white">Contact</p>
          <ul className="text-sm text-white/75 sm:space-y-1.5 sm:text-xs [&_a]:inline-block [&_a]:py-1.5 sm:[&_a]:py-0">
            <li><a href={`mailto:${contactRouting.general}`} className="hover:text-gold-300">{contactRouting.general}</a></li>
            <li><Link href="/contact?form=team" className="hover:text-gold-300">Enter a team</Link></li>
            <li><Link href="/sponsors#enquire" className="hover:text-gold-300">Partnerships</Link></li>
            {socials.map(([name, url]) => (
              <li key={name}>
                <a href={url} target="_blank" rel="noopener noreferrer" className="capitalize hover:text-gold-300">{name}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Legal bar */}
      <div className="border-t border-white/15">
        <div className="container-x pb-safe flex flex-col gap-3 pt-5 text-xs text-white/65 md:flex-row md:items-center md:justify-between [&_li_a]:inline-block [&_li_a]:py-1 md:[&_li_a]:py-0">
          <p className="flex flex-wrap gap-x-5 gap-y-1">
            <span>© {year} GCL {site.country}</span>
            {process.env.NEXT_PUBLIC_DEMO_CONTENT !== "false" && (
              <span className="rounded-full border border-white/25 px-2 text-[10px] uppercase tracking-wider text-white/70">
                Preview · sample content
              </span>
            )}
            {site.strapline.split(" ").map((w) => (
              <span key={w}>{w}</span>
            ))}
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            <li><Link href="/privacy" className="hover:text-white">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-white">Terms</Link></li>
            <li><Link href="/media#media-kit" className="hover:text-white">Media kit</Link></li>
          </ul>
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            <li><Link href="/about" className="hover:text-white">About</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
            <li><Link href="/admin" className="hover:text-white">Admin</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
