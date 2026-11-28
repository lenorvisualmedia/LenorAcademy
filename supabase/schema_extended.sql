-- ==============================================================================
-- LENOR ACADEMY - EXTENDED TABLES (PROGRAMMES, MENTORS, BLOGS, CAMPAIGNS, CAREERS)
-- Run this script in your Supabase SQL Editor: https://supabase.com/dashboard/project/_/sql
-- ==============================================================================

-- 6. PROGRAMMES (COURSES)
CREATE TABLE IF NOT EXISTS public.programs (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  duration TEXT NOT NULL,
  badge TEXT NOT NULL,
  modules_count TEXT NOT NULL,
  description TEXT NOT NULL,
  featured BOOLEAN NOT NULL DEFAULT false,
  price TEXT NOT NULL,
  installments TEXT,
  modules JSONB NOT NULL DEFAULT '[]'::jsonb,
  highlights JSONB NOT NULL DEFAULT '[]'::jsonb,
  category TEXT,
  track TEXT,
  certification TEXT,
  eligibility TEXT,
  batch_size TEXT,
  software_count TEXT,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 7. FACULTY MENTORS
CREATE TABLE IF NOT EXISTS public.faculty_mentors (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  designation TEXT NOT NULL,
  experience TEXT NOT NULL,
  badge TEXT NOT NULL,
  specialisations JSONB NOT NULL DEFAULT '[]'::jsonb,
  specialisation_text TEXT,
  tools JSONB NOT NULL DEFAULT '[]'::jsonb,
  quote TEXT NOT NULL,
  image TEXT NOT NULL,
  image_position TEXT DEFAULT 'center 30%',
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 8. BLOG POSTS
CREATE TABLE IF NOT EXISTS public.blog_posts (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('Photography', 'Videography', 'Editing', 'Design', 'Careers')),
  read_time TEXT NOT NULL,
  date TEXT NOT NULL,
  summary TEXT NOT NULL,
  author TEXT NOT NULL,
  author_role TEXT NOT NULL,
  image TEXT NOT NULL,
  image_alt TEXT,
  featured BOOLEAN NOT NULL DEFAULT false,
  content JSONB NOT NULL DEFAULT '[]'::jsonb,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 9. CAMPAIGNS & OUTREACH INITIATIVES
CREATE TABLE IF NOT EXISTS public.campaigns (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  date TEXT NOT NULL,
  badge TEXT,
  status TEXT NOT NULL DEFAULT 'Upcoming' CHECK (status IN ('Upcoming', 'Past')),
  button_text TEXT DEFAULT 'Learn More',
  image TEXT,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 10. JOB OPENINGS (CAREERS)
CREATE TABLE IF NOT EXISTS public.job_openings (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  craft TEXT NOT NULL,
  "type" TEXT NOT NULL,
  location TEXT NOT NULL,
  description TEXT NOT NULL,
  requirements JSONB NOT NULL DEFAULT '[]'::jsonb,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- ==============================================================================
-- ENABLE ROW LEVEL SECURITY (RLS) & POLICIES
-- ==============================================================================
ALTER TABLE public.programs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.faculty_mentors ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.campaigns ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.job_openings ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read programs" ON public.programs;
DROP POLICY IF EXISTS "Admin write programs" ON public.programs;
DROP POLICY IF EXISTS "Allow all programs" ON public.programs;
CREATE POLICY "Allow all programs" ON public.programs FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Public read faculty_mentors" ON public.faculty_mentors;
DROP POLICY IF EXISTS "Admin write faculty_mentors" ON public.faculty_mentors;
DROP POLICY IF EXISTS "Allow all faculty_mentors" ON public.faculty_mentors;
CREATE POLICY "Allow all faculty_mentors" ON public.faculty_mentors FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Public read blog_posts" ON public.blog_posts;
DROP POLICY IF EXISTS "Admin write blog_posts" ON public.blog_posts;
DROP POLICY IF EXISTS "Allow all blog_posts" ON public.blog_posts;
CREATE POLICY "Allow all blog_posts" ON public.blog_posts FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Public read campaigns" ON public.campaigns;
DROP POLICY IF EXISTS "Admin write campaigns" ON public.campaigns;
DROP POLICY IF EXISTS "Allow all campaigns" ON public.campaigns;
CREATE POLICY "Allow all campaigns" ON public.campaigns FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Public read job_openings" ON public.job_openings;
DROP POLICY IF EXISTS "Admin write job_openings" ON public.job_openings;
DROP POLICY IF EXISTS "Allow all job_openings" ON public.job_openings;
CREATE POLICY "Allow all job_openings" ON public.job_openings FOR ALL USING (true) WITH CHECK (true);

-- 11. EQUIPMENTS & GEAR INVENTORY
CREATE TABLE IF NOT EXISTS public.equipments (
  id TEXT PRIMARY KEY,
  section TEXT NOT NULL CHECK (section IN ('camera', 'lens', 'studio', 'product_lab')),
  name TEXT NOT NULL,
  brand TEXT NOT NULL DEFAULT '',
  model TEXT,
  category TEXT NOT NULL DEFAULT '',
  badge TEXT,
  quantity INT NOT NULL DEFAULT 1,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

ALTER TABLE public.equipments ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Allow all equipments" ON public.equipments;
CREATE POLICY "Allow all equipments" ON public.equipments FOR ALL USING (true) WITH CHECK (true);

-- 12. FAQs (FREQUENTLY ASKED QUESTIONS)
CREATE TABLE IF NOT EXISTS public.faqs (
  id TEXT PRIMARY KEY,
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'Courses & Eligibility',
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

ALTER TABLE public.faqs ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Allow all faqs" ON public.faqs;
CREATE POLICY "Allow all faqs" ON public.faqs FOR ALL USING (true) WITH CHECK (true);

-- 13. STUDENT VIDEO STORIES (REELS / TESTIMONIALS)
CREATE TABLE IF NOT EXISTS public.story_videos (
  id TEXT PRIMARY KEY,
  student_name TEXT NOT NULL,
  role_or_batch TEXT,
  description TEXT NOT NULL DEFAULT '',
  instagram_handle TEXT NOT NULL DEFAULT '',
  instagram_url TEXT,
  video_url TEXT NOT NULL,
  poster_url TEXT,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

ALTER TABLE public.story_videos ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Allow all story_videos" ON public.story_videos;
CREATE POLICY "Allow all story_videos" ON public.story_videos FOR ALL USING (true) WITH CHECK (true);

-- ==============================================================================
-- GRANTS & PERMISSIONS
-- ==============================================================================
GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;
GRANT ALL ON ALL TABLES IN SCHEMA public TO anon, authenticated, service_role;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated, service_role;

ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON SEQUENCES TO anon, authenticated, service_role;
