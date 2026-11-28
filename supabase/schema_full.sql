-- ==============================================================================
-- LENOR ACADEMY - COMPLETE CONSOLIDATED BACKEND SCHEMA (ALL 10 SECTIONS + STORAGE)
-- Run this in your Supabase SQL Editor: https://supabase.com/dashboard/project/_/sql
-- ==============================================================================

-- 1. PLACED STUDENTS (Holographic Card Profiles)
CREATE TABLE IF NOT EXISTS public.placed_students (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  "role" TEXT NOT NULL,
  company TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('Photography', 'Videography', 'Editing', 'Design')),
  location TEXT NOT NULL DEFAULT 'Kerala, India',
  batch TEXT NOT NULL,
  career_status TEXT DEFAULT 'Working Professional',
  instagram TEXT DEFAULT '',
  portfolio_url TEXT,
  portfolio_type TEXT DEFAULT 'instagram',
  drive_photo_id TEXT,
  drive_logo_id TEXT,
  avatar TEXT,
  quote TEXT,
  card_image TEXT NOT NULL,
  card_preset TEXT NOT NULL DEFAULT 'gold' CHECK (card_preset IN ('bursts', 'stars', 'shards', 'cosmos', 'rainbow', 'swirl', 'glitter', 'gold')),
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 2. ACADEMIC PROGRAMMES (Courses)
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

-- 3. FACULTY MENTORS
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

-- 4. EVENTS & WORKSHOPS
CREATE TABLE IF NOT EXISTS public.events (
  id TEXT PRIMARY KEY,
  brand TEXT,
  title TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('Workshops', 'Camps', 'Ceremonies', 'Open days')),
  date TEXT NOT NULL,
  time TEXT NOT NULL,
  venue TEXT NOT NULL,
  description TEXT NOT NULL,
  image TEXT,
  status TEXT NOT NULL DEFAULT 'Upcoming' CHECK (status IN ('Upcoming', 'Past')),
  registration_open BOOLEAN NOT NULL DEFAULT true,
  button_text TEXT DEFAULT 'Register Free',
  spots_left INT DEFAULT 30,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 5. SUCCESS STORIES
CREATE TABLE IF NOT EXISTS public.success_stories (
  id TEXT PRIMARY KEY,
  student_name TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('Photography', 'Videography', 'Video Editing', 'Design')),
  course TEXT NOT NULL,
  batch TEXT NOT NULL,
  quote TEXT NOT NULL,
  joined_year TEXT NOT NULL,
  learned_module TEXT NOT NULL,
  "current_role" TEXT NOT NULL,
  current_company TEXT NOT NULL,
  location TEXT NOT NULL DEFAULT 'Kerala, India',
  image TEXT NOT NULL,
  image_alt TEXT,
  detailed_story TEXT,
  instagram TEXT,
  image_position TEXT DEFAULT 'center 35%',
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 6. BLOG POSTS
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

-- 7. CAMPAIGNS & OUTREACH INITIATIVES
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

-- 8. JOB OPENINGS (CAREERS)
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

-- 9. PAST EVENTS & CAMPUS GALLERY
CREATE TABLE IF NOT EXISTS public.past_events_gallery (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  category_label TEXT NOT NULL DEFAULT 'Campus Event',
  image TEXT NOT NULL,
  caption TEXT,
  date_badge TEXT NOT NULL,
  aspect TEXT DEFAULT 'landscape' CHECK (aspect IN ('landscape', 'portrait', 'wide')),
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 10. PLACEMENT POSTERS (Flyers & Announcements)
CREATE TABLE IF NOT EXISTS public.placement_posters (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  "role" TEXT NOT NULL,
  company TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('All', 'Videography', 'Photography', 'Editing', 'Design', 'Faculty', 'Entrepreneur')),
  "type" TEXT NOT NULL DEFAULT 'Placed' CHECK ("type" IN ('Placed', 'Entrepreneur', 'Faculty')),
  location TEXT NOT NULL DEFAULT 'Kerala, India',
  is_gulf BOOLEAN NOT NULL DEFAULT false,
  poster_image TEXT NOT NULL,
  highlight TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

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

-- ==============================================================================
-- ENABLE ROW LEVEL SECURITY (RLS) & POLICIES
-- ==============================================================================
ALTER TABLE public.placed_students ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.programs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.faculty_mentors ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.success_stories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.campaigns ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.job_openings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.past_events_gallery ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.placement_posters ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.equipments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.faqs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.story_videos ENABLE ROW LEVEL SECURITY;

-- Drop previous policies cleanly
DROP POLICY IF EXISTS "Allow all placed_students" ON public.placed_students;
DROP POLICY IF EXISTS "Public read placed_students" ON public.placed_students;
DROP POLICY IF EXISTS "Admin write placed_students" ON public.placed_students;

DROP POLICY IF EXISTS "Allow all programs" ON public.programs;
DROP POLICY IF EXISTS "Public read programs" ON public.programs;
DROP POLICY IF EXISTS "Admin write programs" ON public.programs;

DROP POLICY IF EXISTS "Allow all faculty_mentors" ON public.faculty_mentors;
DROP POLICY IF EXISTS "Public read faculty_mentors" ON public.faculty_mentors;
DROP POLICY IF EXISTS "Admin write faculty_mentors" ON public.faculty_mentors;

DROP POLICY IF EXISTS "Allow all events" ON public.events;
DROP POLICY IF EXISTS "Public read events" ON public.events;
DROP POLICY IF EXISTS "Admin write events" ON public.events;

DROP POLICY IF EXISTS "Allow all success_stories" ON public.success_stories;
DROP POLICY IF EXISTS "Public read success_stories" ON public.success_stories;
DROP POLICY IF EXISTS "Admin write success_stories" ON public.success_stories;

DROP POLICY IF EXISTS "Allow all blog_posts" ON public.blog_posts;
DROP POLICY IF EXISTS "Public read blog_posts" ON public.blog_posts;
DROP POLICY IF EXISTS "Admin write blog_posts" ON public.blog_posts;

DROP POLICY IF EXISTS "Allow all campaigns" ON public.campaigns;
DROP POLICY IF EXISTS "Public read campaigns" ON public.campaigns;
DROP POLICY IF EXISTS "Admin write campaigns" ON public.campaigns;

DROP POLICY IF EXISTS "Allow all job_openings" ON public.job_openings;
DROP POLICY IF EXISTS "Public read job_openings" ON public.job_openings;
DROP POLICY IF EXISTS "Admin write job_openings" ON public.job_openings;

DROP POLICY IF EXISTS "Allow all past_events_gallery" ON public.past_events_gallery;
DROP POLICY IF EXISTS "Public read past_events_gallery" ON public.past_events_gallery;
DROP POLICY IF EXISTS "Admin write past_events_gallery" ON public.past_events_gallery;

DROP POLICY IF EXISTS "Allow all placement_posters" ON public.placement_posters;
DROP POLICY IF EXISTS "Public read placement_posters" ON public.placement_posters;
DROP POLICY IF EXISTS "Admin write placement_posters" ON public.placement_posters;

-- Create full-access policies so the Lenor Admin Control Center works seamlessly
CREATE POLICY "Allow all placed_students" ON public.placed_students FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all programs" ON public.programs FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all faculty_mentors" ON public.faculty_mentors FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all events" ON public.events FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all success_stories" ON public.success_stories FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all blog_posts" ON public.blog_posts FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all campaigns" ON public.campaigns FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all job_openings" ON public.job_openings FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all past_events_gallery" ON public.past_events_gallery FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all placement_posters" ON public.placement_posters FOR ALL USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "Allow all equipments" ON public.equipments;
CREATE POLICY "Allow all equipments" ON public.equipments FOR ALL USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "Allow all faqs" ON public.faqs;
CREATE POLICY "Allow all faqs" ON public.faqs FOR ALL USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "Allow all story_videos" ON public.story_videos;
CREATE POLICY "Allow all story_videos" ON public.story_videos FOR ALL USING (true) WITH CHECK (true);

-- ==============================================================================
-- TABLE PERMISSIONS & GRANTS
-- ==============================================================================
GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;
GRANT ALL ON ALL TABLES IN SCHEMA public TO anon, authenticated, service_role;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated, service_role;
GRANT ALL ON ALL ROUTINES IN SCHEMA public TO anon, authenticated, service_role;

ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON SEQUENCES TO anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON ROUTINES TO anon, authenticated, service_role;

-- ==============================================================================
-- STORAGE BUCKET FOR MEDIA UPLOADS
-- ==============================================================================
INSERT INTO storage.buckets (id, name, public)
VALUES ('academy-media', 'academy-media', true)
ON CONFLICT (id) DO UPDATE SET public = true;

DROP POLICY IF EXISTS "Allow public read academy-media" ON storage.objects;
CREATE POLICY "Allow public read academy-media" 
ON storage.objects FOR SELECT 
USING (bucket_id = 'academy-media');

DROP POLICY IF EXISTS "Allow all upload academy-media" ON storage.objects;
CREATE POLICY "Allow all upload academy-media" 
ON storage.objects FOR INSERT 
WITH CHECK (bucket_id = 'academy-media');

DROP POLICY IF EXISTS "Allow all update academy-media" ON storage.objects;
CREATE POLICY "Allow all update academy-media" 
ON storage.objects FOR UPDATE 
USING (bucket_id = 'academy-media');

DROP POLICY IF EXISTS "Allow all delete academy-media" ON storage.objects;
CREATE POLICY "Allow all delete academy-media" 
ON storage.objects FOR DELETE 
USING (bucket_id = 'academy-media');
