-- Run this once in Supabase SQL Editor to fix:
-- "permission denied for table ..." / code 42501
-- (RLS policies alone are not enough — roles need GRANTs)

grant usage on schema public to anon, authenticated, service_role;

grant select on table public.categories to anon, authenticated;
grant select on table public.subcategories to anon, authenticated;
grant select on table public.products to anon, authenticated;
grant select on table public.job_postings to anon, authenticated;
grant select on table public.dealers to anon, authenticated;
grant select on table public.site_settings to anon, authenticated;

grant insert on table public.contact_inquiries to anon, authenticated;
grant insert on table public.career_applications to anon, authenticated;
grant insert on table public.dealer_applications to anon, authenticated;
grant insert on table public.service_requests to anon, authenticated;

grant select, insert, update, delete on table public.categories to authenticated;
grant select, insert, update, delete on table public.subcategories to authenticated;
grant select, insert, update, delete on table public.products to authenticated;
grant select, insert, update, delete on table public.contact_inquiries to authenticated;
grant select, insert, update, delete on table public.job_postings to authenticated;
grant select, insert, update, delete on table public.career_applications to authenticated;
grant select, insert, update, delete on table public.dealers to authenticated;
grant select, insert, update, delete on table public.dealer_applications to authenticated;
grant select, insert, update, delete on table public.service_requests to authenticated;
grant select, update on table public.site_settings to authenticated;

grant all on all tables in schema public to service_role;
grant all on all sequences in schema public to service_role;
