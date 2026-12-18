-- Phase 3: photo slots. Run once in the Supabase SQL Editor (after phase2.sql).
-- A published photo with a slot replaces the matching labelled illustration on the site.
alter table public."Content" add column if not exists slot text;
