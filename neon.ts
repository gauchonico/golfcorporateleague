import { defineConfig } from "@neon/config/v1";

/**
 * Neon infrastructure for GCL Uganda.
 * - Lakebase Postgres (always on): league data, CMS, form submissions
 * - auth: Managed Better Auth, used for /admin sign-in (email one-time codes)
 * Apply with: npx neon deploy
 */
export default defineConfig({
  auth: true,
});
