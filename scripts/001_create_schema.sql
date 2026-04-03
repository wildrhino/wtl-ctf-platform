-- Lancer Flux CTF Platform Database Schema

-- Profiles table (extends auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null,
  avatar_url text,
  role text default 'user' check (role in ('user', 'admin')),
  total_score integer default 0,
  challenges_solved integer default 0,
  rank integer,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Categories for challenges
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text unique not null,
  icon text,
  description text,
  created_at timestamp with time zone default now()
);

-- Challenges table
create table if not exists public.challenges (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  category_id uuid references public.categories(id) on delete set null,
  difficulty text not null check (difficulty in ('easy', 'medium', 'hard', 'insane')),
  points integer not null,
  flag text not null,
  hint text,
  hint_cost integer default 0,
  is_active boolean default true,
  solve_count integer default 0,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Submissions table
create table if not exists public.submissions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  challenge_id uuid not null references public.challenges(id) on delete cascade,
  submitted_flag text not null,
  is_correct boolean not null,
  points_awarded integer default 0,
  created_at timestamp with time zone default now()
);

-- Solved challenges (for tracking which challenges a user has completed)
create table if not exists public.solved_challenges (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  challenge_id uuid not null references public.challenges(id) on delete cascade,
  solved_at timestamp with time zone default now(),
  points_earned integer not null,
  hint_used boolean default false,
  unique(user_id, challenge_id)
);

-- Hints used tracking
create table if not exists public.hints_used (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  challenge_id uuid not null references public.challenges(id) on delete cascade,
  used_at timestamp with time zone default now(),
  unique(user_id, challenge_id)
);

-- Enable RLS on all tables
alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.challenges enable row level security;
alter table public.submissions enable row level security;
alter table public.solved_challenges enable row level security;
alter table public.hints_used enable row level security;

-- RLS Policies for profiles
create policy "profiles_select_all" on public.profiles for select using (true);
create policy "profiles_insert_own" on public.profiles for insert with check (auth.uid() = id);
create policy "profiles_update_own" on public.profiles for update using (auth.uid() = id);

-- RLS Policies for categories (public read, admin write)
create policy "categories_select_all" on public.categories for select using (true);
create policy "categories_insert_admin" on public.categories for insert with check (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);
create policy "categories_update_admin" on public.categories for update using (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);
create policy "categories_delete_admin" on public.categories for delete using (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);

-- RLS Policies for challenges (public read active, admin full access)
create policy "challenges_select_active" on public.challenges for select using (
  is_active = true or exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);
create policy "challenges_insert_admin" on public.challenges for insert with check (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);
create policy "challenges_update_admin" on public.challenges for update using (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);
create policy "challenges_delete_admin" on public.challenges for delete using (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);

-- RLS Policies for submissions
create policy "submissions_select_own" on public.submissions for select using (auth.uid() = user_id);
create policy "submissions_insert_own" on public.submissions for insert with check (auth.uid() = user_id);
create policy "submissions_select_admin" on public.submissions for select using (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);

-- RLS Policies for solved_challenges
create policy "solved_select_all" on public.solved_challenges for select using (true);
create policy "solved_insert_own" on public.solved_challenges for insert with check (auth.uid() = user_id);

-- RLS Policies for hints_used
create policy "hints_select_own" on public.hints_used for select using (auth.uid() = user_id);
create policy "hints_insert_own" on public.hints_used for insert with check (auth.uid() = user_id);

-- Create indexes for performance
create index if not exists idx_profiles_total_score on public.profiles(total_score desc);
create index if not exists idx_challenges_category on public.challenges(category_id);
create index if not exists idx_submissions_user on public.submissions(user_id);
create index if not exists idx_submissions_challenge on public.submissions(challenge_id);
create index if not exists idx_solved_user on public.solved_challenges(user_id);
create index if not exists idx_solved_challenge on public.solved_challenges(challenge_id);
