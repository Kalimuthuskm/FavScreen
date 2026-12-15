-- FavScreen database schema.
-- Run once in the Supabase dashboard: SQL Editor -> New query -> paste -> Run.

create table if not exists public.titles (
  id          uuid primary key default gen_random_uuid(),
  kind        text not null check (kind in ('movie', 'anime', 'web_series')),
  title       text not null check (length(trim(title)) > 0),
  year        int check (year between 1870 and 2100),
  genre       text,
  description text,
  poster_url  text,
  created_by  uuid references auth.users(id) on delete set null default auth.uid(),
  updated_by  uuid references auth.users(id) on delete set null default auth.uid(),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create index if not exists titles_kind_idx on public.titles (kind, created_at desc);

create table if not exists public.favorites (
  user_id    uuid not null references auth.users(id) on delete cascade default auth.uid(),
  title_id   uuid not null references public.titles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, title_id)
);

-- Keep updated_at / updated_by current on every edit.
create or replace function public.touch_title()
returns trigger language plpgsql as $$
begin
  new.updated_at := now();
  new.updated_by := auth.uid();
  return new;
end $$;

drop trigger if exists titles_touch on public.titles;
create trigger titles_touch before update on public.titles
  for each row execute function public.touch_title();

-- Row Level Security
alter table public.titles    enable row level security;
alter table public.favorites enable row level security;

drop policy if exists "titles readable by everyone" on public.titles;
create policy "titles readable by everyone" on public.titles
  for select using (true);

drop policy if exists "titles insert by users" on public.titles;
create policy "titles insert by users" on public.titles
  for insert to authenticated with check (true);

drop policy if exists "titles update by users" on public.titles;
create policy "titles update by users" on public.titles
  for update to authenticated using (true) with check (true);

drop policy if exists "titles delete by users" on public.titles;
create policy "titles delete by users" on public.titles
  for delete to authenticated using (true);

drop policy if exists "favorites owner read" on public.favorites;
create policy "favorites owner read" on public.favorites
  for select to authenticated using (user_id = auth.uid());

drop policy if exists "favorites owner insert" on public.favorites;
create policy "favorites owner insert" on public.favorites
  for insert to authenticated with check (user_id = auth.uid());

drop policy if exists "favorites owner delete" on public.favorites;
create policy "favorites owner delete" on public.favorites
  for delete to authenticated using (user_id = auth.uid());
