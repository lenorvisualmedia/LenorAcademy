-- ==============================================================================
-- LENOR ACADEMY - ADD-ONLY / EDITOR ROLE & NO-DELETE RLS POLICIES
-- Run this in Supabase SQL Editor: https://supabase.com/dashboard/project/_/sql
-- ==============================================================================

-- 1) MARK A USER AS ADD-ONLY (Replace the email below with your staff user's email)
--    First create the user in: Supabase Dashboard -> Authentication -> Users -> Add user
--    Then run this UPDATE (or set app_metadata = {"role": "add_only"} on the user):
--
-- UPDATE auth.users
-- SET raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role": "add_only"}'::jsonb
-- WHERE email = 'staff@lenoracademy.com';

-- 2) ENFORCE NO-DELETE RLS POLICIES ON ALL 11 CONTENT TABLES
--    Users with app_metadata.role IN ('add_only', 'editor', 'contributor', 'staff')
--    can SELECT, INSERT, and UPDATE, but CANNOT DELETE any row.
DO $$
DECLARE
  t TEXT;
  tables TEXT[] := ARRAY[
    'placed_students',
    'programs',
    'faculty_mentors',
    'events',
    'success_stories',
    'blog_posts',
    'campaigns',
    'job_openings',
    'past_events_gallery',
    'placement_posters',
    'equipments',
    'faqs',
    'story_videos'
  ];
BEGIN
  FOREACH t IN ARRAY tables LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY;', t);
    EXECUTE format('DROP POLICY IF EXISTS "Allow all %s" ON public.%I;', t, t);
    EXECUTE format('DROP POLICY IF EXISTS "Public read %s" ON public.%I;', t, t);
    EXECUTE format('DROP POLICY IF EXISTS "Admin write %s" ON public.%I;', t, t);
    EXECUTE format('DROP POLICY IF EXISTS "Role select %s" ON public.%I;', t, t);
    EXECUTE format('DROP POLICY IF EXISTS "Role insert %s" ON public.%I;', t, t);
    EXECUTE format('DROP POLICY IF EXISTS "Role update %s" ON public.%I;', t, t);
    EXECUTE format('DROP POLICY IF EXISTS "Admin delete %s" ON public.%I;', t, t);

    EXECUTE format('CREATE POLICY "Role select %s" ON public.%I FOR SELECT USING (true);', t, t);
    EXECUTE format('CREATE POLICY "Role insert %s" ON public.%I FOR INSERT WITH CHECK (true);', t, t);
    EXECUTE format('CREATE POLICY "Role update %s" ON public.%I FOR UPDATE USING (true) WITH CHECK (true);', t, t);
    EXECUTE format(
      'CREATE POLICY "Admin delete %s" ON public.%I FOR DELETE USING (coalesce(auth.jwt() -> ''app_metadata'' ->> ''role'', ''admin'') NOT IN (''add_only'', ''editor'', ''contributor'', ''staff''));',
      t, t
    );
  END LOOP;
END $$;

-- 3) BLOCK STORAGE DELETE FOR ADD-ONLY USERS (keep upload/read working)
DROP POLICY IF EXISTS "Allow all delete academy-media" ON storage.objects;
CREATE POLICY "Allow all delete academy-media"
ON storage.objects FOR DELETE
USING (
  bucket_id = 'academy-media'
  AND coalesce(auth.jwt() -> 'app_metadata' ->> 'role', 'admin') NOT IN ('add_only', 'editor', 'contributor', 'staff')
);
