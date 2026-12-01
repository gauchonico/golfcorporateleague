import { ChevronRight, Clock, Edit3, FileText, Flag, Inbox, MapPin, Maximize2, Plus, Ruler, Search, Trophy, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { brand } from "@/components/brand/palette";
import { eventPhoto, img } from "@/lib/content/images";
import { Photo } from "@/components/brand/Photo";
import { CourseMap } from "@/components/brand/CourseMap";
import { Badge } from "@/components/ui";
import { formLabels } from "@/lib/forms/schemas";
import { getRepository, getTournamentsWithVenues } from "@/lib/services";
import type { ContentStatus } from "@/lib/types";
import { cn, dateParts, formatDateTime, initials } from "@/lib/utils";

export default async function AdminOverview() {
  const repo = getRepository();
  const [tournaments, venues, seasons, posts, subs] = await Promise.all([
    getTournamentsWithVenues(),
    repo.getVenues(),
    repo.getSeasons(),
    repo.getPosts(),
    repo.listSubmissions(),
  ]);
  const latestSeason = seasons[0] ?? String(new Date().getFullYear());
  // Most recent season that actually has standings
  const bySeason = await Promise.all(seasons.map(async (s) => ({ s, rows: await repo.getTeamStandings(s) })));
  const withRows = bySeason.find((x) => x.rows.length > 0);
  const standingsSeason = withRows?.s ?? latestSeason;
  const standings = withRows?.rows ?? [];
  const meta = await repo.getStandingsMeta(standingsSeason);

  const upcoming = tournaments.filter((t) => t.status !== "completed");
  const course = venues[0];
  const leader = standings[0];

  // Submissions per weekday over the last 7 days (the "Practice time" bars in the reference)
  const days = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const key = d.toISOString().slice(0, 10);
    return { key, label: d.toLocaleDateString("en-GB", { weekday: "short" }), count: subs.filter((s) => s.createdAt.slice(0, 10) === key).length };
  });
  const maxDay = Math.max(1, ...days.map((d) => d.count));
  const peak = days.reduce((a, b) => (b.count > a.count ? b : a), days[0]);

  const pipeline: Record<ContentStatus, number> = { draft: 0, review: 0, published: 0, archived: 0 };
  posts.forEach((p) => pipeline[p.status]++);

  // Group upcoming fixtures by month heading, like the bookings list in the reference
  const groups = new Map<string, typeof upcoming>();
  upcoming.forEach((t) => {
    const key = t.date ? new Date(t.date).toLocaleDateString("en-GB", { month: "long", year: "numeric" }) : `Season ${t.season} · date TBA`;
    groups.set(key, [...(groups.get(key) ?? []), t]);
  });

  const heroPhoto = img("adminHero");

  return (
    <div className="space-y-5">
      {/* ── Hero banner ─────────────────────────────────── */}
      <section className="relative isolate overflow-hidden rounded-[1.75rem] bg-[linear-gradient(180deg,var(--color-ivory)_0%,var(--color-fairway-100)_38%,var(--color-fairway-300)_70%,var(--color-fairway)_100%)] p-6 sm:p-9">
        {heroPhoto ? (
          <>
            <Image src={heroPhoto.src} alt="" fill priority sizes="1400px" className="-z-20 object-cover object-[center_40%]" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-950/70 via-forest/30 to-transparent" aria-hidden="true" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-950/60 via-transparent to-transparent" aria-hidden="true" />
          </>
        ) : (
          <svg viewBox="0 0 1200 300" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 -z-10 h-2/3 w-full" aria-hidden="true">
            <path d="M0 160 C 200 110, 380 150, 600 120 S 1000 90, 1200 130 V300 H0Z" fill={brand.fairway300} opacity="0.7" />
            <path d="M0 210 C 260 170, 520 220, 760 185 S 1100 170, 1200 200 V300 H0Z" fill={brand.fairway} />
            <ellipse cx="300" cy="235" rx="90" ry="14" fill={brand.gold100} opacity="0.8" />
            <path d="M0 260 C 300 240, 700 270, 1200 245 V300 H0Z" fill={brand.forest} opacity="0.6" />
          </svg>
        )}
        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr_1.1fr] lg:items-end">
          <div className="self-center">
            <p className={cn("text-sm font-semibold", heroPhoto ? "text-gold-300" : "text-forest/70")}>Season {latestSeason}</p>
            <h1 className="mt-1 font-display text-5xl font-extrabold leading-[0.95] text-white drop-shadow-[0_2px_12px_rgba(18,61,43,0.35)] sm:text-7xl">
              League<br />Overview
            </h1>
            <dl className="mt-5 flex flex-wrap gap-5 text-sm text-white">
              <div className="flex items-center gap-1.5"><Users size={15} /><dt className="sr-only">Teams</dt><dd>{standings.length || 16} teams</dd></div>
              <div className="flex items-center gap-1.5"><Flag size={15} /><dt className="sr-only">Fixtures</dt><dd>{upcoming.length} fixtures</dd></div>
              <div className="flex items-center gap-1.5"><Inbox size={15} /><dt className="sr-only">Submissions</dt><dd>{subs.length} submissions</dd></div>
            </dl>
          </div>

          <div className="glass-light flex min-h-52 flex-col justify-between p-5">
            <div className="flex items-center justify-between">
              <p className="font-display text-lg font-bold text-forest">Next round</p>
              <Badge tone="dark">R{upcoming[0]?.round ?? "-"}</Badge>
            </div>
            {upcoming[0] ? (
              <div>
                <p className="font-display text-2xl font-extrabold leading-tight text-forest">{upcoming[0].name}</p>
                <p className="mt-2 flex items-center gap-1.5 text-sm text-forest/80"><MapPin size={14} />{upcoming[0].venue?.name ?? "Venue TBA"}</p>
                <p className="flex items-center gap-1.5 text-sm text-forest/80"><Clock size={14} />{upcoming[0].date ?? "Date to be announced"}</p>
              </div>
            ) : (
              <p className="text-forest/80">To be announced</p>
            )}
          </div>

          <div className="glass-light p-5">
            <div className="flex items-center justify-between">
              <p className="font-display text-lg font-bold text-forest">Form submissions</p>
              <span className="text-xs text-forest/70">Last 7 days</span>
            </div>
            <div className="mt-4 flex h-36 items-end justify-between gap-2" role="img" aria-label={`Submissions per day over the last 7 days: ${days.map((d) => `${d.label} ${d.count}`).join(", ")}`}>
              {days.map((d) => {
                const isPeak = d.key === peak.key && d.count > 0;
                return (
                  <div key={d.key} className="flex flex-1 flex-col items-center gap-1.5">
                    <div
                      className={cn("w-full max-w-11 rounded-full transition-all", isPeak ? "bg-gold shadow-[0_8px_18px_-6px_rgb(199_164_93/0.9)]" : "bg-white/80")}
                      style={{ height: `${Math.max(14, (d.count / maxDay) * 96)}px` }}
                    />
                    <span className={cn("rounded-full px-1.5 text-[10px] font-semibold", isPeak ? "bg-gold text-forest-950" : "bg-white/70 text-forest")}>{d.count}</span>
                    <span className={cn("text-[10px]", isPeak ? "font-bold text-forest" : "text-forest/70")}>{d.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── Fixtures + Course ──────────────────────────── */}
      <div className="grid gap-5 xl:grid-cols-[1.75fr_1fr]">
        <section className="rounded-[1.75rem] bg-white/70 p-5 shadow-card sm:p-6">
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/admin/tournaments" className="grid h-10 w-10 place-items-center rounded-full border border-line bg-white" aria-label="Manage fixtures">
              <Plus size={18} />
            </Link>
            <h2 className="font-display text-xl font-bold text-forest">League fixtures</h2>
            <div className="ml-auto hidden items-center gap-2 rounded-full bg-ivory px-3 py-2 text-sm text-stone md:flex">
              <Search size={14} /> <span>Fixtures, venues, formats…</span>
            </div>
            <Link href="/admin/tournaments" className="flex items-center gap-1 text-sm font-medium text-forest">See all <ChevronRight size={15} /></Link>
          </div>

          <div className="mt-5 space-y-5">
            {[...groups.entries()].map(([heading, list]) => (
              <div key={heading}>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-stone">{heading}</p>
                <ul className="space-y-2.5">
                  {list.map((t) => {
                    const d = dateParts(t.date);
                    return (
                      <li key={t.id} className="grid grid-cols-[64px_1fr] items-center gap-4 rounded-2xl border border-line/60 bg-white p-3 sm:grid-cols-[64px_1fr_1.3fr_auto]">
                        <div className="text-center">
                          <p className="text-xs text-gold-700">{d.weekday || "Date"}</p>
                          <p className="font-display text-xl font-bold text-forest">{d.day}</p>
                        </div>
                        <div className="space-y-1 border-l border-line/60 pl-4 text-sm text-stone">
                          <p className="flex items-center gap-1.5"><Clock size={13} />{t.teeTime ?? "Tee time TBA"}</p>
                          <p className="flex items-center gap-1.5"><MapPin size={13} />{t.venue?.name ?? "Venue TBA"}</p>
                        </div>
                        <div className="col-span-2 flex items-center gap-3 sm:col-span-1">
                          <span className="relative h-11 w-11 shrink-0">
                            <Photo photo={eventPhoto(t)} fallbackTone="fairway" sizes="44px" className="h-11 w-11 rounded-full" />
                            <span className="absolute -bottom-1 -right-1 grid h-5 min-w-5 place-items-center rounded-full bg-forest px-1 text-[9px] font-bold text-gold-300 ring-2 ring-white">R{t.round}</span>
                          </span>
                          <div className="min-w-0">
                            <p className="flex items-center gap-2 truncate font-semibold text-charcoal">
                              {t.name}
                            </p>
                            <p className="text-xs text-stone">{t.format}</p>
                          </div>
                        </div>
                        <div className="col-span-2 flex items-center gap-2 sm:col-span-1">
                          <Badge tone={t.date ? "green" : "gold"}>{t.date ? "Confirmed" : "TBA"}</Badge>
                          <Link href={`/tournaments/${t.slug}`} className="grid h-8 w-8 place-items-center rounded-full hover:bg-ivory" aria-label={`Open ${t.name}`}>
                            <Edit3 size={15} />
                          </Link>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
            {groups.size === 0 && <p className="text-sm text-stone">No upcoming fixtures.</p>}
          </div>
        </section>

        <section className="rounded-[1.75rem] bg-white/70 p-5 shadow-card sm:p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-bold text-forest">{course?.name ?? "Host course"}</h2>
            <Link href="/tournaments#venues" className="grid h-9 w-9 place-items-center rounded-full bg-white shadow-card" aria-label="View venues">
              <Maximize2 size={15} />
            </Link>
          </div>
          <div className="mt-4 grid grid-cols-[1fr_110px] gap-3">
            <CourseMap className="h-64 w-full" />
            <dl className="space-y-4 text-sm">
              <div className="border-b border-line/60 pb-3"><Flag size={14} className="text-stone" /><dt className="mt-1 text-xs text-stone">Holes</dt><dd className="font-display text-2xl font-bold text-forest">{course?.holes ?? "–"}</dd></div>
              <div className="border-b border-line/60 pb-3"><Trophy size={14} className="text-stone" /><dt className="mt-1 text-xs text-stone">Par</dt><dd className="font-display text-2xl font-bold text-forest">{course?.par ?? "TBC"}</dd></div>
              <div><Ruler size={14} className="text-stone" /><dt className="mt-1 text-xs text-stone">Length</dt><dd className="font-display text-2xl font-bold text-forest">{course?.lengthYards ?? "TBC"}</dd></div>
            </dl>
          </div>
          {leader && (
            <div className="mt-4 flex items-center gap-3 rounded-2xl border border-line/60 bg-white p-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-gold font-display text-sm font-bold text-forest-950">{initials(leader.teamName)}</span>
              <div className="flex-1">
                <p className="font-semibold text-charcoal">{leader.teamName}</p>
                <p className="text-xs text-stone">Leader · season {standingsSeason}{meta?.source === "sample" ? " (sample)" : ""}</p>
              </div>
              <div className="flex divide-x divide-line text-center">
                <div className="px-3"><p className="font-display font-bold text-forest">{leader.points}</p><p className="text-[10px] text-stone">Pts</p></div>
                <div className="px-3"><p className="font-display font-bold text-forest">{leader.played}</p><p className="text-[10px] text-stone">Played</p></div>
              </div>
            </div>
          )}
        </section>
      </div>

      {/* ── CMS / Standings / Submissions ──────────────── */}
      <div className="grid gap-5 lg:grid-cols-3">
        <section className="rounded-[1.75rem] bg-white/70 p-6 shadow-card">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-forest"><FileText size={18} />Content pipeline</h2>
            <Link href="/admin/content" className="text-sm font-medium text-forest">Manage</Link>
          </div>
          <ol className="mt-5 grid grid-cols-4 gap-2">
            {(Object.keys(pipeline) as ContentStatus[]).map((k) => (
              <li key={k} className={cn("rounded-2xl p-3 text-center", k === "review" ? "bg-gold text-forest-950" : "bg-ivory")}>
                <p className="font-display text-2xl font-extrabold">{pipeline[k]}</p>
                <p className="text-[11px] capitalize">{k}</p>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-xs text-stone">{pipeline.review} item(s) awaiting review.</p>
        </section>

        <section className="rounded-[1.75rem] bg-white/70 p-6 shadow-card">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-forest"><Trophy size={18} />Standings · {standingsSeason}</h2>
            <Link href="/admin/standings" className="text-sm font-medium text-forest">Edit</Link>
          </div>
          <ol className="mt-4 space-y-2">
            {standings.slice(0, 5).map((s) => (
              <li key={s.id} className="flex items-center gap-3 text-sm">
                <span className={cn("grid h-6 w-6 place-items-center rounded-full text-xs font-bold", s.position === 1 ? "bg-gold" : "bg-ivory")}>{s.position}</span>
                <span className="flex-1 font-medium">{s.teamName}</span>
                <span className="font-display font-bold text-forest">{s.points}</span>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-xs text-stone">Last updated {meta ? formatDateTime(meta.lastUpdated) : "–"}</p>
        </section>

        <section className="rounded-[1.75rem] bg-white/70 p-6 shadow-card">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-forest"><Inbox size={18} />Latest submissions</h2>
            <Link href="/admin/submissions" className="text-sm font-medium text-forest">Inbox</Link>
          </div>
          <ul className="mt-4 space-y-3">
            {subs.slice(0, 4).map((s) => (
              <li key={s.id} className="flex items-start gap-3 text-sm">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-fairway-100 text-[11px] font-bold text-forest">{initials(s.name)}</span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{s.name}{s.organisation ? ` · ${s.organisation}` : ""}</p>
                  <p className="text-xs text-stone">{formLabels[s.type]} · {formatDateTime(s.createdAt)}</p>
                </div>
                {s.status === "new" && <Badge tone="gold">New</Badge>}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
