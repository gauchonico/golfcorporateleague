import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero, Section } from "@/components/ui";
import { getPublishedPost, getPublishedPosts } from "@/lib/services";
import { formatDate } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getPublishedPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getPublishedPost((await params).slug);
  return p ? { title: p.title, description: p.excerpt } : { title: "Article not found" };
}

export default async function ArticlePage({ params }: Props) {
  const post = await getPublishedPost((await params).slug);
  if (!post) notFound();

  return (
    <>
      <PageHero
        eyebrow={post.type === "press_release" ? "Press release" : "News"}
        title={post.title}
        intro={`${formatDate(post.publishedAt)} · ${post.author}`}
      />
      <Section>
        <article className="prose-gcl mx-auto max-w-3xl text-lg">
          <p className="!text-xl !text-charcoal">{post.excerpt}</p>
          {post.body.split(/\n{2,}/).map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </article>
        <div className="mx-auto mt-10 max-w-3xl">
          <Link href="/media" className="btn-ghost">← Back to Media Centre</Link>
        </div>
      </Section>
    </>
  );
}
