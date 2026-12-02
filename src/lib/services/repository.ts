import type {
  ContentStatus,
  FormSubmission,
  Gallery,
  IndividualStanding,
  Leader,
  MediaItem,
  Post,
  RoundSummary,
  Sponsor,
  SponsorTierInfo,
  StandingsMeta,
  TeamStanding,
  Tournament,
  TournamentInput,
  Venue,
} from "@/lib/types";

export type NewSubmission = Omit<FormSubmission, "id" | "createdAt" | "status">;
export type NewMedia = Omit<MediaItem, "id" | "createdAt">;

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

  // Events (admin)
  createTournament(input: TournamentInput): Promise<Tournament>;
  updateTournament(id: string, input: TournamentInput): Promise<Tournament>;
  deleteTournament(id: string): Promise<void>;

  // Media library (admin). Files live in object storage; these rows describe them.
  listMedia(): Promise<MediaItem[]>;
  getMedia(id: string): Promise<MediaItem | null>;
  createMedia(input: NewMedia): Promise<MediaItem>;
  updateMediaAlt(id: string, alt: string): Promise<void>;
  deleteMedia(id: string): Promise<void>;
  /** Events whose photo is this URL (so an image in use isn't deleted by accident). */
  findMediaUsage(url: string): Promise<{ label: string; href: string }[]>;
}
