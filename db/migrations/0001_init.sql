-- ════════════════════════════════════════════════════════════════
-- GCL Uganda: initial schema (Lakebase Postgres on Neon)
-- Apply with:  npm run db:migrate
--
-- Access model: the browser never talks to Postgres. All reads and writes go
-- through Next.js server code (route handlers / server actions), which
-- enforces publishing rules (src/lib/services/queries.ts) and admin auth
-- (src/lib/auth). Users and sessions live in the `neon_auth` schema, which
-- Neon Auth manages. Don't create tables there.
-- ════════════════════════════════════════════════════════════════

create table if not exists leaders (
  id text primary key default gen_random_uuid()::text,
  name text not null,
  role text,
  status text not null default 'confirmed' check (status in ('confirmed', 'pending')),
  bio text,
  photo_url text,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists venues (
  id text primary key default gen_random_uuid()::text,
  slug text unique not null,
  name text not null,
  location text not null,
  holes int not null default 18,
  par int,
  length_yards int,
  description text,
  facilities text[] not null default '{}',
  map_url text
);

create table if not exists tournaments (
  id text primary key default gen_random_uuid()::text,
  slug text unique not null,
  name text not null,
  season text not null,
  round int not null,
  event_date date,
  tee_time text,
  venue_id text references venues(id) on delete set null,
  format text not null check (format in ('Stableford', 'Four-Ball Better Ball', 'Texas Scramble')),
  status text not null default 'upcoming' check (status in ('upcoming', 'registration_open', 'completed', 'postponed')),
  summary text,
  registration_url text,
  image_url text,
  is_sample boolean not null default false,
  unique (season, round)
);

create table if not exists round_summaries (
  id text primary key default gen_random_uuid()::text,
  tournament_id text not null references tournaments(id) on delete cascade,
  team_name text not null,
  points numeric not null,
  position int not null,
  best_player text,
  best_player_points numeric,
  notes text
);
create index if not exists round_summaries_tournament_idx on round_summaries (tournament_id, position);

create table if not exists team_standings (
  id text primary key default gen_random_uuid()::text,
  season text not null,
  position int not null,
  team_name text not null,
  company text,
  played int not null default 0,
  points numeric not null default 0,
  best_finish int,
  movement int not null default 0
);
create index if not exists team_standings_season_idx on team_standings (season, position);

create table if not exists individual_standings (
  id text primary key default gen_random_uuid()::text,
  season text not null,
  position int not null,
  player_name text not null,
  team_name text not null,
  rounds int not null default 0,
  stableford_points numeric not null default 0,
  handicap numeric,
  best_round numeric,
  photo_url text
);
create index if not exists individual_standings_season_idx on individual_standings (season, position);

create table if not exists standings_meta (
  season text primary key,
  last_updated timestamptz not null default now(),
  source text not null default 'admin' check (source in ('admin', 'csv', 'sample'))
);

create table if not exists sponsors (
  id text primary key default gen_random_uuid()::text,
  name text not null,
  tier text not null check (tier in ('title', 'gold', 'silver')),
  status text not null default 'in_discussion' check (status in ('confirmed', 'in_discussion')),
  logo_approved boolean not null default false,
  logo_url text,
  website text
);

create table if not exists posts (
  id text primary key default gen_random_uuid()::text,
  slug text unique not null,
  type text not null check (type in ('news', 'press_release')),
  title text not null,
  excerpt text,
  body text,
  status text not null default 'draft' check (status in ('draft', 'review', 'published', 'archived')),
  author text,
  cover_tone text default 'forest',
  published_at timestamptz,
  updated_at timestamptz not null default now()
);

create table if not exists galleries (
  id text primary key default gen_random_uuid()::text,
  slug text unique not null,
  title text not null,
  gallery_date date not null,
  photo_count int not null default 0,
  cover_tone text default 'fairway',
  status text not null default 'draft' check (status in ('draft', 'review', 'published', 'archived'))
);

-- Private: contains personal data. Only read by authenticated admin routes.
create table if not exists form_submissions (
  id text primary key default gen_random_uuid()::text,
  type text not null check (type in ('team_interest', 'sponsor_enquiry', 'general_contact', 'prospectus_request', 'newsletter')),
  name text not null,
  email text not null,
  phone text,
  organisation text,
  message text,
  payload jsonb not null default '{}',
  routed_to text not null,
  status text not null default 'new' check (status in ('new', 'contacted', 'closed')),
  created_at timestamptz not null default now()
);
create index if not exists form_submissions_created_idx on form_submissions (created_at desc);
-- One newsletter row per email address
create unique index if not exists form_submissions_newsletter_email_uq
  on form_submissions (lower(email)) where type = 'newsletter';
