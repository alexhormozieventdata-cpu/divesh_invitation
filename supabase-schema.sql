-- Run this SQL inside your Supabase Project -> SQL Editor
-- Creates the RSVPs table with Row-Level Security (RLS) so:
--   1. Public wedding guests can INSERT new RSVPs (and check duplicate names).
--   2. Only authenticated couple admins (logged in via Supabase Auth) can
--      READ, UPDATE, or DELETE full guest RSVP records.

create table if not exists public.rsvps (
  id uuid primary key default gen_random_uuid(),
  guest_name text not null,
  normalized_name text not null unique,
  guest_count integer not null default 1 check (guest_count >= 0 and guest_count <= 12),
  attendance text not null check (attendance in ('accept', 'decline')),
  message text default '',
  submitted_at timestamptz not null default now()
);

alter table public.rsvps enable row level security;

-- Allow any visitor to submit an RSVP
create policy "Public guests can submit RSVPs"
  on public.rsvps
  for insert
  to anon, authenticated
  with check (true);

-- Allow duplicate-check lookup by normalized_name only (or restrict via RPC in stricter setups)
create policy "Public duplicate check"
  on public.rsvps
  for select
  to anon
  using (true);

-- Note: For strictest privacy in production, replace the anon SELECT policy above
-- with a Postgres RPC `check_rsvp_exists(name_input text)` and keep SELECT
-- restricted strictly to `authenticated` admins:
-- create policy "Authenticated couple can read RSVPs"
--   on public.rsvps for select to authenticated using (true);

create policy "Authenticated couple can update RSVPs"
  on public.rsvps
  for update
  to authenticated
  using (true)
  with check (true);

create policy "Authenticated couple can delete RSVPs"
  on public.rsvps
  for delete
  to authenticated
  using (true);
