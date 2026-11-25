-- ==============================================================================
-- LENOR ACADEMY - SUPABASE BACKEND SCHEMA & RLS SETUP
-- Run this script in your Supabase SQL Editor (https://supabase.com/dashboard/project/_/sql)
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

-- 2. EVENTS & WORKSHOPS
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

-- 3. PAST EVENTS & CAMPUS LIFE GALLERY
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

-- 4. SUCCESS STORIES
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

-- 5. PLACEMENT POSTERS (Flyers & Announcements)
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

-- ==============================================================================
-- ENABLE ROW LEVEL SECURITY (RLS)
-- ==============================================================================
ALTER TABLE public.placed_students ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.past_events_gallery ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.success_stories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.placement_posters ENABLE ROW LEVEL SECURITY;

-- PUBLIC READ ACCESS (Drop existing first to allow clean re-runs)
DROP POLICY IF EXISTS "Public read placed_students" ON public.placed_students;
CREATE POLICY "Public read placed_students" ON public.placed_students FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public read events" ON public.events;
CREATE POLICY "Public read events" ON public.events FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public read past_events_gallery" ON public.past_events_gallery;
CREATE POLICY "Public read past_events_gallery" ON public.past_events_gallery FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public read success_stories" ON public.success_stories;
CREATE POLICY "Public read success_stories" ON public.success_stories FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public read placement_posters" ON public.placement_posters;
CREATE POLICY "Public read placement_posters" ON public.placement_posters FOR SELECT USING (true);

-- AUTHENTICATED ADMIN FULL ACCESS (Admins can insert, update, delete)
DROP POLICY IF EXISTS "Admin write placed_students" ON public.placed_students;
CREATE POLICY "Admin write placed_students" ON public.placed_students FOR ALL USING (auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Admin write events" ON public.events;
CREATE POLICY "Admin write events" ON public.events FOR ALL USING (auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Admin write past_events_gallery" ON public.past_events_gallery;
CREATE POLICY "Admin write past_events_gallery" ON public.past_events_gallery FOR ALL USING (auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Admin write success_stories" ON public.success_stories;
CREATE POLICY "Admin write success_stories" ON public.success_stories FOR ALL USING (auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Admin write placement_posters" ON public.placement_posters;
CREATE POLICY "Admin write placement_posters" ON public.placement_posters FOR ALL USING (auth.role() = 'authenticated');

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
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "Public read academy-media" ON storage.objects;
CREATE POLICY "Public read academy-media" 
ON storage.objects FOR SELECT 
USING (bucket_id = 'academy-media');

DROP POLICY IF EXISTS "Admin upload academy-media" ON storage.objects;
CREATE POLICY "Admin upload academy-media" 
ON storage.objects FOR INSERT 
WITH CHECK (bucket_id = 'academy-media' AND auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Admin update academy-media" ON storage.objects;
CREATE POLICY "Admin update academy-media" 
ON storage.objects FOR UPDATE 
USING (bucket_id = 'academy-media' AND auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Admin delete academy-media" ON storage.objects;
CREATE POLICY "Admin delete academy-media" 
ON storage.objects FOR DELETE 
USING (bucket_id = 'academy-media' AND auth.role() = 'authenticated');
