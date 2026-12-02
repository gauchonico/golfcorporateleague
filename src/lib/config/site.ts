export const site = {
  name: "Golf Corporate League",
  shortName: "GCLU",
  country: "Uganda",
  tagline: "Where Business Meets the Fairway",
  strapline: "Sport. Business. Impact.",
  description:
    "Golf Corporate League Uganda brings together businesses, government institutions, NGOs and civil society organisations through golf, professional networking, strategic partnerships and sustainable impact.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://golfcorporateleague.com",
  domain: "golfcorporateleague.com",
  email: "info@golfcorporateleague.com",
  phone: { display: "+256 787 109 461", tel: "+256787109461" },
  social: {
    linkedin: "https://www.linkedin.com/company/145539485/",
    x: "https://x.com/golfcorporateug",
    instagram: "https://www.instagram.com/golfcorporateleague_ug",
    tiktok: "https://www.tiktok.com/@golfcorporateug",
  },
} as const;

/**
 * OFFICIAL LAUNCH (approved for publication in the pre-launch brief, 1 Dec 2026).
 * Time and programme stay unpublished until the management committee confirms them.
 */
export const launch = {
  title: "Official Launch of Golf Corporate League Uganda",
  /** Calendar date in Kampala (EAT, UTC+3) */
  date: "2026-12-08",
  dateLabel: "Tuesday, 8 December 2026",
  /** Countdown target: start of the launch day in Kampala */
  countdownTo: "2026-12-08T00:00:00+03:00",
  venue: "Entebbe Club",
  venueStatus: "Planned venue",
  theme: "Introduction of the Golf Corporate League Uganda concept",
  /** null = "to be confirmed". Set e.g. "10:00 EAT" once approved */
  time: null as string | null,
};

/** Domain: golfcorporateleague.com (Hostinger). All enquiries go to the official League email. */
export const contactRouting = {
  partnerships: process.env.PARTNERSHIPS_EMAIL || "info@golfcorporateleague.com",
  league: process.env.LEAGUE_EMAIL || "info@golfcorporateleague.com",
  general: process.env.GENERAL_EMAIL || "info@golfcorporateleague.com",
};

export const featureFlags = {
  /** Show leadership roles still pending appointment */
  showPendingRoles: process.env.NEXT_PUBLIC_SHOW_PENDING_ROLES === "true",
  /** Leadership profiles stay hidden until management information is approved */
  showLeadership: process.env.NEXT_PUBLIC_SHOW_LEADERSHIP === "true",
};

/**
 * PRE-LAUNCH VISIBILITY
 * These pages are kept (not deleted) but unpublished. Every request to them,
 * including direct URLs and sub-pages, is answered by the Coming Soon page with
 * `X-Robots-Tag: noindex` (see src/proxy.ts), and they're left out of the sitemap.
 *
 * To publish a page after approval, delete it from this list.
 * ALSO remove its matcher entry in src/proxy.ts (Next.js needs those as literals).
 */
export const hiddenRoutes = [
  "/the-league", // formats, scoring, team composition
  "/tournaments", // calendars, venues, results
  "/standings", // leaderboards
  "/sponsors", // packages & tiers
  "/school-golf", // targets & sample stories (commitments live on /our-impact)
  "/esg", // evaluation plans (commitments live on /our-impact)
  "/media", // sample news & galleries
] as const;

export const isHiddenPath = (path: string) =>
  hiddenRoutes.some((r) => path === r || path.startsWith(`${r}/`));

export type NavItem = { href: string; label: string };

/** Pre-launch navigation (brief §4). */
export const mainNav: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About the League" },
  { href: "/our-impact", label: "Our Impact" },
  { href: "/launch", label: "Official Launch" },
  { href: "/partner", label: "Partner With Us" },
  { href: "/contact", label: "Contact" },
];

export const registerCta: NavItem = { href: "/register-interest", label: "Register Your Interest" };

/** Public pages for the sitemap */
export const publicPages = [...mainNav.map((n) => n.href), registerCta.href, "/privacy", "/terms"];

export const adminNav: NavItem[] = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/tournaments", label: "Events" },
  { href: "/admin/standings", label: "Standings" },
  { href: "/admin/media", label: "Media" },
  { href: "/admin/content", label: "Content" },
  { href: "/admin/submissions", label: "Submissions" },
  { href: "/admin/users", label: "Users" },
];
