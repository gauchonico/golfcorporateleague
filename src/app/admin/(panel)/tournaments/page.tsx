import { Pencil, Plus } from "lucide-react";
import Link from "next/link";
import { EventDeleteButton } from "@/components/admin/EventDeleteButton";
import { Photo } from "@/components/brand/Photo";
import { Badge, SampleBadge } from "@/components/ui";
import { eventStatusLabel as statusLabel } from "@/lib/content/events";
import { eventPhoto } from "@/lib/content/images";
import { getRepository, getTournamentsWithVenues } from "@/lib/services";
import { formatDate } from "@/lib/utils";

export default async function AdminTournamentsPage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const { saved } = await searchParams;
  const repo = getRepository();
  const [tournaments, venues] = await Promise.all([getTournamentsWithVenues(), repo.getVenues()]);
  const counts = await Promise.all(tournaments.map(async (t) => (await repo.getRoundSummaries(t.id)).length));
  const rows = tournaments.map((t, i) => ({ t, results: counts[i] }));

  return (
    <div className="space-y-6 px-1">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-extrabold text-forest">Events</h1>
          <p className="text-sm text-stone">Create and edit tournaments: dates, venues, format, status and photos.</p>
        </div>
        <Link href="/admin/tournaments/new" className="btn-forest !py-2.5">
          <Plus size={16} /> New event
        </Link>
      </div>

      {saved && <p role="status" className="rounded-2xl bg-fairway-100 px-4 py-3 text-sm font-medium text-forest">{saved}</p>}

      {/* Phones: cards */}
      <ul className="space-y-3 md:hidden">
        {rows.map(({ t, results }) => (
          <li key={t.id} className="flex gap-3 rounded-[1.25rem] bg-white p-3 shadow-card">
            <Photo photo={eventPhoto(t)} fallbackTone="fairway" sizes="72px" className="h-[72px] w-[72px] shrink-0 rounded-xl" />
            <div className="min-w-0 flex-1">
              <p className="text-xs text-stone">{t.season} · Round {t.round}</p>
              <Link href={`/admin/tournaments/${t.id}/edit`} className="block truncate font-semibold text-forest">{t.name}</Link>
              <p className="truncate text-xs text-stone">
                {t.date ? formatDate(t.date) : "Date TBA"} · {t.venue?.name ?? "Venue TBA"}
              </p>
              <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                <Badge tone={t.status === "completed" ? "neutral" : "green"}>{statusLabel(t.status)}</Badge>
                {t.isSample && <SampleBadge />}
              </div>
            </div>
            <div className="flex flex-col items-end justify-between">
              <Link href={`/admin/tournaments/${t.id}/edit`} className="grid h-9 w-9 place-items-center rounded-full text-forest hover:bg-ivory" aria-label={`Edit ${t.name}`}>
                <Pencil size={16} />
              </Link>
              <EventDeleteButton id={t.id} name={t.name} hasResults={results > 0} />
            </div>
          </li>
        ))}
      </ul>

      {/* Tablet and up: table */}
      <div className="hidden overflow-x-auto rounded-[1.5rem] bg-white shadow-card md:block">
        <table className="w-full min-w-[860px] text-sm">
          <thead className="bg-ivory/70 text-left text-[11px] uppercase tracking-wider text-stone">
            <tr>
              {["Event", "Date", "Venue", "Format", "Status", "Results", ""].map((h, i) => <th key={i} className="px-4 py-3 font-semibold">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {rows.map(({ t, results }) => (
              <tr key={t.id} className="border-t border-line/60 align-middle">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <Photo photo={eventPhoto(t)} fallbackTone="fairway" sizes="44px" className="h-11 w-11 shrink-0 rounded-xl" />
                    <div className="min-w-0">
                      <Link href={`/admin/tournaments/${t.id}/edit`} className="font-semibold text-forest hover:underline">{t.name}</Link>
                      <p className="text-xs text-stone">
                        {t.season} · Round {t.round} {t.isSample && <span className="ml-1"><SampleBadge /></span>}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3">{t.date ? formatDate(t.date) : <Badge tone="gold">TBA</Badge>}</td>
                <td className="px-4 py-3">{t.venue?.name ?? "TBA"}</td>
                <td className="px-4 py-3">{t.format}</td>
                <td className="px-4 py-3"><Badge tone={t.status === "completed" ? "neutral" : "green"}>{statusLabel(t.status)}</Badge></td>
                <td className="px-4 py-3">{results ? `${results} teams` : "–"}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-1">
                    <Link href={`/admin/tournaments/${t.id}/edit`} className="btn-ghost !px-3 !py-1.5">
                      <Pencil size={14} /> Edit
                    </Link>
                    <EventDeleteButton id={t.id} name={t.name} hasResults={results > 0} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {rows.length === 0 && (
        <p className="rounded-2xl bg-white/70 p-8 text-center text-sm text-stone">No events yet. Create the first one.</p>
      )}

      <div>
        <h2 className="mb-3 font-display text-xl font-bold text-forest">Venues</h2>
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {venues.map((v) => (
            <div key={v.id} className="rounded-[1.5rem] bg-white/80 p-5 shadow-card">
              <p className="text-xs text-stone">{v.location}</p>
              <p className="font-display font-bold text-forest">{v.name}</p>
              <p className="mt-2 text-xs text-stone">{v.holes} holes · Par {v.par ?? "TBC"} · {v.lengthYards ? `${v.lengthYards} yds` : "Length TBC"}</p>
            </div>
          ))}
        </div>
        <p className="mt-2 text-xs text-stone">Round results are still entered in the Neon console (table <code>round_summaries</code>).</p>
      </div>
    </div>
  );
}
