import { stockPortrait } from "@/lib/content/images";
import type { IndividualStanding, StandingsMeta, TeamStanding } from "@/lib/types";
import { derivedTeamStandings2026 } from "./league";

/**
 * SAMPLE standings. Team standings are derived from the 2026 sample rounds
 * (see league.ts). Individual players are fictional. Portraits are Unsplash
 * stock photos used for layout only. Never attach them to real people.
 */
export const teamStandings: TeamStanding[] = [...derivedTeamStandings2026];

// [name, team, Stableford points (3 individual rounds), best round, handicap, Unsplash portrait id]
const players: [string, string, number, number, number, string][] = [
  ["A. Namuli", "Kitante Kingfishers", 118, 42, 12.4, "1531123897727-8f129e1688ce"],
  ["J. Okello", "Nile Strikers", 115, 41, 9.1, "1522529599102-193c0d76b5b6"],
  ["R. Ssempa", "Equator Aces", 112, 40, 14.0, "1531384441138-2736e62e0919"],
  ["S. Kato", "Rwenzori Rangers", 109, 39, 11.2, "1566492031773-4f4e44671857"],
  ["P. Atim", "Entebbe Eagles", 107, 38, 16.5, "1611432579699-484f7990b127"],
  ["B. Tumusiime", "Kitante Kingfishers", 105, 38, 8.7, "1506277886164-e25aa3f4ef7f"],
  ["M. Akello", "Victoria Blades", 104, 37, 18.0, "1573497019940-1c28c88b4f3e"],
  ["D. Mugisha", "Crane Club", 102, 37, 10.8, "1595211877493-41a4e5f236b3"],
  ["H. Nansubuga", "Pearl Drivers", 100, 36, 20.3, "1607746882042-944635dfe10e"],
  ["E. Mukasa", "Nile Strikers", 98, 35, 13.5, "1618077360395-f3068be8e001"],
  ["T. Wasswa", "Mabira Mavericks", 96, 35, 15.6, "1615813967515-e1838c1c5116"],
  ["L. Achieng", "Sipi Swingers", 94, 34, 22.1, "1548142813-c348350df52b"],
];

export const individualStandings: IndividualStanding[] = players.map(
  ([playerName, teamName, stablefordPoints, bestRound, handicap, photoId], i) => ({
    id: `is-2026-${i + 1}`,
    season: "2026",
    position: i + 1,
    playerName,
    teamName,
    rounds: 3,
    stablefordPoints,
    handicap,
    bestRound,
    photoUrl: stockPortrait(photoId),
  })
);

export const standingsMeta: StandingsMeta[] = [
  { season: "2027", lastUpdated: "2026-11-28T09:00:00Z", source: "admin" },
  { season: "2026", lastUpdated: "2026-11-15T16:30:00Z", source: "sample" },
];
