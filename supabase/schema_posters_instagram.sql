-- Run this once in Supabase SQL Editor to store Instagram handles on placement flyers
ALTER TABLE public.placement_posters
ADD COLUMN IF NOT EXISTS instagram TEXT;
