"use client";

import { Archive, CheckCircle2, Eye, Send, Undo2 } from "lucide-react";
import Link from "next/link";
import { useMemo, useState, useTransition } from "react";
import { updatePostStatusAction } from "@/app/admin/actions";
import { Badge } from "@/components/ui";
import type { ContentStatus, Post } from "@/lib/types";
import { cn, formatDateTime } from "@/lib/utils";

const columns: { key: ContentStatus; label: string; hint: string }[] = [
  { key: "draft", label: "Draft", hint: "Being written" },
  { key: "review", label: "In review", hint: "Awaiting approval" },
  { key: "published", label: "Published", hint: "Live on site" },
  { key: "archived", label: "Archived", hint: "Hidden from site" },
];

/** Allowed transitions in the editorial workflow */
const transitions: Record<ContentStatus, { to: ContentStatus; label: string; icon: typeof Send }[]> = {
  draft: [{ to: "review", label: "Submit for review", icon: Send }],
  review: [
    { to: "published", label: "Approve & publish", icon: CheckCircle2 },
    { to: "draft", label: "Return to draft", icon: Undo2 },
  ],
  published: [{ to: "archived", label: "Archive", icon: Archive }],
  archived: [{ to: "draft", label: "Restore to draft", icon: Undo2 }],
};

export function ContentBoard({ initial }: { initial: Post[] }) {
  const [posts, setPosts] = useState(initial);
  const [type, setType] = useState<"all" | Post["type"]>("all");
  const [pending, startTransition] = useTransition();
  const [toast, setToast] = useState<{ ok: boolean; message: string } | null>(null);

  const filtered = useMemo(() => posts.filter((p) => type === "all" || p.type === type), [posts, type]);

  function move(post: Post, to: ContentStatus) {
    const prev = posts;
    setPosts((ps) => ps.map((p) => (p.id === post.id ? { ...p, status: to, updatedAt: new Date().toISOString() } : p)));
    startTransition(async () => {
      const res = await updatePostStatusAction(post.id, to);
      setToast(res);
      if (!res.ok) setPosts(prev);
      setTimeout(() => setToast(null), 3000);
    });
  }

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        {(["all", "news", "press_release"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setType(t)}
            aria-pressed={type === t}
            className={cn("rounded-full px-4 py-1.5 text-sm font-medium", type === t ? "bg-forest text-white" : "bg-white text-stone hover:text-forest")}
          >
            {t === "all" ? "All content" : t === "news" ? "News" : "Press releases"}
          </button>
        ))}
        {pending && <span className="text-xs text-stone">Saving…</span>}
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {columns.map((col) => {
          const items = filtered.filter((p) => p.status === col.key);
          return (
            <section key={col.key} className={cn("rounded-[1.5rem] p-4", col.key === "review" ? "bg-gold-100/70" : "bg-white/70")} aria-label={col.label}>
              <header className="mb-3 flex items-center justify-between">
                <div>
                  <h2 className="font-display font-bold text-forest">{col.label}</h2>
                  <p className="text-xs text-stone">{col.hint}</p>
                </div>
                <span className="grid h-7 min-w-7 place-items-center rounded-full bg-white px-2 text-xs font-bold text-forest">{items.length}</span>
              </header>
              <ul className="space-y-3">
                {items.map((p) => (
                  <li key={p.id} className="rounded-2xl border border-line/60 bg-white p-4 shadow-card">
                    <div className="flex items-center justify-between gap-2">
                      <Badge tone={p.type === "news" ? "green" : "gold"}>{p.type === "news" ? "News" : "Press"}</Badge>
                      {p.status === "published" && (
                        <Link href={`/media/${p.slug}`} target="_blank" className="text-stone hover:text-forest" aria-label={`View ${p.title}`}>
                          <Eye size={15} />
                        </Link>
                      )}
                    </div>
                    <p className="mt-2 font-semibold leading-snug text-charcoal">{p.title}</p>
                    <p className="mt-1 text-xs text-stone">{p.author} · {formatDateTime(p.updatedAt)}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {transitions[p.status].map((tr) => (
                        <button
                          key={tr.to}
                          onClick={() => move(p, tr.to)}
                          disabled={pending}
                          className={cn(
                            "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold transition disabled:opacity-50",
                            tr.to === "published" ? "bg-forest text-white hover:bg-forest-800" : "bg-ivory text-forest hover:bg-ivory-200"
                          )}
                        >
                          <tr.icon size={12} /> {tr.label}
                        </button>
                      ))}
                    </div>
                  </li>
                ))}
                {items.length === 0 && <li className="rounded-2xl border border-dashed border-line p-4 text-center text-xs text-stone">Nothing here</li>}
              </ul>
            </section>
          );
        })}
      </div>

      {toast && (
        <div role="status" className={cn("fixed bottom-6 right-6 z-50 rounded-2xl px-4 py-3 text-sm font-medium shadow-float", toast.ok ? "bg-forest text-white" : "bg-red-700 text-white")}>
          {toast.message}
        </div>
      )}
    </div>
  );
}
