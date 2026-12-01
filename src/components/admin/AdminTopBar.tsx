"use client";

import { Bell, CalendarDays, ChevronDown, ExternalLink } from "lucide-react";
import { SignOutButton } from "@/app/admin/login/SignOutButton";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ShieldMark } from "@/components/brand/Logo";
import { adminNav } from "@/lib/config/site";
import { cn } from "@/lib/utils";

export function AdminTopBar({
  email,
  demo,
  newSubmissions,
}: {
  email: string | null;
  demo: boolean;
  newSubmissions: number;
}) {
  const pathname = usePathname();
  const [menu, setMenu] = useState(false);
  const active = (href: string) => (href === "/admin" ? pathname === "/admin" : pathname.startsWith(href));

  return (
    <header className="flex flex-wrap items-center gap-x-4 gap-y-3 px-1 py-2 sm:gap-x-8 sm:gap-y-4 sm:px-2 sm:py-3">
      <Link href="/admin" className="flex items-center gap-2.5">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-white shadow-card">
          <ShieldMark className="h-8 w-7" />
        </span>
        <span className="font-display text-base font-extrabold tracking-tight text-forest sm:text-lg">GCL&nbsp;ADMIN</span>
      </Link>
      <span className="hidden h-6 w-px bg-forest/15 md:block" aria-hidden="true" />

      <nav aria-label="Admin" className="order-3 w-full overflow-x-auto md:order-none md:w-auto md:flex-1">
        <ul className="flex gap-6 text-sm">
          {adminNav.map((n) => (
            <li key={n.href}>
              <Link
                href={n.href}
                aria-current={active(n.href) ? "page" : undefined}
                className={cn(
                  "relative block whitespace-nowrap py-2 font-medium transition",
                  active(n.href)
                    ? "text-forest after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-forest"
                    : "text-stone hover:text-forest"
                )}
              >
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="ml-auto flex items-center gap-2">
        {demo && <span className="hidden rounded-full bg-gold-100 px-3 py-1 text-xs font-semibold text-gold-700 sm:inline">Demo mode</span>}
        <Link href="/admin/submissions" className="relative grid h-10 w-10 place-items-center rounded-full bg-white shadow-card" aria-label={`${newSubmissions} new submissions`}>
          <Bell size={17} className="text-forest" />
          {newSubmissions > 0 && (
            <span className="absolute -right-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-gold px-1 text-[10px] font-bold text-forest-950">{newSubmissions}</span>
          )}
        </Link>
        <Link href="/admin/tournaments" className="hidden h-10 w-10 place-items-center rounded-full bg-white shadow-card sm:grid" aria-label="Fixtures calendar">
          <CalendarDays size={17} className="text-forest" />
        </Link>
        <div className="relative">
          <button
            type="button"
            onClick={() => setMenu((v) => !v)}
            aria-expanded={menu}
            aria-haspopup="menu"
            className="flex items-center gap-1.5 rounded-full p-0.5 pr-2"
          >
            <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-fairway to-forest font-display text-sm font-bold text-gold-300">
              {(email ?? "Admin").slice(0, 2).toUpperCase()}
            </span>
            <ChevronDown size={16} className="text-forest" />
          </button>
          {menu && (
            <div role="menu" className="absolute right-0 z-20 mt-2 w-56 rounded-2xl border border-line bg-white p-2 shadow-float">
              <p className="px-3 py-2 text-xs text-stone">{email ?? "Demo administrator"}</p>
              <Link role="menuitem" href="/" className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm hover:bg-ivory">
                <ExternalLink size={15} /> View public site
              </Link>
              {!demo && (
                <SignOutButton className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm hover:bg-ivory" />
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
