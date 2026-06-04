create extension if not exists "pgcrypto";

create table if not exists public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  name text not null,
  email text not null unique,
  created_at timestamptz not null default now()
);

create table if not exists public.subjects (
  id text primary key,
  name text not null,
  description text not null
);

create table if not exists public.topics (
  id text primary key,
  subject_id text not null references public.subjects(id) on delete cascade,
  title text not null,
  content text not null,
  notes text,
  formulas text,
  shortcuts text
);

create table if not exists public.user_topic_progress (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.users(id) on delete cascade,
  topic_id text not null,
  completed boolean not null default false,
  revision_required boolean not null default false,
  bookmarked boolean not null default false,
  completed_at timestamptz,
  revision_completed_at timestamptz,
  reading_progress integer not null default 0 check (reading_progress between 0 and 100),
  notes text,
  updated_at timestamptz not null default now(),
  unique (user_id, topic_id)
);

create table if not exists public.practice_questions (
  id text primary key,
  topic_id text not null,
  question text not null,
  option_a text not null,
  option_b text not null,
  option_c text not null,
  option_d text not null,
  correct_answer text not null,
  explanation text not null
);

create table if not exists public.user_question_attempts (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.users(id) on delete cascade,
  question_id text not null,
  selected_answer text not null,
  is_correct boolean not null default false,
  attempted_at timestamptz not null default now()
);

create index if not exists idx_topics_subject_id on public.topics(subject_id);
create index if not exists idx_topic_progress_user on public.user_topic_progress(user_id);
create index if not exists idx_topic_progress_topic on public.user_topic_progress(topic_id);
create index if not exists idx_attempts_user on public.user_question_attempts(user_id);
create index if not exists idx_attempts_question on public.user_question_attempts(question_id);

alter table public.users enable row level security;
alter table public.subjects enable row level security;
alter table public.topics enable row level security;
alter table public.user_topic_progress enable row level security;
alter table public.practice_questions enable row level security;
alter table public.user_question_attempts enable row level security;

create policy "Users can read own profile"
on public.users
for select
using (auth.uid() = id);

create policy "Users can update own profile"
on public.users
for update
using (auth.uid() = id);

create policy "Authenticated users can read subjects"
on public.subjects
for select
using (auth.role() = 'authenticated');

create policy "Authenticated users can read topics"
on public.topics
for select
using (auth.role() = 'authenticated');

create policy "Authenticated users can read practice questions"
on public.practice_questions
for select
using (auth.role() = 'authenticated');

create policy "Users can read own progress"
on public.user_topic_progress
for select
using (auth.uid() = user_id);

create policy "Users can insert own progress"
on public.user_topic_progress
for insert
with check (auth.uid() = user_id);

create policy "Users can update own progress"
on public.user_topic_progress
for update
using (auth.uid() = user_id);

create policy "Users can read own attempts"
on public.user_question_attempts
for select
using (auth.uid() = user_id);

create policy "Users can insert own attempts"
on public.user_question_attempts
for insert
with check (auth.uid() = user_id);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.users (id, name, email, created_at)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'name', split_part(new.email, '@', 1)),
    new.email,
    now()
  )
  on conflict (id) do update
  set name = excluded.name,
      email = excluded.email;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute procedure public.handle_new_user();
