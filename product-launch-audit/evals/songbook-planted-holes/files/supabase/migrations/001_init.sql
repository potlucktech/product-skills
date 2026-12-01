create table songs (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id),
  title text,
  lyrics text,
  romanized text,
  created_at timestamptz default now()
);
create table profiles (
  id uuid primary key references auth.users(id),
  display_name text
);
alter table profiles enable row level security;
create policy "own profile" on profiles for all using (auth.uid() = id);
