import { Download, FileText, Image as ImageIcon, Images, Newspaper } from "lucide-react";
import { img } from "@/lib/content/images";
import type { Metadata } from "next";
import Link from "next/link";
import { Photo } from "@/components/brand/Photo";
import { coverFor } from "@/lib/content/images";
import { EmptyState, PageHero, Section } from "@/components/ui";
import { getPublishedGalleries, getPublishedPosts } from "@/lib/services";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Media Centre",
  description: "GCL news, press releases, photo galleries and the downloadable media kit.",
};
export const revalidate = 300;

const mediaKit = [
  { label: "GCL logo with wordmark", href: "/downloads/gcl_logo.jpg", icon: ImageIcon, meta: "JPG" },
  { label: "GCL crest", href: "/downloads/gcl_logo_crest.jpg", icon: ImageIcon, meta: "JPG" },
  { label: "GCL crest (transparent background)", href: "/downloads/gcl-crest-transparent.png", icon: ImageIcon, meta: "PNG" },
  { label: "League fact sheet", href: "/downloads/gcl-fact-sheet.txt", icon: FileText, meta: "TXT" },
  { label: "Brand colours & usage", href: "/downloads/gcl-brand-colours.txt", icon: FileText, meta: "TXT" },
];

export default async function MediaPage() {
  const [news, press, galleries] = await Promise.all([
    getPublishedPosts("news"),
    getPublishedPosts("press_release"),
    getPublishedGalleries(),
  ]);

  return (
    <>
      <PageHero
        image={img("mediaHero")} eyebrow="Media Centre"
        title="News, press & galleries"
        intro="The latest from the league, official announcements and resources for media partners."
      >
        <nav aria-label="Media sections" className="flex flex-wrap gap-2">
          {[["#news", "News"], ["#press", "Press releases"], ["#galleries", "Galleries"], ["#media-kit", "Media kit"]].map(([h, l]) => (
            <a key={h} href={h} className="btn-ghost-light !py-2">{l}</a>
          ))}
        </nav>
      </PageHero>

      <Section id="news" eyebrow="News" title="Latest news">
        {news.length ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {news.map((p) => (
              <Link key={p.id} href={`/media/${p.slug}`} className="card group overflow-hidden">
                <Photo photo={coverFor(p.id)} fallbackTone={p.coverTone} label="News" sizes="(min-width:1024px) 400px, 100vw" className="h-44" />
                <div className="p-5">
                  <p className="text-xs text-stone">{formatDate(p.publishedAt)}</p>
                  <h3 className="mt-1 font-display text-lg font-bold text-forest group-hover:text-fairway">{p.title}</h3>
                  <p className="mt-2 line-clamp-3 text-sm text-stone">{p.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <EmptyState title="No news yet" />
        )}
      </Section>

      <Section id="press" eyebrow="Press" title="Press releases" className="!pt-0">
        {press.length ? (
          <ul className="card divide-y divide-line/70">
            {press.map((p) => (
              <li key={p.id}>
                <Link href={`/media/${p.slug}`} className="group flex items-center gap-4 p-5">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gold-100 text-forest"><Newspaper size={18} /></span>
                  <span className="flex-1">
                    <span className="block font-display font-bold text-forest group-hover:text-fairway">{p.title}</span>
                    <span className="text-sm text-stone">{formatDate(p.publishedAt)} · {p.excerpt}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState title="No press releases yet" />
        )}
      </Section>

      <Section id="galleries" eyebrow="Galleries" title="Photo galleries" className="!pt-0">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {galleries.map((g) => (
            <article key={g.id} className="card overflow-hidden">
              <div className="grid h-52 grid-cols-3 grid-rows-2 gap-1 p-1">
                <Photo photo={coverFor(g.id)} fallbackTone={g.coverTone} sizes="300px" className="col-span-2 row-span-2 rounded-2xl" />
                <Photo photo={coverFor(g.id + "a")} fallbackTone="fairway" sizes="150px" className="rounded-xl" />
                <Photo photo={coverFor(g.id + "b")} fallbackTone="forest" sizes="150px" className="rounded-xl" />
              </div>
              <div className="flex items-center justify-between p-5">
                <div>
                  <h3 className="font-display font-bold text-forest">{g.title}</h3>
                  <p className="text-xs text-stone">{formatDate(g.date)}</p>
                </div>
                <span className="flex items-center gap-1 text-xs text-stone"><Images size={14} />{g.photoCount}</span>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-4 text-xs text-stone">Gallery photos will be stored in Neon Object Storage once uploads are enabled.</p>
      </Section>

      <Section id="media-kit" eyebrow="Media kit" title="Downloadable media kit" className="!pt-0">
        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <ul className="grid gap-3">
            {mediaKit.map((m) => (
              <li key={m.href}>
                <a href={m.href} download className="card group flex items-center gap-4 p-5 hover:border-fairway/40">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-fairway-100 text-fairway"><m.icon size={18} /></span>
                  <span className="flex-1 font-semibold text-forest">{m.label}</span>
                  <span className="text-xs text-stone">{m.meta}</span>
                  <Download size={18} className="text-stone group-hover:text-fairway" />
                </a>
              </li>
            ))}
          </ul>
          <div className="card bg-forest p-7 text-white">
            <h3 className="font-display text-xl font-bold">Media enquiries</h3>
            <p className="mt-2 text-sm text-white/70">For interviews, accreditation or high-resolution images, contact the communications team.</p>
            <Link href="/contact?form=general" className="btn-gold mt-5">Contact media team</Link>
          </div>
        </div>
      </Section>
    </>
  );
}
