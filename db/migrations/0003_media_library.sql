-- Media library: one row per image uploaded through /admin/media.
-- The file itself lives in the Neon Object Storage bucket `media` (see neon.ts);
-- `storage_key` is its key there and `url` its public address.

create table if not exists media (
  id text primary key default gen_random_uuid()::text,
  storage_key text unique not null,
  url text not null,
  filename text not null,
  alt text not null default '',
  content_type text not null,
  size_bytes int not null,
  width int,
  height int,
  uploaded_by text,
  created_at timestamptz not null default now()
);
create index if not exists media_created_idx on media (created_at desc);

-- Events can carry descriptive text for their photo (screen readers).
alter table tournaments add column if not exists image_alt text;
