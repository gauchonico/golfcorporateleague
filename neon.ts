import { defineConfig } from "@neon/config/v1";

/**
 * Neon infrastructure for GCL Uganda.
 * - Lakebase Postgres (always on): league data, CMS, form submissions
 * - auth: Managed Better Auth, used for /admin sign-in
 * - buckets.media: images uploaded through the admin media library. Public
 *   read (they appear on public pages); writes need the storage credential.
 * Apply with: npx neon deploy
 */
export default defineConfig({
  auth: true,
  buckets: {
    media: { access: "public_read" },
  },
});
