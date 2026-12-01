import type { Sponsor, SponsorTierInfo } from "@/lib/types";

/**
 * No sponsors are confirmed yet. Public pages show only entries where
 * status === "confirmed", and logos only where logoApproved === true.
 * The "in_discussion" row below shows the filter at work. It never renders publicly.
 */
export const sponsors: Sponsor[] = [
  {
    id: "sp-demo-1",
    name: "Prospective partner (internal placeholder)",
    tier: "gold",
    status: "in_discussion",
    logoApproved: false,
    logoUrl: null,
    website: null,
  },
];

/** Tier benefits only. Pricing is never published and goes out in the prospectus on request. */
export const sponsorTiers: SponsorTierInfo[] = [
  {
    tier: "title",
    label: "Title Partner",
    headline: "Naming rights to the league",
    benefits: [
      "League naming rights across all season communications",
      "Premium branding at every round and the season finale",
      "Lead partner on School Golf & Girls' Development",
      "Hosting allocation for clients and staff",
      "Speaking slot at the season launch and awards",
    ],
    availability: "One partner per season",
  },
  {
    tier: "gold",
    label: "Gold Partner",
    headline: "Round and programme partnership",
    benefits: [
      "Presenting partner of a league round",
      "On-course and digital branding",
      "ESG programme association (tree planting, waste separation)",
      "Corporate team entry",
    ],
    availability: "Limited places",
  },
  {
    tier: "silver",
    label: "Silver Partner",
    headline: "Supporting partnership",
    benefits: [
      "Hole or prize sponsorship",
      "Logo on the partner board (once approved)",
      "Mentions across GCL media channels",
    ],
    availability: "Open",
  },
];
