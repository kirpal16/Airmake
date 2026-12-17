-- Run once on the existing Airmake Supabase project.
-- Do not re-run schema.sql on a live database.

create table if not exists public.site_settings (
  id smallint primary key default 1 check (id = 1),
  maintenance_mode boolean not null default false,
  updated_at timestamptz not null default now()
);

insert into public.site_settings (id, maintenance_mode)
values (1, false)
on conflict (id) do nothing;

grant select on table public.site_settings to anon, authenticated;
grant select, update on table public.site_settings to authenticated;
grant all on table public.site_settings to service_role;

alter table public.site_settings enable row level security;

drop policy if exists "Public read site settings" on public.site_settings;
create policy "Public read site settings"
  on public.site_settings for select
  using (true);

drop policy if exists "Admin update site settings" on public.site_settings;
create policy "Admin update site settings"
  on public.site_settings for update
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');
