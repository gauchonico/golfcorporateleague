import { launch, site } from "@/lib/config/site";

/** All-day calendar event for the official launch (time not yet confirmed). */
export function GET() {
  const day = launch.date.replace(/-/g, "");
  const next = new Date(`${launch.date}T12:00:00Z`);
  next.setUTCDate(next.getUTCDate() + 1);
  const dayAfter = next.toISOString().slice(0, 10).replace(/-/g, "");
  const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const esc = (s: string) => s.replace(/[\\,;]/g, (m) => `\\${m}`);

  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Golf Corporate League Uganda//Launch//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:gclu-official-launch-${day}@${site.domain}`,
    `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${day}`,
    `DTEND;VALUE=DATE:${dayAfter}`,
    `SUMMARY:${esc(launch.title)}`,
    `LOCATION:${esc(`${launch.venue}, Entebbe, Uganda`)}`,
    `DESCRIPTION:${esc(`${launch.theme}. Time and programme to be confirmed: ${site.url}/launch`)}`,
    `URL:${site.url}/launch`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  return new Response(ics, {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": 'attachment; filename="gclu-official-launch.ics"',
      "Cache-Control": "public, max-age=3600",
    },
  });
}
