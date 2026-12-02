# Golf Corporate League (GCL) Uganda: web app

**Where Business Meets the Fairway · Sport. Business. Impact.**

Next.js 16 (App Router) + TypeScript + Tailwind CSS v4, backed by **Neon** (Lakebase Postgres + Neon Auth) on the free plan. It also runs on built-in seed data with no database (`DATA_PROVIDER=mock`), and can later point at a Laravel Cloud API without touching any page code.

---

## Quick start

```bash
cd gcl-web
npm install
cp .env.example .env.local   # DATA_PROVIDER=mock works with zero setup
npm run dev                  # http://localhost:3000
```

- Public site: `/`
- Admin dashboard: `/admin` (sign-in required when Neon Auth is configured, otherwise open in **demo mode**)

Scripts: `npm run dev` · `npm run build` · `npm start` · `npm run typecheck` · `npm run db:migrate` · `npm run db:seed`

---

## Sitemap (10 routes)

| Route | Contents |
|---|---|
| `/` | Hero with **Join the League** / **Become a Partner**, league at a glance, upcoming tournaments (TBA fallback), partner strip (**confirmed sponsors only**), School Golf & ESG highlights, news & gallery preview |
| `/about` | Vision, mission, strategic pillars, 3-year roadmap (**labelled Planned**), leadership (pending roles hidden unless toggled) |
| `/the-league` | Concept, 16 teams / squads of up to 6 / 4 per event, Stableford · Four-Ball Better Ball · Texas Scramble, rules, FAQs |
| `/tournaments` and `/tournaments/[slug]` | Fixtures, venue/course blocks, registration interest, past-event round summary cards |
| `/standings` | Season filter, last-updated date, team & individual rankings |
| `/sponsors` | Title / Gold / Silver tiers (**no pricing**), approved partners only, prospectus request form → partnerships |
| `/school-golf` | Targets (6 schools, 120 learners, ≥50% girls, **labelled Target**), mentoring, equipment, impact stories |
| `/esg` | Tree planting, waste-separation bins, baseline / mid-term / end-line evaluation |
| `/media` and `/media/[slug]` | News, press releases, galleries, downloadable media kit |
| `/contact` | Corporate team interest, sponsor enquiry and general contact forms (`?form=team|sponsor|general`) |

Also: `/privacy`, `/terms` (draft templates), plus admin at `/admin`, `/admin/tournaments`, `/admin/standings`, `/admin/content`, `/admin/submissions`.

---

## Architecture

```
src/
  app/
    (site)/…              public pages (shared header/footer layout)
    admin/(panel)/…       dashboard pages (auth-gated layout)
    admin/login           sign-in (Neon Auth: email + password + emailed code)
    admin/actions.ts      server actions: CMS status, standings save
    api/auth/[...path]    Neon Auth proxy (Better Auth endpoints)
    api/forms             POST: validation, spam checks, private storage
    api/admin/submissions/export   GET: CSV export (admins only)
  components/             brand/, layout/, ui/, league/, forms/, admin/
  lib/
    types.ts              domain types shared by every provider
    config/site.ts        brand, nav, contact routing, feature flags
    content/editorial.ts  static copy (vision, pillars, roadmap, rules, FAQs)
    data/seed/*           mock/seed data
    services/
      repository.ts       ← the ONE data interface pages depend on
      provider.ts         picks mock | neon | laravel from DATA_PROVIDER
      mock-repository.ts
      neon-repository.ts  SQL via @neondatabase/serverless (HTTP driver)
      laravel-repository.ts   (future Laravel Cloud adapter, endpoint list inside)
      queries.ts          publishing rules: confirmed sponsors, published posts, etc.
    db.ts                 server-only Postgres client
    auth/                 Neon Auth server/client + getAdminSession()
    forms/                shared zod schemas + rate limiter
  proxy.ts                Next 16 proxy: refreshes the Neon Auth session, guards /admin
db/migrations/*.sql       schema (applied by npm run db:migrate)
scripts/db-*.ts           migrate + seed scripts
neon.ts                   Neon infrastructure as code (auth: true)
references/               design references (Dribbble landing, dashboard target)
```

**Publishing rules are enforced in one place** (`lib/services/queries.ts`), so no page can show an unconfirmed sponsor, an unapproved logo, a pending leader or a draft post by mistake.

---

## Pre-launch mode (from 1 Dec 2026)

Per the management **Website Update Brief**, the public site shows only: Home, About the League, Our Impact, Official Launch, Partner With Us, Contact, and **Register Your Interest**.

- **Hidden (kept, not deleted):** `/the-league`, `/tournaments`, `/standings`, `/sponsors`, `/school-golf`, `/esg`, `/media`. Any URL under them (including direct links) shows the **Coming Soon** page with `X-Robots-Tag: noindex`, and they're left out of `sitemap.xml`.
- **Publish a page after approval:** remove it from `hiddenRoutes` in `src/lib/config/site.ts` **and** from the `matcher` in `src/proxy.ts`, then add it back to `mainNav` if needed.
- **Launch details** live in `launch` in `src/lib/config/site.ts`. Set `time` once the committee confirms it, and it appears everywhere.
- **Leadership** profiles: set `NEXT_PUBLIC_SHOW_LEADERSHIP=true` once approved.
- **CMS:** placeholder news and galleries were moved to **draft** in the database.
- **Forms:** one "Register Your Interest" form (`expression_of_interest`) → info@golfcorporateleague.com.

## Neon backend (free plan)

Project **gcl-uganda** (`aws-eu-central-1`, Frankfurt, the closest Neon region to Uganda) is already created and linked (`.neon`, git-ignored).

**Local setup on a new machine**
```bash
npm i -g neon          # Neon CLI, then sign in once: neon login
neon link              # pick org lukyamuzi → project gcl-uganda
neon env pull          # writes DATABASE_URL, NEON_AUTH_BASE_URL, … into .env.local
# add NEON_AUTH_COOKIE_SECRET (see .env.example) and DATA_PROVIDER=neon
npm run db:migrate     # create/upgrade tables (tracked, safe to re-run)
npm run db:seed        # load sample league content (upserts; --clear removes it)
```

**How data is protected.** The browser never connects to Postgres. Pages and API routes query through `src/lib/db.ts` on the server, so publishing rules (`queries.ts`) and admin checks always apply. `form_submissions` (personal data) is only read by authenticated admin routes.

**Admin sign-in (Neon Auth).** Email + password, no email codes. **Public sign-up is disabled** and Google sign-in is removed, so the only way to get an account is through an administrator:
- **Admin → Users**: add a team member (they get a temporary password to share privately), reset passwords, disable/enable, remove, and change your own password.
- Dashboard access requires the Better Auth **admin** role (set automatically for users added on the Users page).
- First administrator: `admin@golfcorporateleague.com`.
- CLI fallback if you're ever locked out: `neon neon-auth user set-role <user-id> --roles admin`.

Production notes:
- Auth emails send from **"Golf Corporate League" <admin@golfcorporateleague.com>** via Hostinger SMTP (`smtp.hostinger.com:465`). If the admin@ mailbox password changes, update it with `neon neon-auth config email-provider update --type standard …` and check with `neon neon-auth config email-provider test --recipient-email admin@golfcorporateleague.com`.
- When the domain is live: `neon neon-auth domain add https://golfcorporateleague.com`.

**Branches.** Create a database branch for risky work (`neon checkout dev --create`). It's an instant copy you can throw away.

## Deploy to Vercel

Import the repo, set **Root Directory = `gcl-web`**, and add the env vars: `DATA_PROVIDER=neon`, `DATABASE_URL`, `NEON_AUTH_BASE_URL`, `NEON_AUTH_COOKIE_SECRET` (a **new** value for production), `ADMIN_EMAILS`, the `*_EMAIL` routing addresses and `NEXT_PUBLIC_SITE_URL`. `vercel.json` pins functions to **fra1** (Frankfurt) so they run next to the database. **Live at https://golfcorporateleague.com** (Hostinger DNS: A `@` → 216.198.79.1, CNAME `www` → Vercel; `www` redirects to the apex). Leave the Hostinger MX/SPF records alone; they carry the info@/admin@ email.

## Move to Laravel Cloud later

Set `DATA_PROVIDER=laravel`, `LARAVEL_API_URL` and `LARAVEL_API_TOKEN`. Implement the endpoints listed at the top of `src/lib/services/laravel-repository.ts`, returning the shapes in `src/lib/types.ts` (Laravel API Resources make this easy). Pages, forms and admin need no changes. Reads fall back to seed data until each endpoint exists. Writes throw instead of silently succeeding.

---

## Forms & spam protection

- Shared **zod** schemas (`lib/forms/schemas.ts`) validate on the client for instant feedback and again on the server, which has the final say.
- **Honeypot** field plus a **minimum fill time** (3s). Bots get a fake success and nothing is stored.
- **Rate limit** of 5 per minute per IP. It's in-memory and per instance, so swap in Upstash/Redis or Laravel throttle for production.
- Routing: team → league office, sponsor/prospectus → partnerships, general → info (`*_EMAIL` env vars). Email notifications are a marked hook in `app/api/forms/route.ts`.

## Admin dashboard

- **Overview:** next round, submissions-per-day chart, fixtures list, host-course card, standings leader, CMS pipeline, latest submissions.
- **Content:** Draft → Review → Published → Archived board. Only published items appear publicly.
- **Standings:** inline table editing, **CSV import** with validation and preview, CSV export, save & publish (updates the "last updated" date).
- **Submissions:** filter by form, **CSV export** (formula-injection safe, Excel-friendly BOM).
- **Events** (`/admin/tournaments`): create, edit and delete events: name, season, round, date (empty = "To be announced"), tee time, venue, format, status, summary, registration link, web address and photo (picked from the media library). Round results are still entered in the Neon Console (`round_summaries`).
- **Media** (`/admin/media`): upload images (drag and drop or file picker, several at once), add descriptions for screen readers, copy links, delete. Uploads are re-encoded to WebP, capped at 2400px and stripped of metadata such as phone GPS location. An image used by an event can't be deleted until the event uses another photo.
  - Files live in the Neon Object Storage bucket `media` (declared in `neon.ts`, public read); rows in the `media` table (`db/migrations/0003_media_library.sql`).
  - Production needs `MEDIA_S3_ENDPOINT`, `MEDIA_S3_REGION`, `MEDIA_S3_ACCESS_KEY_ID`, `MEDIA_S3_SECRET_ACCESS_KEY` on Vercel (same values as the local `AWS_*` ones from `neon env pull`).

Lightweight by design: no shot-by-shot telemetry or live scoring in v1.

---

## Brand colours

The five guideline colours are the core tokens in `src/app/globals.css` (`forest`, `fairway`, `gold`, `ivory`, `charcoal`). Every other token is a tint or shade derived from them, and SVG artwork reads the same values from `src/components/brand/palette.ts`. Use `text-gold-700` for gold text on light backgrounds, because plain `gold` on white is only about 2.3:1 contrast. Red is used only for error states.

## Temporary stock photos (Unsplash)

Every stock photo is referenced from **one file**: `src/lib/content/images.ts` (each ID was checked to exist and to match its alt text).

- **Switch off instantly:** `NEXT_PUBLIC_USE_STOCK_IMAGES=false`. Every section falls back to the brand illustrations.
- **Replace with real GCL photos:** put files in `public/images/` and change the `src` values in that file.
- **Remove entirely:** delete the catalogue entries and the `images.unsplash.com` pattern in `next.config.ts`.

Photos are used under the [Unsplash License](https://unsplash.com/license) (free, attribution appreciated).

## Content checklist before launch

- [x] Official GCL crest in use (`public/brand/`, favicons and share image in `src/app/`). Regenerate with `node scripts/make-logo-assets.mjs` if the artwork changes
- [ ] Leadership titles and bios (`lib/data/seed/leadership.ts`, currently "Leadership Team")
- [ ] Venue par and yardage (currently "TBC"), plus confirmed fixture dates
- [ ] Replace sample 2026 results/standings (marked **Sample data**)
- [ ] Review all editorial copy, privacy policy and terms (legal review against Uganda's Data Protection and Privacy Act, 2019)
- [ ] Real photos: add `public/images/hero.jpg` and pass `photo="/images/hero.jpg"` to `<FairwayArt/>`
- [ ] Set the contact routing emails and social links (`lib/config/site.ts`)
- [ ] Toggle `NEXT_PUBLIC_SHOW_PENDING_ROLES=true` only when you want pending roles visible
