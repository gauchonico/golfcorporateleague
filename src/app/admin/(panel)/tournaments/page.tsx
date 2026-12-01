import Link from "next/link";
import { Badge, SampleBadge } from "@/components/ui";
import { getRepository, getTournamentsWithVenues } from "@/lib/services";
import { formatDate } from "@/lib/utils";

export default async function AdminTournamentsPage() {
  const repo = getRepository();
  const [tournaments, venues] = await Promise.all([getTournamentsWithVenues(), repo.getVenues()]);
  const counts = await Promise.all(tournaments.map(async (t) => (await repo.getRoundSummaries(t.id)).length));

  return (
    <div className="space-y-6 px-1">
      <div>
        <h1 className="font-display text-3xl font-extrabold text-forest">Tournaments &amp; venues</h1>
        <p className="text-sm text-stone">
          In v1, fixtures and round summaries are edited in the Neon Console SQL editor / Tables view (<code>tournaments</code>,{" "}
          <code>round_summaries</code>, <code>venues</code>). Leave the date empty to show &ldquo;To be announced&rdquo;.
        </p>
      </div>

      <div className="overflow-x-auto rounded-[1.5rem] bg-white shadow-card">
        <table className="w-full min-w-[820px] text-sm">
          <thead className="bg-ivory/70 text-left text-[11px] uppercase tracking-wider text-stone">
            <tr>
              {["Season", "Rd", "Event", "Date", "Venue", "Format", "Status", "Results"].map((h) => <th key={h} className="px-4 py-3 font-semibold">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {tournaments.map((t, i) => (
              <tr key={t.id} className="border-t border-line/60">
                <td className="px-4 py-3">{t.season}</td>
                <td className="px-4 py-3">{t.round}</td>
                <td className="px-4 py-3">
                  <Link href={`/tournaments/${t.slug}`} className="font-semibold text-forest hover:underline">{t.name}</Link>
                  {t.isSample && <span className="ml-2"><SampleBadge /></span>}
                </td>
                <td className="px-4 py-3">{t.date ? formatDate(t.date) : <Badge tone="gold">TBA</Badge>}</td>
                <td className="px-4 py-3">{t.venue?.name ?? "TBA"}</td>
                <td className="px-4 py-3">{t.format}</td>
                <td className="px-4 py-3"><Badge tone={t.status === "completed" ? "neutral" : "green"}>{t.status.replace("_", " ")}</Badge></td>
                <td className="px-4 py-3">{counts[i] ? `${counts[i]} teams` : "–"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {venues.map((v) => (
          <div key={v.id} className="rounded-[1.5rem] bg-white/80 p-5 shadow-card">
            <p className="text-xs text-stone">{v.location}</p>
            <p className="font-display font-bold text-forest">{v.name}</p>
            <p className="mt-2 text-xs text-stone">{v.holes} holes · Par {v.par ?? "TBC"} · {v.lengthYards ? `${v.lengthYards} yds` : "Length TBC"}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
