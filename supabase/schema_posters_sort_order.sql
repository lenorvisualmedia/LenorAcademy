-- Run this once in Supabase SQL Editor to store custom display order for placement flyers
ALTER TABLE public.placement_posters
ADD COLUMN IF NOT EXISTS sort_order INT DEFAULT 0;
