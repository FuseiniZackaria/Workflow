-- Streams Medic and Supply: database schema, Row Level Security and storage.
-- Run once in Supabase -> SQL Editor. Safe to re-run.

create extension if not exists pgcrypto;

-- ---------- International-expansion readiness ----------
create table if not exists countries (
  code text primary key,            -- ISO 3166-1 alpha-2, e.g. 'GH'
  name text not null,
  currency_code text not null,      -- ISO 4217, e.g. 'GHS'
  phone_prefix text,
  regulatory_notes text,            -- local regulatory requirements
  active boolean not null default false
);
insert into countries (code, name, currency_code, phone_prefix, active)
values ('GH', 'Ghana', 'GHS', '+233', true) on conflict (code) do nothing;

-- ---------- Staff profiles & roles ----------
create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role text not null check (role in ('admin','editor'))
);

create or replace function is_staff() returns boolean language sql stable security definer set search_path = public as
$$ select exists (select 1 from profiles where id = auth.uid()) $$;
create or replace function is_admin() returns boolean language sql stable security definer set search_path = public as
$$ select exists (select 1 from profiles where id = auth.uid() and role = 'admin') $$;

-- ---------- Content ----------
create table if not exists site_settings (id text primary key, data jsonb not null default '{}'::jsonb);

create table if not exists categories (
  id text primary key default gen_random_uuid()::text,
  division text not null check (division in ('drugstores','poultry')),
  name text not null,
  country_code text not null default 'GH' references countries(code)
);

create table if not exists products (
  id text primary key default gen_random_uuid()::text,
  division text not null check (division in ('drugstores','poultry')),
  category text not null default '',
  name text not null,
  description text not null default '',
  image_url text not null default '',
  availability text not null default 'on_request' check (availability in ('available','limited','out_of_stock','on_request')),
  published boolean not null default true,
  country_code text not null default 'GH' references countries(code),
  sort_order int not null default 0
);

create table if not exists branches (
  id text primary key default gen_random_uuid()::text,
  name text not null,
  address text not null,
  phone text not null default '',
  hours text not null default '',
  services text[] not null default '{}',
  image_url text not null default '',
  map_query text not null default '',
  latitude double precision,
  longitude double precision,
  is_placeholder boolean not null default false,
  published boolean not null default true,
  country_code text not null default 'GH' references countries(code),
  sort_order int not null default 0
);

create table if not exists gallery (
  id text primary key default gen_random_uuid()::text,
  category text not null default 'General',
  caption text not null default '',
  media_type text not null default 'image' check (media_type in ('image','video')),
  url text not null,
  poster_url text not null default '',
  published boolean not null default true,
  sort_order int not null default 0
);

create table if not exists enquiries (
  id text primary key default gen_random_uuid()::text,
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 2 and 120),
  email text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' and char_length(email) <= 200),
  phone text not null default '' check (char_length(phone) <= 40),
  organisation text not null default '' check (char_length(organisation) <= 160),
  interest text not null,
  division text not null check (division in ('drugstores','poultry','general')),
  message text not null check (char_length(message) between 10 and 4000),
  status text not null default 'new' check (status in ('new','in_progress','resolved','closed')),
  notes text not null default ''
);

-- ---------- Row Level Security ----------
alter table countries     enable row level security;
alter table profiles      enable row level security;
alter table site_settings enable row level security;
alter table categories    enable row level security;
alter table products      enable row level security;
alter table branches      enable row level security;
alter table gallery       enable row level security;
alter table enquiries     enable row level security;

-- Public (anonymous) read of published content
create policy "public read countries"  on countries     for select using (active or is_staff());
create policy "public read settings"   on site_settings  for select using (true);
create policy "public read categories" on categories     for select using (true);
create policy "public read products"   on products       for select using (published or is_staff());
create policy "public read branches"   on branches       for select using (published or is_staff());
create policy "public read gallery"    on gallery        for select using (published or is_staff());

-- Staff (admin + editor) manage content
create policy "staff write settings"   on site_settings  for all using (is_staff()) with check (is_staff());
create policy "staff write categories" on categories     for all using (is_staff()) with check (is_staff());
create policy "staff write products"   on products       for all using (is_staff()) with check (is_staff());
create policy "staff write branches"   on branches       for all using (is_staff()) with check (is_staff());
create policy "staff write gallery"    on gallery        for all using (is_staff()) with check (is_staff());
create policy "admin manage countries" on countries      for all using (is_admin()) with check (is_admin());

-- Profiles: a user can read their own role; only admins manage roles
create policy "read own profile"  on profiles for select using (id = auth.uid() or is_admin());
create policy "admin manage profiles" on profiles for all using (is_admin()) with check (is_admin());

-- Enquiries: anyone may SUBMIT (insert only, new status only); only staff can read/update; only admins delete
create policy "anyone submits enquiry" on enquiries for insert to anon, authenticated
  with check (status = 'new' and notes = '');
create policy "staff read enquiries"   on enquiries for select using (is_staff());
create policy "staff update enquiries" on enquiries for update using (is_staff()) with check (is_staff());
create policy "admin delete enquiries" on enquiries for delete using (is_admin());

-- ---------- Seed (editable placeholders, no invented facts) ----------
insert into categories (id, division, name) values
  ('cat-1','drugstores','Pharmaceuticals'), ('cat-2','drugstores','Medical consumables'), ('cat-3','drugstores','Medical equipment'),
  ('cat-4','poultry','Dressed chicken'), ('cat-5','poultry','Eggs'), ('cat-6','poultry','Poultry feed')
on conflict (id) do nothing;

insert into branches (id, name, address, hours, services, is_placeholder, sort_order) values
  ('branch-1','[Branch name – to be added]','[Branch address – to be added]','[Opening hours – to be added]', array['[Services – to be added]'], true, 1)
on conflict (id) do nothing;

-- ---------- Storage (public-read image bucket, staff-only writes) ----------
insert into storage.buckets (id, name, public) values ('media','media', true) on conflict (id) do nothing;
create policy "public read media"  on storage.objects for select using (bucket_id = 'media');
create policy "staff upload media" on storage.objects for insert with check (bucket_id = 'media' and is_staff());
create policy "staff update media" on storage.objects for update using (bucket_id = 'media' and is_staff());
create policy "staff delete media" on storage.objects for delete using (bucket_id = 'media' and is_staff());

-- ---------- After creating your first user (Authentication -> Users) run: ----------
-- insert into profiles (id, role) select id, 'admin' from auth.users where email = 'YOUR_EMAIL';
