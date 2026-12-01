export const site = {
  name: "Golf Corporate League",
  shortName: "GCL",
  country: "Uganda",
  tagline: "Where Business Meets the Fairway",
  strapline: "Sport. Business. Impact.",
  description:
    "The Golf Corporate League (GCL) Uganda brings corporate teams together in a season-long golf competition that builds business networks and funds school golf, girls' development and sustainability on host courses.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://golfcorporateleague.com",
  domain: "golfcorporateleague.com",
  /** Placeholder until the league office address is confirmed */
  address: ["League Office", "Kampala, Uganda"],
  social: {
    // Fill in once handles are confirmed. Empty values are hidden in the footer.
    instagram: "",
    linkedin: "",
    x: "",
    youtube: "",
  },
} as const;

/** Domain: golfcorporateleague.com (Hostinger). Only info@ and admin@ exist so far. */
export const contactRouting = {
  partnerships: process.env.PARTNERSHIPS_EMAIL || "info@golfcorporateleague.com",
  league: process.env.LEAGUE_EMAIL || "info@golfcorporateleague.com",
  general: process.env.GENERAL_EMAIL || "info@golfcorporateleague.com",
};

export const featureFlags = {
  /** Show leadership roles still pending appointment */
  showPendingRoles: process.env.NEXT_PUBLIC_SHOW_PENDING_ROLES === "true",
};

export type NavItem = { href: string; label: string };

/** The 10 sitemap routes, in navigation order. */
export const mainNav: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/the-league", label: "The League" },
  { href: "/tournaments", label: "Tournaments" },
  { href: "/standings", label: "Standings" },
  { href: "/sponsors", label: "Sponsors & Partners" },
  { href: "/school-golf", label: "School Golf & Girls" },
  { href: "/esg", label: "ESG" },
  { href: "/media", label: "Media Centre" },
  { href: "/contact", label: "Contact / Join" },
];

export const adminNav: NavItem[] = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/tournaments", label: "Tournaments" },
  { href: "/admin/standings", label: "Standings" },
  { href: "/admin/content", label: "Content" },
  { href: "/admin/submissions", label: "Submissions" },
  { href: "/admin/users", label: "Users" },
];
