-- ==============================================================================
-- LENOR ACADEMY - STUDENT ENROLMENT APPLICATIONS TABLE
-- Run this script in your Supabase SQL Editor: https://supabase.com/dashboard/project/_/sql
-- ==============================================================================

CREATE TABLE IF NOT EXISTS public.enrolments (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT DEFAULT '',
  program_id TEXT NOT NULL,
  program_name TEXT NOT NULL,
  campus TEXT NOT NULL DEFAULT 'makkaraparamba',
  need_hostel BOOLEAN NOT NULL DEFAULT false,
  need_emi BOOLEAN NOT NULL DEFAULT false,
  status TEXT NOT NULL DEFAULT 'new',
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

ALTER TABLE public.enrolments ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow insert enrolments" ON public.enrolments;
DROP POLICY IF EXISTS "Role select enrolments" ON public.enrolments;
DROP POLICY IF EXISTS "Role update enrolments" ON public.enrolments;
DROP POLICY IF EXISTS "Admin delete enrolments" ON public.enrolments;

CREATE POLICY "Allow insert enrolments" ON public.enrolments FOR INSERT WITH CHECK (true);
CREATE POLICY "Role select enrolments" ON public.enrolments FOR SELECT USING (true);
CREATE POLICY "Role update enrolments" ON public.enrolments FOR UPDATE USING (true) WITH CHECK (true);
CREATE POLICY "Admin delete enrolments" ON public.enrolments FOR DELETE USING (
  coalesce(auth.jwt() -> 'app_metadata' ->> 'role', 'admin') NOT IN ('add_only', 'editor', 'contributor', 'staff')
);

GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;
GRANT ALL ON ALL TABLES IN SCHEMA public TO anon, authenticated, service_role;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated, service_role;
