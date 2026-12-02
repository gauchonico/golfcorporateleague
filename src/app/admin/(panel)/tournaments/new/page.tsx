import Link from "next/link";
import { EventForm } from "@/components/admin/EventForm";
import { getRepository } from "@/lib/services";
import { isStorageConfigured } from "@/lib/storage";

export default async function NewEventPage() {
  const repo = getRepository();
  const mediaReady = repo.provider === "neon" && isStorageConfigured();
  const [venues, tournaments, media] = await Promise.all([repo.getVenues(), repo.getTournaments(), mediaReady ? repo.listMedia() : []]);

  // Suggest the latest season and its next free round
  const season = tournaments.map((t) => t.season).sort().at(-1) ?? String(new Date().getFullYear());
  const round = Math.max(0, ...tournaments.filter((t) => t.season === season).map((t) => t.round)) + 1;

  return (
    <div className="space-y-5 px-1">
      <div>
        <Link href="/admin/tournaments" className="text-sm font-medium text-fairway hover:underline">← Events</Link>
        <h1 className="mt-1 font-display text-3xl font-extrabold text-forest">New event</h1>
      </div>
      <EventForm venues={venues} media={media} mediaReady={mediaReady} defaults={{ season, round }} />
    </div>
  );
}
