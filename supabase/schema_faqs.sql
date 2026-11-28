-- ==============================================================================
-- LENOR ACADEMY - FAQs TABLE
-- Run this script in your Supabase SQL Editor: https://supabase.com/dashboard/project/_/sql
-- ==============================================================================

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
DROP POLICY IF EXISTS "Role select faqs" ON public.faqs;
DROP POLICY IF EXISTS "Role insert faqs" ON public.faqs;
DROP POLICY IF EXISTS "Role update faqs" ON public.faqs;
DROP POLICY IF EXISTS "Admin delete faqs" ON public.faqs;

CREATE POLICY "Role select faqs" ON public.faqs FOR SELECT USING (true);
CREATE POLICY "Role insert faqs" ON public.faqs FOR INSERT WITH CHECK (true);
CREATE POLICY "Role update faqs" ON public.faqs FOR UPDATE USING (true) WITH CHECK (true);
CREATE POLICY "Admin delete faqs" ON public.faqs FOR DELETE USING (
  coalesce(auth.jwt() -> 'app_metadata' ->> 'role', 'admin') NOT IN ('add_only', 'editor', 'contributor', 'staff')
);

GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;
GRANT ALL ON ALL TABLES IN SCHEMA public TO anon, authenticated, service_role;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated, service_role;
