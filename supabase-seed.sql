-- Run this in your Supabase SQL editor

create table if not exists courses (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  progress integer not null default 0 check (progress >= 0 and progress <= 100),
  icon_name text not null default 'BookOpen',
  created_at timestamptz default now()
);

-- Enable Row Level Security (recommended)
alter table courses enable row level security;

-- Allow public read (anon key can read)
create policy "Allow public read" on courses
  for select using (true);

-- Seed data
insert into courses (title, progress, icon_name) values
  ('Advanced React Patterns', 75, 'Code2'),
  ('System Design Fundamentals', 42, 'Layers'),
  ('TypeScript Mastery', 88, 'Terminal'),
  ('Database Architecture', 31, 'Database');
