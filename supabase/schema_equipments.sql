-- ==============================================================================
-- LENOR ACADEMY - EQUIPMENTS & GEAR INVENTORY TABLE
-- Run this script in your Supabase SQL Editor: https://supabase.com/dashboard/project/_/sql
-- ==============================================================================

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

GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;
GRANT ALL ON ALL TABLES IN SCHEMA public TO anon, authenticated, service_role;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated, service_role;
