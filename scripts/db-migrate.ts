/**
 * Applies db/migrations/*.sql in order, once each (tracked in _migrations).
 * Usage: npm run db:migrate   (reads DATABASE_URL_UNPOOLED or DATABASE_URL from .env.local)
 */
import { Pool } from "@neondatabase/serverless";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const url = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL is not set. Run `npx neon env pull` or add it to .env.local.");
  process.exit(1);
}

const dir = join(process.cwd(), "db", "migrations");

async function main() {
  const pool = new Pool({ connectionString: url });
  const client = await pool.connect();
  try {
    await client.query(`create table if not exists _migrations (name text primary key, applied_at timestamptz not null default now())`);
    const done = new Set((await client.query<{ name: string }>("select name from _migrations")).rows.map((r) => r.name));
    const files = readdirSync(dir).filter((f) => f.endsWith(".sql")).sort();
    for (const file of files) {
      if (done.has(file)) {
        console.log(`✓ ${file} (already applied)`);
        continue;
      }
      const sql = readFileSync(join(dir, file), "utf8");
      await client.query("begin");
      try {
        await client.query(sql);
        await client.query("insert into _migrations (name) values ($1)", [file]);
        await client.query("commit");
        console.log(`✓ ${file} applied`);
      } catch (err) {
        await client.query("rollback");
        throw new Error(`${file} failed: ${(err as Error).message}`);
      }
    }
  } finally {
    client.release();
    await pool.end();
  }
}

main().catch((err) => {
  console.error(err instanceof Error ? err.stack ?? err.message : err);
  process.exitCode = 1; // let stdio flush (Windows pipes drop output on process.exit)
});
