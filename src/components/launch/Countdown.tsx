"use client";

import { useEffect, useState } from "react";
import { launch } from "@/lib/config/site";
import { cn } from "@/lib/utils";

type Parts = { d: number; h: number; m: number; s: number } | null;

function remaining(target: number): Parts {
  const diff = target - Date.now();
  if (diff <= 0) return null;
  return {
    d: Math.floor(diff / 86_400_000),
    h: Math.floor((diff / 3_600_000) % 24),
    m: Math.floor((diff / 60_000) % 60),
    s: Math.floor((diff / 1000) % 60),
  };
}

/**
 * Live countdown to the launch day (Kampala time). Renders dashes on the
 * server and fills in after hydration, so server and client HTML match.
 */
export function Countdown({ tone = "dark", size = "md", className }: { tone?: "dark" | "light"; size?: "sm" | "md" | "lg"; className?: string }) {
  const target = new Date(launch.countdownTo).getTime();
  const [parts, setParts] = useState<Parts | undefined>(undefined);

  useEffect(() => {
    const tick = () => setParts(remaining(target));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target]);

  if (parts === null) {
    return (
      <p className={cn("font-display font-bold", tone === "dark" ? "text-gold-300" : "text-forest", className)}>
        Launch day is here. Welcome to Golf Corporate League Uganda.
      </p>
    );
  }

  const units: [string, number | undefined][] = [
    ["Days", parts?.d],
    ["Hours", parts?.h],
    ["Mins", parts?.m],
    ["Secs", parts?.s],
  ];
  const num = { sm: "text-2xl", md: "text-3xl sm:text-4xl", lg: "text-4xl sm:text-6xl" }[size];

  return (
    <div className={cn("grid grid-cols-4 gap-2 sm:gap-3", className)} role="timer" aria-live="off" aria-label={`Countdown to ${launch.dateLabel}`}>
      {units.map(([label, value]) => (
        <div
          key={label}
          className={cn(
            "rounded-2xl px-2 py-3 text-center",
            tone === "dark" ? "bg-white/10 ring-1 ring-white/15 backdrop-blur" : "bg-white shadow-card ring-1 ring-line/60"
          )}
        >
          <p className={cn("font-display font-extrabold tabular-nums leading-none", num, tone === "dark" ? "text-white" : "text-forest")}>
            {value === undefined ? "–" : String(value).padStart(2, "0")}
          </p>
          <p className={cn("mt-1.5 text-[10px] font-semibold uppercase tracking-[0.18em]", tone === "dark" ? "text-gold-300" : "text-gold-700")}>
            {label}
          </p>
        </div>
      ))}
    </div>
  );
}
