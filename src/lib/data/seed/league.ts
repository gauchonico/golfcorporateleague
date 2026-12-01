import type { CompetitionFormat, RoundSummary, TeamStanding, Tournament, TournamentStatus, Venue } from "@/lib/types";

/**
 * SAMPLE SEASON DATA. Fictional teams, dates and results that show how a full
 * league looks. Everything is flagged `isSample`. Load into Neon with `npm run db:seed`; replace via Admin.
 *
 * Standings are DERIVED from the round orderings below (not typed by hand), so
 * round results, league points, best finishes and movement always agree.
 */

export const venues: Venue[] = [
  {
    id: "ven-ugc",
    slug: "uganda-golf-club",
    name: "Uganda Golf Club",
    location: "Kitante, Kampala",
    holes: 18,
    par: null,
    lengthYards: null,
    description:
      "A parkland course in the heart of Kampala, a short drive from the central business district, which suits weekday corporate golf.",
    facilities: ["Clubhouse", "Driving range", "Practice green", "Parking"],
    mapUrl: null,
  },
  {
    id: "ven-entebbe",
    slug: "entebbe-golf-club",
    name: "Entebbe Club",
    location: "Entebbe",
    holes: 18,
    par: null,
    lengthYards: null,
    description:
      "A lakeside layout near the shores of Lake Victoria, with tree-lined fairways and an easy transfer from Entebbe International Airport.",
    facilities: ["Clubhouse", "Practice green", "Restaurant"],
    mapUrl: null,
  },
  {
    id: "ven-tbc",
    slug: "venue-to-be-confirmed",
    name: "Host course to be confirmed",
    location: "Uganda",
    holes: 18,
    par: null,
    lengthYards: null,
    description: "Further host courses will be announced as venue agreements are finalised.",
    facilities: [],
    mapUrl: null,
  },
];

/** The 16 fictional sample teams (index = team id used in round orders). */
export const teamNames = [
  "Kitante Kingfishers", // 0
  "Nile Strikers", // 1
  "Equator Aces", // 2
  "Entebbe Eagles", // 3
  "Rwenzori Rangers", // 4
  "Crane Club", // 5
  "Victoria Blades", // 6
  "Pearl Drivers", // 7
  "Mabira Mavericks", // 8
  "Murchison Falcons", // 9
  "Sipi Swingers", // 10
  "Bwindi Birdies", // 11
  "Elgon Albatross", // 12
  "Jinja Jets", // 13
  "Kidepo Hawks", // 14
  "Kampala Lions", // 15
];

/** League points by finishing position (1st → 16th). */
export const LEAGUE_POINTS = [20, 16, 14, 12, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 1, 1];

type Fixture = {
  round: number;
  name: string;
  date: string;
  venueId: string;
  format: CompetitionFormat;
  status: TournamentStatus;
  summary: string;
  /** Completed rounds only: team indices in finishing order */
  order?: number[];
  best?: [string, number];
};

const season2026: Fixture[] = [
  {
    round: 1, name: "Season Opener", date: "2026-03-14", venueId: "ven-ugc", format: "Stableford", status: "completed",
    summary: "The league's first round. Nile Strikers edged Kitante Kingfishers in calm morning conditions.",
    order: [1, 0, 2, 3, 5, 4, 7, 6, 8, 10, 9, 12, 11, 14, 13, 15], best: ["J. Okello", 41],
  },
  {
    round: 2, name: "Lakeside Four-Ball", date: "2026-05-16", venueId: "ven-entebbe", format: "Four-Ball Better Ball", status: "completed",
    summary: "Pairs play on the lakeside layout. Kitante Kingfishers' two pairs combined for the day's best total.",
    order: [0, 4, 1, 6, 2, 3, 8, 5, 7, 9, 11, 10, 13, 12, 15, 14], best: ["S. Kato", 44],
  },
  {
    round: 3, name: "Mid-Season Scramble", date: "2026-07-18", venueId: "ven-ugc", format: "Texas Scramble", status: "completed",
    summary: "Team scramble at Kitante. Equator Aces posted the lowest gross score of the season.",
    order: [2, 1, 0, 7, 3, 5, 4, 6, 10, 8, 9, 11, 12, 15, 13, 14],
  },
  {
    round: 4, name: "Entebbe Classic", date: "2026-09-19", venueId: "ven-entebbe", format: "Stableford", status: "completed",
    summary: "Kitante Kingfishers returned to the top with a dominant Stableford round led by A. Namuli.",
    order: [0, 2, 3, 1, 4, 6, 5, 8, 7, 9, 10, 12, 11, 13, 14, 15], best: ["A. Namuli", 42],
  },
  {
    round: 5, name: "Season Finale", date: "2026-11-14", venueId: "ven-ugc", format: "Stableford", status: "completed",
    summary: "The 2026 finale. Kitante Kingfishers won the round and the league title, with Nile Strikers runners-up.",
    order: [0, 1, 3, 2, 5, 4, 6, 7, 9, 8, 11, 10, 12, 14, 13, 15], best: ["R. Ssempa", 40],
  },
];

const season2027: Fixture[] = [
  {
    round: 1, name: "GCL Season Opener", date: "2027-02-20", venueId: "ven-ugc", format: "Stableford", status: "registration_open",
    summary: "The 2027 opening round. Teams field four players from their squad and play individual Stableford, with all four scores counting toward the team total.",
  },
  {
    round: 2, name: "Lakeside Four-Ball", date: "2027-04-17", venueId: "ven-entebbe", format: "Four-Ball Better Ball", status: "upcoming",
    summary: "Pairs from each team play their own ball, and the better score on each hole counts.",
  },
  {
    round: 3, name: "Mid-Season Scramble", date: "2027-06-19", venueId: "ven-tbc", format: "Texas Scramble", status: "upcoming",
    summary: "Team format: every player tees off, the team picks the best shot, and everyone plays from there.",
  },
  {
    round: 4, name: "Entebbe Classic", date: "2027-08-21", venueId: "ven-entebbe", format: "Stableford", status: "upcoming",
    summary: "The penultimate round of the season, played on the lakeside layout.",
  },
  {
    round: 5, name: "Season Finale", date: "2027-10-23", venueId: "ven-ugc", format: "Stableford", status: "upcoming",
    summary: "The final round of the season. League standings are confirmed afterwards and the season awards follow.",
  },
];

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

function toTournament(season: string, f: Fixture): Tournament {
  return {
    id: `t-${season}-${f.round}`,
    slug: `${season}-${slugify(f.name)}`,
    name: f.name,
    season,
    round: f.round,
    date: f.date,
    teeTime: "07:30",
    venueId: f.venueId,
    format: f.format,
    status: f.status,
    summary: f.summary,
    registrationUrl: f.status === "completed" ? null : "/contact?form=team",
    imageUrl: null,
    isSample: true,
  };
}

export const tournaments: Tournament[] = [
  ...season2027.map((f) => toTournament("2027", f)),
  ...season2026.map((f) => toTournament("2026", f)),
];

/** Plausible team scores for a finishing position, by format. */
function scoreFor(format: CompetitionFormat, pos: number): number {
  if (format === "Texas Scramble") return 59 + pos + (pos > 6 ? 1 : 0); // gross, lower is better
  if (format === "Four-Ball Better Ball") return 95 - pos * 2 - (pos % 2);
  return 147 - pos * 3 - (pos % 3); // Stableford, 4 players
}

export const roundSummaries: RoundSummary[] = season2026.flatMap((f) =>
  (f.order ?? []).slice(0, 8).map((teamIdx, i) => {
    const pos = i + 1;
    return {
      id: `t-2026-${f.round}-r${pos}`,
      tournamentId: `t-2026-${f.round}`,
      teamName: teamNames[teamIdx],
      points: scoreFor(f.format, pos),
      position: pos,
      bestPlayer: pos === 1 && f.best ? f.best[0] : null,
      bestPlayerPoints: pos === 1 && f.best ? f.best[1] : null,
      notes: f.format === "Texas Scramble" ? "Gross team score (lower is better)" : null,
    };
  })
);

/** Derive season standings from the round orders. */
function deriveStandings(season: string, fixtures: Fixture[]): TeamStanding[] {
  const played = fixtures.filter((f) => f.order);
  const totals = (upTo: number) =>
    teamNames.map((_, team) =>
      played.slice(0, upTo).reduce((sum, f) => sum + LEAGUE_POINTS[f.order!.indexOf(team)], 0)
    );
  const rank = (pts: number[]) =>
    pts.map((p, team) => ({ team, p })).sort((a, b) => b.p - a.p || a.team - b.team).map((x) => x.team);

  const now = totals(played.length);
  const before = totals(played.length - 1);
  const rankNow = rank(now);
  const rankBefore = rank(before);

  return rankNow.map((team, i) => ({
    id: `ts-${season}-${i + 1}`,
    season,
    position: i + 1,
    teamName: teamNames[team],
    company: null,
    played: played.length,
    points: now[team],
    bestFinish: Math.min(...played.map((f) => f.order!.indexOf(team) + 1)),
    movement: rankBefore.indexOf(team) - i,
  }));
}

export const derivedTeamStandings2026 = deriveStandings("2026", season2026);
