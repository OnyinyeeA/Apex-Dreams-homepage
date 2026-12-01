-- =========================================================
-- Apex Dreams Ltd — Supabase schema
-- Run this once in your Supabase project's SQL Editor
-- (Project -> SQL Editor -> New query -> paste -> Run).
-- =========================================================

create extension if not exists pgcrypto;

-- ---------------------------------------------------------
-- profiles — one row per auth user, holds their role
-- ---------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  role text not null default 'user' check (role in ('user', 'admin')),
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "profiles_select_own"
  on public.profiles for select
  using (auth.uid() = id);

grant select on public.profiles to authenticated;

-- Auto-create a profile (role = 'user') whenever someone signs up.
-- Admin accounts are never self-service — see README for how to
-- promote a user to 'admin' after creating them.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, role)
  values (new.id, new.email, 'user');
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------------------------------------------------------
-- is_admin() — security-definer helper.
-- Used inside RLS policies below. Runs with definer privileges
-- so it bypasses RLS on profiles itself, avoiding infinite
-- recursion (a plain "is this user an admin" subquery inside a
-- profiles RLS policy would otherwise call itself).
-- ---------------------------------------------------------
create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

grant execute on function public.is_admin() to authenticated;

-- ---------------------------------------------------------
-- products — the admin-managed catalog
-- status: draft (admin only) / coming_soon (Coming Soon page)
--         / published (Our Bitters page)
-- ---------------------------------------------------------
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  tagline text,
  description text,
  image_url text,
  abv text,
  volume text,
  status text not null default 'draft' check (status in ('draft', 'coming_soon', 'published')),
  display_order int not null default 0,
  created_at timestamptz not null default now()
);

alter table public.products enable row level security;

create policy "products_public_read"
  on public.products for select
  using (status in ('published', 'coming_soon'));

create policy "products_admin_all"
  on public.products for all
  using (public.is_admin())
  with check (public.is_admin());

-- RLS alone is not enough — Postgres also checks table grants.
grant select on public.products to anon, authenticated;
grant insert, update, delete on public.products to authenticated;

-- ---------------------------------------------------------
-- job_openings — the admin-managed careers list
-- ---------------------------------------------------------
create table if not exists public.job_openings (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  department text,
  location text,
  employment_type text,
  description text,
  requirements text,
  status text not null default 'open' check (status in ('open', 'closed')),
  created_at timestamptz not null default now()
);

alter table public.job_openings enable row level security;

create policy "jobs_public_read"
  on public.job_openings for select
  using (status = 'open');

create policy "jobs_admin_all"
  on public.job_openings for all
  using (public.is_admin())
  with check (public.is_admin());

grant select on public.job_openings to anon, authenticated;
grant insert, update, delete on public.job_openings to authenticated;

-- ---------------------------------------------------------
-- distributor_applications — submissions from the Contact page
-- Anyone can submit (insert); only admins can read them back.
-- ---------------------------------------------------------
create table if not exists public.distributor_applications (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  phone text not null,
  email text not null,
  business_name text not null,
  business_address text not null,
  state_lga text not null,
  business_type text not null,
  products_interested text[] not null default '{}',
  territory text not null,
  sells_competing_products text not null,
  competing_brands text,
  outlet_count text,
  reason text not null,
  additional_info text,
  created_at timestamptz not null default now()
);

alter table public.distributor_applications enable row level security;

create policy "applications_public_insert"
  on public.distributor_applications for insert
  with check (true);

create policy "applications_admin_select"
  on public.distributor_applications for select
  using (public.is_admin());

grant insert on public.distributor_applications to anon, authenticated;
grant select on public.distributor_applications to authenticated;

-- ---------------------------------------------------------
-- Done. Next step: create your admin account — see README.md
-- ("Setting up the admin account") — this schema alone does
-- not grant anyone admin access.
-- ---------------------------------------------------------
