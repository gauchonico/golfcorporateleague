"use client";

import { Briefcase, Handshake, MessageSquare } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { GclForm } from "./GclForm";

const tabs = [
  { key: "team", label: "Enter a corporate team", icon: Briefcase, blurb: "Register interest in one of the 16 team places. Squads are up to 6 players." },
  { key: "sponsor", label: "Sponsor enquiry", icon: Handshake, blurb: "Title, Gold, Silver and programme partnerships. Goes to our partnerships team." },
  { key: "general", label: "General contact", icon: MessageSquare, blurb: "Media, programmes, venues or anything else." },
] as const;

type Key = (typeof tabs)[number]["key"];

export function ContactTabs({ initial }: { initial: Key }) {
  const [active, setActive] = useState<Key>(initial);
  const router = useRouter();
  const pathname = usePathname();

  return (
    <div className="grid gap-8 lg:grid-cols-[320px_1fr]">
      <div role="tablist" aria-label="Choose a form" aria-orientation="vertical" className="flex flex-col gap-2">
        {tabs.map((t) => {
          const selected = active === t.key;
          return (
            <button
              key={t.key}
              role="tab"
              id={`tab-${t.key}`}
              aria-selected={selected}
              aria-controls={`panel-${t.key}`}
              onClick={() => {
                setActive(t.key);
                router.replace(`${pathname}?form=${t.key}`, { scroll: false });
              }}
              className={cn(
                "rounded-2xl border px-4 py-3.5 text-left transition sm:p-4",
                selected ? "border-forest bg-forest text-white shadow-float" : "border-line bg-white text-charcoal hover:border-fairway/50"
              )}
            >
              <span className="flex items-center gap-2 font-display font-bold">
                <t.icon size={18} className={selected ? "text-gold" : "text-fairway"} />
                {t.label}
              </span>
              <span className={cn("mt-1 text-xs", selected ? "block text-white/70" : "hidden text-stone sm:block")}>{t.blurb}</span>
            </button>
          );
        })}
      </div>
      {tabs.map((t) => (
        <div key={t.key} role="tabpanel" id={`panel-${t.key}`} aria-labelledby={`tab-${t.key}`} hidden={active !== t.key}>
          {active === t.key && <GclForm variant={t.key} />}
        </div>
      ))}
    </div>
  );
}
