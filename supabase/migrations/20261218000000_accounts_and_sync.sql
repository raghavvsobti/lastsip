-- LastSip accounts and sync. Run this once in the Supabase SQL editor (or with `supabase db push`).
-- Every table has row level security: a signed-in user reads and writes only their own rows.

create extension if not exists pgcrypto;

-- The whole app state of one user, as one JSON document.
create table if not exists public.user_state (
  user_id uuid primary key references auth.users (id) on delete cascade,
  state jsonb not null,
  schema_version int not null default 1,
  updated_at timestamptz not null default now(),
  device_id text
);

-- One row per signed-in user, for the dashboard and the CRM.
create table if not exists public.profiles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  email text,
  name text,
  created_at timestamptz not null default now()
);

-- WhatsApp community join requests. The owner reads this table in the Supabase dashboard (the CRM).
create table if not exists public.community_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  -- The id the app made on the phone. A request is saved once, however often the phone sends it.
  client_id text not null,
  name text not null,
  phone text not null,
  country text,
  group_choice text,
  start_week int,
  requested_at timestamptz not null,
  status text not null default 'requested',
  synced_at timestamptz,
  unique (user_id, client_id)
);

create index if not exists community_requests_status_idx on public.community_requests (status, requested_at desc);

alter table public.user_state enable row level security;
alter table public.profiles enable row level security;
alter table public.community_requests enable row level security;

-- user_state: own row only.
drop policy if exists "user_state select own" on public.user_state;
drop policy if exists "user_state insert own" on public.user_state;
drop policy if exists "user_state update own" on public.user_state;
drop policy if exists "user_state delete own" on public.user_state;
create policy "user_state select own" on public.user_state for select to authenticated using (user_id = (select auth.uid()));
create policy "user_state insert own" on public.user_state for insert to authenticated with check (user_id = (select auth.uid()));
create policy "user_state update own" on public.user_state for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy "user_state delete own" on public.user_state for delete to authenticated using (user_id = (select auth.uid()));

-- profiles: own row only.
drop policy if exists "profiles select own" on public.profiles;
drop policy if exists "profiles insert own" on public.profiles;
drop policy if exists "profiles update own" on public.profiles;
drop policy if exists "profiles delete own" on public.profiles;
create policy "profiles select own" on public.profiles for select to authenticated using (user_id = (select auth.uid()));
create policy "profiles insert own" on public.profiles for insert to authenticated with check (user_id = (select auth.uid()));
create policy "profiles update own" on public.profiles for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy "profiles delete own" on public.profiles for delete to authenticated using (user_id = (select auth.uid()));

-- community_requests: own rows only. The owner reads all rows in the dashboard, which bypasses these policies.
drop policy if exists "community_requests select own" on public.community_requests;
drop policy if exists "community_requests insert own" on public.community_requests;
drop policy if exists "community_requests update own" on public.community_requests;
drop policy if exists "community_requests delete own" on public.community_requests;
create policy "community_requests select own" on public.community_requests for select to authenticated using (user_id = (select auth.uid()));
create policy "community_requests insert own" on public.community_requests for insert to authenticated with check (user_id = (select auth.uid()));
create policy "community_requests update own" on public.community_requests for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy "community_requests delete own" on public.community_requests for delete to authenticated using (user_id = (select auth.uid()));

-- Signed-out visitors (anon) get nothing.
revoke all on public.user_state, public.profiles, public.community_requests from anon;
grant select, insert, update, delete on public.user_state, public.profiles, public.community_requests to authenticated;

-- Deletes the caller's rows and the caller's account. App stores require an in-app way to do this.
create or replace function public.delete_my_account()
returns void
language plpgsql
security definer
set search_path = public, auth
as $$
declare
  uid uuid := auth.uid();
begin
  if uid is null then
    raise exception 'not signed in' using errcode = '28000';
  end if;
  delete from public.community_requests where user_id = uid;
  delete from public.user_state where user_id = uid;
  delete from public.profiles where user_id = uid;
  delete from auth.users where id = uid;
end;
$$;

revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
