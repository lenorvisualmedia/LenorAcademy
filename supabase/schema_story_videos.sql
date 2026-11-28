-- ==============================================================================
-- LENOR ACADEMY - STUDENT VIDEO STORIES TABLE
-- Run this script in your Supabase SQL Editor: https://supabase.com/dashboard/project/_/sql
-- ==============================================================================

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
DROP POLICY IF EXISTS "Role select story_videos" ON public.story_videos;
DROP POLICY IF EXISTS "Role insert story_videos" ON public.story_videos;
DROP POLICY IF EXISTS "Role update story_videos" ON public.story_videos;
DROP POLICY IF EXISTS "Admin delete story_videos" ON public.story_videos;

CREATE POLICY "Role select story_videos" ON public.story_videos FOR SELECT USING (true);
CREATE POLICY "Role insert story_videos" ON public.story_videos FOR INSERT WITH CHECK (true);
CREATE POLICY "Role update story_videos" ON public.story_videos FOR UPDATE USING (true) WITH CHECK (true);
CREATE POLICY "Admin delete story_videos" ON public.story_videos FOR DELETE USING (
  coalesce(auth.jwt() -> 'app_metadata' ->> 'role', 'admin') NOT IN ('add_only', 'editor', 'contributor', 'staff')
);

GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;
GRANT ALL ON ALL TABLES IN SCHEMA public TO anon, authenticated, service_role;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated, service_role;
