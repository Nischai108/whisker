-- Whisker Community & Newsletter Optional Supabase Schema
-- Run this in your Supabase SQL Editor if you want live cloud sync.

create table if not exists public.whisker_posts (
  id text primary key,
  author text not null,
  handle text not null,
  breed_tag text not null default 'Domestic Cat',
  caption text not null,
  image_url text not null,
  likes integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.whisker_comments (
  id text primary key,
  post_id text not null references public.whisker_posts(id) on delete cascade,
  author text not null,
  body text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.whisker_newsletter (
  id bigint generated always as identity primary key,
  email text not null unique,
  created_at timestamptz not null default now()
);

alter table public.whisker_posts enable row level security;
alter table public.whisker_comments enable row level security;
alter table public.whisker_newsletter enable row level security;

create policy "Public read posts" on public.whisker_posts for select using (true);
create policy "Public insert posts" on public.whisker_posts for insert with check (true);
create policy "Public update likes" on public.whisker_posts for update using (true);

create policy "Public read comments" on public.whisker_comments for select using (true);
create policy "Public insert comments" on public.whisker_comments for insert with check (true);

create policy "Public subscribe newsletter" on public.whisker_newsletter for insert with check (true);
