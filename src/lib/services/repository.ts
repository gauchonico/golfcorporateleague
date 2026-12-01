import type {
  ContentStatus,
  FormSubmission,
  Gallery,
  IndividualStanding,
  Leader,
  Post,
  RoundSummary,
  Sponsor,
  SponsorTierInfo,
  StandingsMeta,
  TeamStanding,
  Tournament,
  Venue,
} from "@/lib/types";

export type NewSubmission = Omit<FormSubmission, "id" | "createdAt" | "status">;

/**
 * The single data boundary for the app. Pages and API routes depend on this
 * interface only, never on Neon or Laravel directly. Add a provider by
 * implementing it and registering it in ./provider.ts.
 */
export interface GclRepository {
  readonly provider: "mock" | "neon" | "laravel";

  getLeaders(): Promise<Leader[]>;

  getVenues(): Promise<Venue[]>;
  getTournaments(season?: string): Promise<Tournament[]>;
  getTournamentBySlug(slug: string): Promise<Tournament | null>;
  getRoundSummaries(tournamentId: string): Promise<RoundSummary[]>;

  getSeasons(): Promise<string[]>;
  getStandingsMeta(season: string): Promise<StandingsMeta | null>;
  getTeamStandings(season: string): Promise<TeamStanding[]>;
  getIndividualStandings(season: string): Promise<IndividualStanding[]>;

  getSponsors(): Promise<Sponsor[]>;
  getSponsorTiers(): Promise<SponsorTierInfo[]>;

  /** All posts regardless of status. Public pages filter via ./queries.ts */
  getPosts(): Promise<Post[]>;
  getGalleries(): Promise<Gallery[]>;

  createSubmission(input: NewSubmission): Promise<{ id: string }>;
  listSubmissions(): Promise<FormSubmission[]>;

  // Admin writes (callers must check admin auth first)
  updatePostStatus(id: string, status: ContentStatus): Promise<void>;
  /** Replace a season's team standings (admin table edit or CSV import). */
  replaceTeamStandings(
    season: string,
    rows: Omit<TeamStanding, "id" | "season">[],
    source: "admin" | "csv"
  ): Promise<void>;
}
