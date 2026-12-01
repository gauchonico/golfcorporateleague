import { ArrowDown, ArrowRight, ArrowUp, CalendarDays, Clock, Flag, MapPin, Minus, Trophy } from "lucide-react";
import Link from "next/link";
import { Photo } from "@/components/brand/Photo";
import { Avatar } from "@/components/ui/Avatar";
import { Badge, SampleBadge } from "@/components/ui";
import { eventPhoto } from "@/lib/content/images";
import type { TournamentWithVenue } from "@/lib/services";
import type { IndividualStanding, RoundSummary, TeamStanding, Tournament, Venue } from "@/lib/types";
import { cn, dateParts, formatDate } from "@/lib/utils";

const statusLabel: Record<Tournament["status"], { label: string; tone: "green" | "gold" | "neutral" | "red" }> = {
  upcoming: { label: "Upcoming", tone: "gold" },
  registration_open: { label: "Registration open", tone: "green" },
  completed: { label: "Completed", tone: "neutral" },
  postponed: { label: "Postponed", tone: "red" },
};

/** Fixture row, styled after the dashboard target's booking rows. */
export function FixtureRow({ t, href }: { t: TournamentWithVenue; href?: string }) {
  const d = dateParts(t.date);
  const st = statusLabel[t.status];
  return (
    <Link
      href={href ?? `/tournaments/${t.slug}`}
      className="group grid grid-cols-[112px_1fr] items-center gap-4 rounded-2xl border border-line/70 bg-white p-2.5 pr-4 shadow-card transition hover:-translate-y-0.5 hover:border-fairway/40 sm:grid-cols-[168px_1.1fr_1fr_auto]"
    >
      <div className="relative h-full min-h-24 overflow-hidden rounded-xl">
        <Photo
          photo={eventPhoto(t)}
          fallbackTone="fairway"
          sizes="(min-width:640px) 168px, 112px"
          className="absolute inset-0 transition duration-500 group-hover:scale-105"
        />
        <div className="absolute bottom-1.5 left-1.5 rounded-lg bg-white/90 px-2 py-1 text-center shadow-card backdrop-blur">
          {t.date ? (
            <>
              <p className="text-[10px] font-semibold uppercase leading-none text-fairway">{d.month}</p>
              <p className="font-display text-lg font-extrabold leading-none text-forest">{d.day}</p>
            </>
          ) : (
            <>
              <p className="text-[9px] font-semibold uppercase leading-none tracking-wider text-stone">Date</p>
              <p className="font-display text-sm font-extrabold leading-tight text-gold-700">TBA</p>
            </>
          )}
        </div>
      </div>
      <div className="min-w-0">
        <p className="text-xs font-medium text-stone">Round {t.round} · {t.season}</p>
        <p className="truncate font-display text-base font-bold text-forest group-hover:text-fairway">{t.name}</p>
        <div className="mt-1 flex flex-wrap gap-1.5">
          <Badge tone="green">{t.format}</Badge>
          {t.isSample && <SampleBadge />}
        </div>
      </div>
      <div className="col-span-2 space-y-1 text-sm text-stone sm:col-span-1">
        <p className="flex items-center gap-2"><Clock size={14} className="text-fairway" />{t.teeTime ? `First tee ${t.teeTime}` : "Tee times TBA"}</p>
        <p className="flex items-center gap-2"><MapPin size={14} className="text-fairway" />{t.venue?.name ?? "Venue TBA"}</p>
      </div>
      <div className="col-span-2 sm:col-span-1 sm:text-right">
        <Badge tone={st.tone}>{st.label}</Badge>
      </div>
    </Link>
  );
}

/**
 * Mobile-first event list: a horizontal swipe row on phones (next card peeks in),
 * a 2-column grid on tablets and 4 columns on desktop.
 * `bleed` = negative margin + padding matching the parent, so the row scrolls edge-to-edge.
 */
export function EventGrid({ events, bleed = "-mx-4 px-4 sm:-mx-6 sm:px-6" }: { events: TournamentWithVenue[]; bleed?: string }) {
  return (
    <ul
      className={cn(
        "no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2",
        bleed,
        "sm:mx-0 sm:grid sm:snap-none sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 xl:grid-cols-4"
      )}
      aria-label="Events"
    >
      {events.map((t) => (
        <li key={t.id} className="flex w-[82%] max-w-[320px] shrink-0 snap-center sm:w-auto sm:max-w-none">
          <EventCard t={t} />
        </li>
      ))}
    </ul>
  );
}

/** Vertical event card with photo, used in the 4-up fixtures grid. */
export function EventCard({ t }: { t: TournamentWithVenue }) {
  const d = dateParts(t.date);
  const st = statusLabel[t.status];
  return (
    <Link
      href={`/tournaments/${t.slug}`}
      className="card group flex w-full flex-col overflow-hidden transition hover:-translate-y-1 hover:shadow-float"
    >
      <div className="relative h-48">
        <Photo
          photo={eventPhoto(t)}
          fallbackTone="fairway"
          sizes="(min-width:1280px) 300px, (min-width:640px) 50vw, 100vw"
          className="!absolute inset-0 transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950/50 via-transparent to-transparent" aria-hidden="true" />
        <div className="absolute left-3 top-3 rounded-xl bg-white/95 px-2.5 py-1.5 text-center shadow-card">
          {t.date ? (
            <>
              <p className="text-[10px] font-semibold uppercase leading-none text-fairway">{d.month}</p>
              <p className="font-display text-xl font-extrabold leading-none text-forest">{d.day}</p>
            </>
          ) : (
            <>
              <p className="text-[9px] font-semibold uppercase leading-none tracking-wider text-stone">Date</p>
              <p className="font-display text-base font-extrabold leading-tight text-gold-700">TBA</p>
            </>
          )}
        </div>
        <span className="absolute bottom-3 left-3 rounded-full bg-forest-950/70 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">
          Round {t.round} · {t.season}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-1.5">
          <Badge tone={st.tone}>{st.label}</Badge>
          {t.isSample && <SampleBadge />}
        </div>
        <h3 className="mt-3 font-display text-lg font-bold leading-snug text-forest group-hover:text-fairway">{t.name}</h3>
        <dl className="mt-3 space-y-1.5 text-sm text-stone">
          <div className="flex items-center gap-2"><Flag size={14} className="text-fairway" /><dt className="sr-only">Format</dt><dd>{t.format}</dd></div>
          <div className="flex items-center gap-2"><MapPin size={14} className="text-fairway" /><dt className="sr-only">Venue</dt><dd>{t.venue?.name ?? "Venue TBA"}</dd></div>
          <div className="flex items-center gap-2"><Clock size={14} className="text-fairway" /><dt className="sr-only">Tee time</dt><dd>{t.teeTime ? `First tee ${t.teeTime}` : "Tee times TBA"}</dd></div>
        </dl>
        <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-forest group-hover:text-fairway">
          Event details <ArrowRight size={15} className="transition group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}

/** Large featured card for the next event, with a "To be announced" fallback. */
export function NextTournamentCard({ t, dark = false }: { t: TournamentWithVenue | null; dark?: boolean }) {
  if (!t) {
    return (
      <div className={cn("rounded-3xl p-6", dark ? "glass text-white" : "card")}>
        <p className={cn("text-xs font-semibold uppercase tracking-wider", dark ? "text-gold-300" : "text-fairway")}>Next tournament</p>
        <p className="mt-2 font-display text-2xl font-extrabold">To be announced</p>
        <p className={cn("mt-1 text-sm", dark ? "text-white/70" : "text-stone")}>The season calendar will be published here soon.</p>
      </div>
    );
  }
  const photo = eventPhoto(t);
  return (
    <div className={cn("rounded-3xl p-6", dark ? "glass text-white" : "card")}>
      {photo && (
        <Photo photo={photo} sizes="420px" className="-mx-3 -mt-3 mb-5 h-32 rounded-2xl" />
      )}
      <p className={cn("text-xs font-semibold uppercase tracking-wider", dark ? "text-gold-300" : "text-fairway")}>
        Next tournament · Round {t.round}
      </p>
      <p className="mt-2 font-display text-2xl font-extrabold leading-tight">{t.name}</p>
      <dl className={cn("mt-4 grid gap-2 text-sm", dark ? "text-white/80" : "text-stone")}>
        <div className="flex items-center gap-2"><CalendarDays size={15} className={dark ? "text-gold" : "text-gold-700"} /><dt className="sr-only">Date</dt><dd>{formatDate(t.date)}</dd></div>
        <div className="flex items-center gap-2"><MapPin size={15} className={dark ? "text-gold" : "text-gold-700"} /><dt className="sr-only">Venue</dt><dd>{t.venue?.name ?? "Venue to be announced"}</dd></div>
        <div className="flex items-center gap-2"><Flag size={15} className={dark ? "text-gold" : "text-gold-700"} /><dt className="sr-only">Format</dt><dd>{t.format}</dd></div>
      </dl>
      <div className="mt-5 flex flex-wrap gap-2">
        <Link href={`/tournaments/${t.slug}`} className={dark ? "btn-ghost-light !py-2" : "btn-ghost !py-2"}>Event details</Link>
        <Link href={t.registrationUrl ?? "/contact?form=team"} className="btn-gold !py-2">Register interest</Link>
      </div>
    </div>
  );
}

/** Clean scorecard / round summary card. Positions and points only, no shot telemetry. */
export function RoundSummaryCard({ t, rows }: { t: TournamentWithVenue; rows: RoundSummary[] }) {
  const top = rows.slice(0, 5);
  const note = rows.find((r) => r.notes)?.notes;
  return (
    <article className="card flex flex-col overflow-hidden">
      <div className="relative isolate flex min-h-36 items-end justify-between gap-3 bg-forest p-5 text-white">
        <Photo photo={eventPhoto(t)} fallbackTone="forest" sizes="(min-width:1280px) 400px, (min-width:768px) 50vw, 100vw" className="!absolute inset-0 -z-10" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-950 via-forest-950/70 to-forest-950/10" aria-hidden="true" />
        <div>
          <p className="text-xs text-gold-300">{formatDate(t.date)} · {t.venue?.name ?? "Venue TBA"}</p>
          <h3 className="mt-1 font-display text-lg font-bold">{t.name}</h3>
          <p className="text-xs text-white/60">{t.format}</p>
        </div>
        <Trophy className="mb-1 shrink-0 text-gold" size={22} />
      </div>
      <table className="w-full text-sm">
        <caption className="sr-only">Top 5 teams, {t.name}</caption>
        <thead>
          <tr className="text-left text-[11px] uppercase tracking-wider text-stone">
            <th className="px-5 py-2.5 font-semibold">Pos</th>
            <th className="py-2.5 font-semibold">Team</th>
            <th className="px-5 py-2.5 text-right font-semibold">{note ? "Score" : "Pts"}</th>
          </tr>
        </thead>
        <tbody>
          {top.map((r) => (
            <tr key={r.id} className="border-t border-line/60">
              <td className="px-5 py-2.5">
                <span className={cn("grid h-6 w-6 place-items-center rounded-full text-xs font-bold", r.position === 1 ? "bg-gold text-forest-950" : "bg-ivory text-forest")}>
                  {r.position}
                </span>
              </td>
              <td className="py-2.5 font-medium text-charcoal">{r.teamName}</td>
              <td className="px-5 py-2.5 text-right font-display font-bold text-forest">{r.points}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-auto flex items-center justify-between gap-3 border-t border-line/60 px-5 py-3 text-xs text-stone">
        <span>
          {top[0]?.bestPlayer ? <>Best individual: <strong className="text-forest">{top[0].bestPlayer}</strong> ({top[0].bestPlayerPoints} pts)</> : note}
        </span>
        {t.isSample && <SampleBadge />}
      </div>
    </article>
  );
}

export function VenueBlock({ v }: { v: Venue }) {
  return (
    <article className="card grid gap-5 p-6 sm:grid-cols-[1fr_auto]">
      <div>
        <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-fairway">
          <MapPin size={13} /> {v.location}
        </p>
        <h3 className="mt-1 font-display text-xl font-bold text-forest">{v.name}</h3>
        <p className="mt-2 text-sm text-stone">{v.description}</p>
        {v.facilities.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {v.facilities.map((f) => (
              <li key={f}><Badge>{f}</Badge></li>
            ))}
          </ul>
        )}
      </div>
      <dl className="grid grid-cols-3 gap-2 self-start sm:w-56 sm:grid-cols-1">
        {[
          ["Holes", v.holes],
          ["Par", v.par ?? "TBC"],
          ["Length", v.lengthYards ? `${v.lengthYards.toLocaleString()} yds` : "TBC"],
        ].map(([k, val]) => (
          <div key={String(k)} className="rounded-2xl bg-ivory px-4 py-2.5">
            <dt className="text-[11px] uppercase tracking-wider text-stone">{k}</dt>
            <dd className="font-display text-lg font-bold text-forest">{val}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}

function Movement({ m }: { m: number }) {
  if (m > 0) return <span className="inline-flex items-center gap-0.5 text-xs font-semibold text-fairway"><ArrowUp size={12} />{m}<span className="sr-only"> places up</span></span>;
  if (m < 0) return <span className="inline-flex items-center gap-0.5 text-xs font-semibold text-red-700"><ArrowDown size={12} />{Math.abs(m)}<span className="sr-only"> places down</span></span>;
  return <span className="text-stone"><Minus size={12} /><span className="sr-only">No change</span></span>;
}

export function TeamStandingsTable({ rows }: { rows: TeamStanding[] }) {
  return (
    <div className="card overflow-x-auto">
      <table className="w-full text-sm sm:min-w-[560px]">
        <caption className="sr-only">Team standings</caption>
        <thead className="bg-ivory/70 text-left text-[11px] uppercase tracking-wider text-stone">
          <tr>
            <th className="px-5 py-3 font-semibold">Pos</th>
            <th className="py-3 font-semibold">Team</th>
            <th className="py-3 text-center font-semibold">Played</th>
            <th className="hidden py-3 text-center font-semibold sm:table-cell">Best</th>
            <th className="hidden py-3 text-center font-semibold sm:table-cell">Move</th>
            <th className="px-5 py-3 text-right font-semibold">Points</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id} className={cn("border-t border-line/60", r.position <= 3 && "bg-gold-100/30")}>
              <td className="px-5 py-3">
                <span className={cn("grid h-7 w-7 place-items-center rounded-full text-xs font-bold", r.position === 1 ? "bg-gold text-forest-950" : r.position <= 3 ? "bg-forest text-white" : "bg-ivory text-forest")}>
                  {r.position}
                </span>
              </td>
              <td className="py-3">
                <p className="font-semibold text-charcoal">{r.teamName}</p>
                {r.company && <p className="text-xs text-stone">{r.company}</p>}
              </td>
              <td className="py-3 text-center">{r.played}</td>
              <td className="hidden py-3 text-center sm:table-cell">{r.bestFinish ?? "–"}</td>
              <td className="hidden py-3 text-center sm:table-cell"><Movement m={r.movement} /></td>
              <td className="px-5 py-3 text-right font-display text-base font-extrabold text-forest">{r.points}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function IndividualStandingsTable({ rows }: { rows: IndividualStanding[] }) {
  return (
    <div className="card overflow-x-auto">
      <table className="w-full text-sm sm:min-w-[560px]">
        <caption className="sr-only">Individual standings</caption>
        <thead className="bg-ivory/70 text-left text-[11px] uppercase tracking-wider text-stone">
          <tr>
            <th className="px-5 py-3 font-semibold">Pos</th>
            <th className="py-3 font-semibold">Player</th>
            <th className="hidden py-3 font-semibold sm:table-cell">Team</th>
            <th className="hidden py-3 text-center font-semibold sm:table-cell">Rounds</th>
            <th className="hidden py-3 text-center font-semibold sm:table-cell">HCP</th>
            <th className="hidden py-3 text-center font-semibold md:table-cell">Best</th>
            <th className="px-5 py-3 text-right font-semibold"><span className="sm:hidden">Pts</span><span className="hidden sm:inline">Stableford pts</span></th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id} className="border-t border-line/60">
              <td className="px-5 py-3 font-bold text-forest">{r.position}</td>
              <td className="py-3">
                <div className="flex items-center gap-3">
                  <Avatar src={r.photoUrl} name={r.playerName} size={36} />
                  <div className="min-w-0">
                    <p className="font-semibold text-charcoal">{r.playerName}</p>
                    <p className="text-xs text-stone sm:hidden">{r.teamName}</p>
                  </div>
                </div>
              </td>
              <td className="hidden py-3 text-stone sm:table-cell">{r.teamName}</td>
              <td className="hidden py-3 text-center sm:table-cell">{r.rounds}</td>
              <td className="hidden py-3 text-center sm:table-cell">{r.handicap ?? "–"}</td>
              <td className="hidden py-3 text-center md:table-cell">{r.bestRound ?? "–"}</td>
              <td className="px-5 py-3 text-right font-display font-extrabold text-forest">{r.stablefordPoints}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Top-3 players with photos. Phones: swipe row; sm+: three columns. */
export function IndividualPodium({ rows }: { rows: IndividualStanding[] }) {
  const top = rows.slice(0, 3);
  if (!top.length) return null;
  const medal = ["bg-gold text-forest-950", "bg-ivory-200 text-forest", "bg-gold-300 text-forest-950"];
  return (
    <ol className="no-scrollbar -mx-4 mb-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0">
      {top.map((r, i) => (
        <li
          key={r.id}
          className={cn(
            "card relative w-[78%] max-w-[300px] shrink-0 snap-center overflow-hidden p-5 sm:w-auto sm:max-w-none",
            i === 0 && "bg-forest text-white"
          )}
        >
          <span className={cn("absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-full font-display text-sm font-extrabold", medal[i])}>
            {r.position}
          </span>
          <Avatar src={r.photoUrl} name={r.playerName} size={72} ring />
          <p className={cn("mt-4 font-display text-lg font-bold", i === 0 ? "text-white" : "text-forest")}>{r.playerName}</p>
          <p className={cn("text-sm", i === 0 ? "text-white/70" : "text-stone")}>{r.teamName}</p>
          <dl className={cn("mt-4 grid grid-cols-3 gap-2 border-t pt-4 text-center", i === 0 ? "border-white/15" : "border-line")}>
            {[
              ["Points", r.stablefordPoints],
              ["Avg", r.rounds ? (r.stablefordPoints / r.rounds).toFixed(1) : "–"],
              ["Best", r.bestRound ?? "–"],
            ].map(([k, v]) => (
              <div key={String(k)} className="flex flex-col-reverse">
                <dt className={cn("text-[11px] uppercase tracking-wider", i === 0 ? "text-white/60" : "text-stone")}>{k}</dt>
                <dd className={cn("font-display text-xl font-extrabold", i === 0 ? "text-gold" : "text-forest")}>{v}</dd>
              </div>
            ))}
          </dl>
        </li>
      ))}
    </ol>
  );
}
