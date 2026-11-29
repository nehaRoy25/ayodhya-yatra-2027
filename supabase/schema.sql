-- Run this SQL in your Supabase Project -> SQL Editor
create table if not exists public.yatra_registrations (
  id text primary key,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  full_name text not null,
  whatsapp text not null,
  email text not null,
  city_country text not null,
  iskcon_center text not null default '',
  devotee_count integer not null default 1 check (devotee_count >= 1 and devotee_count <= 50),
  preferred_tier text not null default 'Flexible / Undecided',
  heard_from text not null default 'ISKCON News Article',
  notes text not null default '',
  status text not null default 'New' check (status in ('New', 'Contacted', 'Confirmed', 'Waitlist')),
  coordinator_notes text not null default ''
);

create index if not exists idx_yatra_registrations_created_at
  on public.yatra_registrations (created_at desc);

-- Automatically keep updated_at current on row updates
create or replace function public.set_yatra_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_yatra_registrations_updated_at on public.yatra_registrations;
create trigger trg_yatra_registrations_updated_at
before update on public.yatra_registrations
for each row execute function public.set_yatra_updated_at();

-- Grant table privileges for Supabase API roles
grant usage on schema public to anon, authenticated, service_role;
grant all on table public.yatra_registrations to service_role;
grant insert on table public.yatra_registrations to anon, authenticated;

-- Enable Row Level Security (server API uses Service Role key; anon key can insert if needed)
alter table public.yatra_registrations enable row level security;

drop policy if exists "Allow public registration insert" on public.yatra_registrations;
create policy "Allow public registration insert"
  on public.yatra_registrations
  for insert
  to anon, authenticated
  with check (true);

-- Enable Realtime so new registrations broadcast automatically
do $$
begin
  if not exists (
    select 1
    from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'yatra_registrations'
  ) then
    alter publication supabase_realtime add table public.yatra_registrations;
  end if;
end $$;
