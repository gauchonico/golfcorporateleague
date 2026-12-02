import Link from "next/link";
import { notFound } from "next/navigation";
import { EventForm } from "@/components/admin/EventForm";
import { getRepository } from "@/lib/services";
import { isStorageConfigured } from "@/lib/storage";

export default async function EditEventPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const repo = getRepository();
  const mediaReady = repo.provider === "neon" && isStorageConfigured();
  const [venues, tournaments, media] = await Promise.all([repo.getVenues(), repo.getTournaments(), mediaReady ? repo.listMedia() : []]);
  const event = tournaments.find((t) => t.id === id);
  if (!event) notFound();

  return (
    <div className="space-y-5 px-1">
      <div>
        <Link href="/admin/tournaments" className="text-sm font-medium text-fairway hover:underline">← Events</Link>
        <h1 className="mt-1 font-display text-3xl font-extrabold text-forest">Edit event</h1>
        <p className="text-sm text-stone">{event.season} season · Round {event.round}</p>
      </div>
      <EventForm event={event} venues={venues} media={media} mediaReady={mediaReady} />
    </div>
  );
}
