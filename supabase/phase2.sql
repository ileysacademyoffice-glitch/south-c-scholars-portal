-- Phase 2: consent enforcement, alt text, enquiry spam protection.
-- Run once in the Supabase SQL Editor (after the earlier setup SQL).

-- 1. New Content columns
alter table public."Content" add column if not exists consent_id text;
alter table public."Content" add column if not exists alt_text text;

-- 2. Is this consent record valid for the website right now?
create or replace function public.consent_ok(cid text)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public."MediaConsent" m
    where m.id = cid
      and coalesce(m.withdrawn, false) = false
      and coalesce(m.written_form_received, false) = true
      and coalesce(m.website, false) = true
  );
$$;

-- 3. The public can only see published items; anything that identifies a learner also needs valid consent
drop policy if exists "content public read published" on public."Content";
create policy "content public read published" on public."Content"
  for select to anon, authenticated
  using (
    status = 'published'
    and (coalesce(identifies_learner, false) = false or public.consent_ok(consent_id))
  );

-- 4. Block publishing a learner item without valid consent
create or replace function public.content_publish_guard()
returns trigger
language plpgsql
as $$
begin
  if new.status = 'published' and coalesce(new.identifies_learner, false) and not public.consent_ok(new.consent_id) then
    raise exception 'consent_required: link a valid, non-withdrawn website consent record before publishing';
  end if;
  return new;
end;
$$;
drop trigger if exists content_publish_guard on public."Content";
create trigger content_publish_guard before insert or update on public."Content"
  for each row execute function public.content_publish_guard();

-- 5. Withdrawing consent automatically unpublishes everything linked to it
create or replace function public.consent_withdrawal_unpublish()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if coalesce(new.withdrawn, false) or not coalesce(new.website, false) then
    update public."Content" set status = 'draft' where consent_id = new.id and status = 'published';
  end if;
  return new;
end;
$$;
drop trigger if exists consent_withdrawal_unpublish on public."MediaConsent";
create trigger consent_withdrawal_unpublish after update on public."MediaConsent"
  for each row execute function public.consent_withdrawal_unpublish();

-- 6. Enquiry spam protection: max 3 per phone per hour, and a global ceiling
create or replace function public.enquiry_rate_limit()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if (select count(*) from public."Enquiry" where phone = new.phone and created_date > now() - interval '1 hour') >= 3 then
    raise exception 'too_many_enquiries';
  end if;
  if (select count(*) from public."Enquiry" where created_date > now() - interval '1 hour') >= 100 then
    raise exception 'too_many_enquiries';
  end if;
  return new;
end;
$$;
drop trigger if exists enquiry_rate_limit on public."Enquiry";
create trigger enquiry_rate_limit before insert on public."Enquiry"
  for each row execute function public.enquiry_rate_limit();
