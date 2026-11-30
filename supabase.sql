create table if not exists responses (
  id bigint generated always as identity primary key,
  created_at timestamptz default now(),
  answers jsonb not null
);
-- Lock the table: only the server (service key) can read/write it.
alter table responses enable row level security;
