# LearnOS — Student Dashboard

A futuristic, animated learning dashboard built with Next.js App Router, Supabase, Tailwind CSS, and Framer Motion.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Database**: Supabase (PostgreSQL)
- **Styling**: Tailwind CSS + CSS custom properties
- **Animations**: Framer Motion
- **Icons**: Lucide React

## Architecture

### Server / Client Component Split

- **`CoursesSection`** — Server Component. Fetches `courses` data directly from Supabase using `@supabase/supabase-js` server-side. No API route needed; data arrives at the HTML level with zero client JS overhead.
- **`CoursesGrid`** — Client Component (`"use client"`). Wraps the server-fetched data in Framer Motion's `motion.div` with staggered entrance animations. Separation keeps animation logic client-side while data fetching stays server-side.
- **`BentoGrid`** — Client Component. Wraps the whole layout in staggered animations. Contains a `<Suspense>` boundary around `CoursesSection` that shows `CourseCardSkeleton` loaders with a pulsing CSS animation while Supabase data resolves.
- All other tiles (`HeroTile`, `ActivityTile`, `StatsTile`, `UpcomingTile`) are Client Components for interactivity and animation.

### Animation Strategy

- All animations use `transform` and `opacity` only — no `width`, `height`, or positional properties that trigger layout recalculation.
- Spring physics (`type: "spring", stiffness: 300, damping: 20`) used throughout for natural feel.
- Sidebar uses `layoutId` for the active-state highlight, enabling Framer Motion's FLIP algorithm for zero-cost layout transitions.
- Staggered grid entrance via `staggerChildren` on a container variant.

### Zero Layout Shift

- Skeleton loaders match the exact dimensions of course cards, preventing CLS when data arrives.
- Hover scale (`1.015`) uses CSS `transform: scale()` exclusively.

## Supabase Setup

1. Create a free project at [supabase.com](https://supabase.com)
2. Run this SQL in the SQL editor:

```sql
create table courses (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  progress integer not null default 0,
  icon_name text not null default 'BookOpen',
  created_at timestamptz default now()
);

insert into courses (title, progress, icon_name) values
  ('Advanced React Patterns', 75, 'Code2'),
  ('System Design Fundamentals', 42, 'Layers'),
  ('TypeScript Mastery', 88, 'Terminal'),
  ('Database Architecture', 31, 'Database');
```

3. Copy your project URL and anon key from **Settings → API**
4. Create `.env.local` from `.env.example`

## Getting Started

```bash
npm install
cp .env.example .env.local
# fill in your Supabase credentials
npm run dev
```

## Deployment

Deploy on [Vercel](https://vercel.com). Add the two environment variables in the Vercel project settings — they are never committed to the repo.

## Challenges & Decisions

- **`contents` display on motion wrappers**: The `CoursesGrid` uses `className="contents"` so the motion container doesn't break the CSS grid layout while still enabling stagger animation.
- **Progress bar animation**: Used a `useEffect` + CSS transition instead of Framer Motion's `width` animation to avoid triggering layout recalculation on every frame.
- **Grain texture**: SVG `feTurbulence` filter encoded as a data URI, avoiding an extra network request.
