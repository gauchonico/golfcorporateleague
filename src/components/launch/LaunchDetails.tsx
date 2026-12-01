import { CalendarDays, Clock, MapPin, Sparkles } from "lucide-react";
import { launch } from "@/lib/config/site";
import { cn } from "@/lib/utils";

/** Approved launch facts only. Time shows "to be confirmed" until it's set in config. */
export function LaunchDetails({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  const rows: [typeof CalendarDays, string, string][] = [
    [CalendarDays, "Date", launch.dateLabel],
    [MapPin, launch.venueStatus, launch.venue],
    [Clock, "Time & programme", launch.time ?? "To be confirmed"],
    [Sparkles, "Theme", launch.theme],
  ];
  return (
    <dl className={cn("grid gap-3 text-sm", className)}>
      {rows.map(([Icon, label, value]) => (
        <div key={label} className="flex items-start gap-3">
          <Icon size={17} className={cn("mt-0.5 shrink-0", tone === "dark" ? "text-gold" : "text-gold-700")} />
          <div>
            <dt className={cn("text-xs font-semibold uppercase tracking-wider", tone === "dark" ? "text-white/60" : "text-stone")}>{label}</dt>
            <dd className={cn("font-medium", tone === "dark" ? "text-white" : "text-charcoal")}>{value}</dd>
          </div>
        </div>
      ))}
    </dl>
  );
}
