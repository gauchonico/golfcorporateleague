"use client";

import { ArrowRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { mainNav } from "@/lib/config/site";
import { cn } from "@/lib/utils";

const desktopNav = mainNav.filter((n) => n.href !== "/" && n.href !== "/contact");

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        open ? "bg-forest-950 pt-4" : scrolled ? "bg-forest-950/90 pt-2 shadow-float backdrop-blur-lg" : "pt-5"
      )}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:rounded-full focus:bg-gold focus:px-4 focus:py-2 focus:text-forest">
        Skip to content
      </a>
      <div className="container-x">
      <div
        className={cn(
          "flex items-center justify-between gap-4 border-b border-white/15 transition-all",
          scrolled ? "pb-2 border-transparent" : "pb-4"
        )}
      >
        <Logo />

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-6 2xl:gap-8">
            {desktopNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={cn(
                    "block whitespace-nowrap py-1.5 text-[13.5px] font-medium transition",
                    isActive(item.href) ? "text-gold" : "text-white/85 hover:text-white"
                  )}
                >
                  {item.label.replace("School Golf & Girls", "School Golf").replace("Sponsors & Partners", "Sponsors")}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/contact?form=team" className="btn-gold hidden whitespace-nowrap !px-5 !py-2.5 sm:inline-flex">
            Join the League <ArrowRight size={16} />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-white/10 text-white xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
      </div>
    </header>

      {open && (
        <div id="mobile-nav" className="fixed inset-0 z-40 overflow-y-auto overscroll-contain bg-forest-950 pt-24 xl:hidden [padding-bottom:max(2.5rem,env(safe-area-inset-bottom))]">
          <nav aria-label="Mobile" className="container-x">
            <ul className="grid gap-1">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={cn(
                      "flex items-center justify-between rounded-2xl px-4 py-3 font-display text-lg font-semibold",
                      isActive(item.href) ? "bg-gold text-forest-950" : "text-white hover:bg-white/10"
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <Link href="/contact?form=team" className="btn-gold">Join the League</Link>
              <Link href="/sponsors#enquire" className="btn-ghost-light">Become a Partner</Link>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
