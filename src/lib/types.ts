/**
 * Domain types shared by every data provider (mock, Neon, Laravel).
 * Keep these framework-agnostic so a Laravel API can return the same shapes.
 */

export type ContentStatus = "draft" | "review" | "published" | "archived";

export type Leader = {
  id: string;
  name: string;
  /** null while the title is being confirmed — UI shows "Leadership Team" */
  role: string | null;
  /** pending = appointment not yet confirmed; hidden unless SHOW_PENDING_ROLES */
  status: "confirmed" | "pending";
  bio: string | null;
  photoUrl: string | null;
  order: number;
};

export type Venue = {
  id: string;
  slug: string;
  name: string;
  location: string;
  holes: number;
  par: number | null;
  lengthYards: number | null;
  description: string;
  facilities: string[];
  mapUrl: string | null;
};

export type CompetitionFormat = "Stableford" | "Four-Ball Better Ball" | "Texas Scramble";

export type TournamentStatus = "upcoming" | "registration_open" | "completed" | "postponed";

export type Tournament = {
  id: string;
  slug: string;
  name: string;
  season: string;
  round: number;
  /** ISO date; null = "To be announced" */
  date: string | null;
  teeTime: string | null;
  venueId: string | null;
  format: CompetitionFormat;
  status: TournamentStatus;
  summary: string;
  registrationUrl: string | null;
  /** Event photo (e.g. Neon Object Storage URL). null → stock fallback / illustration */
  imageUrl: string | null;
  /** Description of the event photo for screen readers (falls back to the event name) */
  imageAlt?: string | null;
  isSample: boolean;
};

/** Editable fields of an event (admin create/update). */
export type TournamentInput = Omit<Tournament, "id" | "isSample">;

/** An image uploaded through the admin media library. */
export type MediaItem = {
  id: string;
  storageKey: string;
  url: string;
  filename: string;
  alt: string;
  contentType: string;
  sizeBytes: number;
  width: number | null;
  height: number | null;
  uploadedBy: string | null;
  createdAt: string;
};

/** Clean round summary — deliberately NOT shot-by-shot telemetry. */
export type RoundSummary = {
  id: string;
  tournamentId: string;
  teamName: string;
  points: number;
  position: number;
  bestPlayer: string | null;
  bestPlayerPoints: number | null;
  notes: string | null;
};

export type TeamStanding = {
  id: string;
  season: string;
  position: number;
  teamName: string;
  company: string | null;
  played: number;
  points: number;
  bestFinish: number | null;
  movement: number; // +2 up, -1 down, 0 same
};

export type IndividualStanding = {
  id: string;
  season: string;
  position: number;
  playerName: string;
  teamName: string;
  rounds: number;
  stablefordPoints: number;
  handicap: number | null;
  /** Best single-round Stableford score this season */
  bestRound: number | null;
  /** Rounded avatar. Stock portraits in demo mode. */
  photoUrl: string | null;
};

export type StandingsMeta = {
  season: string;
  lastUpdated: string; // ISO
  source: "admin" | "csv" | "sample";
};

export type SponsorTier = "title" | "gold" | "silver";

export type Sponsor = {
  id: string;
  name: string;
  tier: SponsorTier;
  /** Only "confirmed" sponsors appear publicly */
  status: "confirmed" | "in_discussion";
  /** Logos are shown only after written approval */
  logoApproved: boolean;
  logoUrl: string | null;
  website: string | null;
};

export type SponsorTierInfo = {
  tier: SponsorTier;
  label: string;
  headline: string;
  benefits: string[];
  availability: string;
};

export type Post = {
  id: string;
  slug: string;
  type: "news" | "press_release";
  title: string;
  excerpt: string;
  body: string;
  publishedAt: string | null;
  status: ContentStatus;
  author: string;
  coverTone: "forest" | "fairway" | "gold";
  updatedAt: string;
};

export type Gallery = {
  id: string;
  slug: string;
  title: string;
  date: string;
  photoCount: number;
  coverTone: "forest" | "fairway" | "gold";
  status: ContentStatus;
};

export type ImpactStory = {
  id: string;
  title: string;
  quote: string;
  attribution: string;
  programme: "school_golf" | "girls_development" | "esg";
  imageUrl: string | null;
  isSample: boolean;
};

export type ProgrammeTarget = {
  label: string;
  value: string;
  detail: string;
};

export type EsgInitiative = {
  id: string;
  title: string;
  description: string;
  metricLabel: string;
  target: string;
  icon: "tree" | "recycle" | "chart" | "droplet";
};

export type EvaluationPhase = {
  phase: "Baseline" | "Mid-term" | "End-line";
  timing: string;
  focus: string[];
  status: "planned" | "in_progress" | "complete";
};

export type FormType =
  | "expression_of_interest"
  | "team_interest"
  | "sponsor_enquiry"
  | "general_contact"
  | "prospectus_request"
  | "newsletter";

export type FormSubmission = {
  id: string;
  type: FormType;
  name: string;
  email: string;
  phone: string | null;
  organisation: string | null;
  message: string | null;
  payload: Record<string, unknown>;
  routedTo: string;
  status: "new" | "contacted" | "closed";
  createdAt: string;
};
