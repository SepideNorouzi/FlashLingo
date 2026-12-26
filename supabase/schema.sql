-- FlashLingo account-mode schema for Supabase.
-- Run this once in the Supabase SQL editor for a new project.

create extension if not exists pgcrypto;

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 60),
  created_at timestamptz not null default now()
);

create table if not exists public.flashcards (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  word text not null check (char_length(word) between 1 and 200),
  pronunciation text not null default '',
  meaning text not null check (char_length(meaning) between 1 and 1000),
  learned boolean not null default false,
  mistake boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists projects_user_id_idx
  on public.projects(user_id);
create index if not exists flashcards_project_id_idx
  on public.flashcards(project_id);

alter table public.projects enable row level security;
alter table public.flashcards enable row level security;

drop policy if exists "Users manage their projects" on public.projects;
create policy "Users manage their projects"
  on public.projects
  for all
  to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

drop policy if exists "Users manage cards in their projects" on public.flashcards;
create policy "Users manage cards in their projects"
  on public.flashcards
  for all
  to authenticated
  using (
    exists (
      select 1
      from public.projects
      where projects.id = flashcards.project_id
        and projects.user_id = auth.uid()
    )
  )
  with check (
    exists (
      select 1
      from public.projects
      where projects.id = flashcards.project_id
        and projects.user_id = auth.uid()
    )
  );

grant select, insert, update, delete on public.projects to authenticated;
grant select, insert, update, delete on public.flashcards to authenticated;
