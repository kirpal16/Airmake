-- Airmake — Supabase schema (PostgreSQL + RLS + Storage + Seed)
-- Fresh project: run this once.
-- Existing project: do not re-run this file; use the patch SQL files instead.

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- Categories
-- ---------------------------------------------------------------------------
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text,
  meta_title text,
  meta_description text,
  seo_keywords text,
  image_url text,
  sort_order int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Subcategories
-- ---------------------------------------------------------------------------
create table if not exists public.subcategories (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.categories(id) on delete restrict,
  name text not null,
  slug text not null,
  description text,
  meta_title text,
  meta_description text,
  seo_keywords text,
  sort_order int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (category_id, slug)
);

create index if not exists subcategories_category_id_idx on public.subcategories(category_id);

-- ---------------------------------------------------------------------------
-- Products
-- ---------------------------------------------------------------------------
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  category_id uuid not null references public.categories(id) on delete restrict,
  subcategory_id uuid references public.subcategories(id) on delete set null,
  oil_free boolean not null default false,
  hp_min numeric,
  hp_max numeric,
  pressure_bar_min numeric,
  pressure_bar_max numeric,
  cfm_min numeric,
  cfm_max numeric,
  short_description text,
  full_description text,
  specs jsonb not null default '{}'::jsonb,
  features text[] not null default '{}',
  image_url text,
  image_path text,
  gallery_urls jsonb not null default '[]'::jsonb,
  datasheet_url text,
  datasheet_path text,
  is_featured boolean not null default false,
  is_active boolean not null default true,
  meta_title text,
  meta_description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists products_category_id_idx on public.products(category_id);
create index if not exists products_subcategory_id_idx on public.products(subcategory_id);
create index if not exists products_is_active_idx on public.products(is_active);

create or replace function public.validate_product_subcategory()
returns trigger
language plpgsql
as $$
begin
  if new.subcategory_id is not null then
    if not exists (
      select 1 from public.subcategories s
      where s.id = new.subcategory_id and s.category_id = new.category_id
    ) then
      raise exception 'subcategory_id must belong to category_id';
    end if;
  end if;
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_validate_product_subcategory on public.products;
create trigger trg_validate_product_subcategory
before insert or update on public.products
for each row execute function public.validate_product_subcategory();

create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_categories_updated on public.categories;
create trigger trg_categories_updated
before update on public.categories
for each row execute function public.touch_updated_at();

drop trigger if exists trg_subcategories_updated on public.subcategories;
create trigger trg_subcategories_updated
before update on public.subcategories
for each row execute function public.touch_updated_at();

-- ---------------------------------------------------------------------------
-- Contact inquiries
-- ---------------------------------------------------------------------------
create table if not exists public.contact_inquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  company_name text,
  email text not null,
  phone text,
  inquiry_type text not null default 'General Inquiry',
  product_interest text,
  message text,
  status text not null default 'New',
  admin_notes text,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Jobs & careers
-- ---------------------------------------------------------------------------
create table if not exists public.job_postings (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  department text,
  location text,
  employment_type text,
  experience text,
  description text,
  requirements text[] not null default '{}',
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.career_applications (
  id uuid primary key default gen_random_uuid(),
  job_id uuid references public.job_postings(id) on delete set null,
  full_name text not null,
  email text not null,
  phone text,
  experience_years numeric,
  current_company text,
  cover_letter text,
  resume_path text,
  status text not null default 'New',
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Dealers
-- ---------------------------------------------------------------------------
create table if not exists public.dealers (
  id uuid primary key default gen_random_uuid(),
  company_name text not null,
  contact_person text,
  email text,
  phone text,
  city text,
  state text,
  country text default 'India',
  pincode text,
  address text,
  services text[] not null default '{}',
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.dealer_applications (
  id uuid primary key default gen_random_uuid(),
  company_name text not null,
  contact_person text,
  email text not null,
  phone text,
  city text,
  state text,
  years_in_business numeric,
  message text,
  status text not null default 'Pending',
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Service requests
-- ---------------------------------------------------------------------------
create table if not exists public.service_requests (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  company_name text,
  email text not null,
  phone text,
  compressor_model text,
  serial_number text,
  service_type text,
  issue_description text,
  status text not null default 'Open',
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Site settings (maintenance mode)
-- ---------------------------------------------------------------------------
create table if not exists public.site_settings (
  id smallint primary key default 1 check (id = 1),
  maintenance_mode boolean not null default false,
  updated_at timestamptz not null default now()
);

insert into public.site_settings (id, maintenance_mode)
values (1, false)
on conflict (id) do nothing;

-- ---------------------------------------------------------------------------
-- Table privileges (required in addition to RLS)
-- ---------------------------------------------------------------------------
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

-- ---------------------------------------------------------------------------
-- RLS
-- ---------------------------------------------------------------------------
alter table public.categories enable row level security;
alter table public.subcategories enable row level security;
alter table public.products enable row level security;
alter table public.contact_inquiries enable row level security;
alter table public.job_postings enable row level security;
alter table public.career_applications enable row level security;
alter table public.dealers enable row level security;
alter table public.dealer_applications enable row level security;
alter table public.service_requests enable row level security;
alter table public.site_settings enable row level security;

-- Public read active taxonomy + products + jobs + dealers
drop policy if exists "Public read active categories" on public.categories;
create policy "Public read active categories"
  on public.categories for select
  using (is_active = true);

drop policy if exists "Public read active subcategories" on public.subcategories;
create policy "Public read active subcategories"
  on public.subcategories for select
  using (
    is_active = true
    and exists (
      select 1 from public.categories c
      where c.id = category_id and c.is_active = true
    )
  );

drop policy if exists "Public read active products" on public.products;
create policy "Public read active products"
  on public.products for select
  using (
    is_active = true
    and exists (
      select 1 from public.categories c
      where c.id = category_id and c.is_active = true
    )
  );

drop policy if exists "Public read active jobs" on public.job_postings;
create policy "Public read active jobs"
  on public.job_postings for select
  using (is_active = true);

drop policy if exists "Public read active dealers" on public.dealers;
create policy "Public read active dealers"
  on public.dealers for select
  using (is_active = true);

drop policy if exists "Public read site settings" on public.site_settings;
create policy "Public read site settings"
  on public.site_settings for select
  using (true);

-- Public inserts
drop policy if exists "Public insert contact" on public.contact_inquiries;
create policy "Public insert contact"
  on public.contact_inquiries for insert
  with check (true);

drop policy if exists "Public insert career applications" on public.career_applications;
create policy "Public insert career applications"
  on public.career_applications for insert
  with check (true);

drop policy if exists "Public insert dealer applications" on public.dealer_applications;
create policy "Public insert dealer applications"
  on public.dealer_applications for insert
  with check (true);

drop policy if exists "Public insert service requests" on public.service_requests;
create policy "Public insert service requests"
  on public.service_requests for insert
  with check (true);

-- Authenticated admin full access
drop policy if exists "Admin all categories" on public.categories;
create policy "Admin all categories"
  on public.categories for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

drop policy if exists "Admin all subcategories" on public.subcategories;
create policy "Admin all subcategories"
  on public.subcategories for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

drop policy if exists "Admin all products" on public.products;
create policy "Admin all products"
  on public.products for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

drop policy if exists "Admin all contacts" on public.contact_inquiries;
create policy "Admin all contacts"
  on public.contact_inquiries for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

drop policy if exists "Admin all jobs" on public.job_postings;
create policy "Admin all jobs"
  on public.job_postings for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

drop policy if exists "Admin all career applications" on public.career_applications;
create policy "Admin all career applications"
  on public.career_applications for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

drop policy if exists "Admin all dealers" on public.dealers;
create policy "Admin all dealers"
  on public.dealers for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

drop policy if exists "Admin all dealer applications" on public.dealer_applications;
create policy "Admin all dealer applications"
  on public.dealer_applications for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

drop policy if exists "Admin all service requests" on public.service_requests;
create policy "Admin all service requests"
  on public.service_requests for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

drop policy if exists "Admin update site settings" on public.site_settings;
create policy "Admin update site settings"
  on public.site_settings for update
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

-- ---------------------------------------------------------------------------
-- Storage buckets
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values
  ('product-media', 'product-media', true),
  ('datasheets', 'datasheets', true),
  ('resumes', 'resumes', false)
on conflict (id) do nothing;

-- product-media
drop policy if exists "Public read product-media" on storage.objects;
create policy "Public read product-media"
  on storage.objects for select
  using (bucket_id = 'product-media');

drop policy if exists "Admin insert product-media" on storage.objects;
create policy "Admin insert product-media"
  on storage.objects for insert
  with check (bucket_id = 'product-media' and auth.role() = 'authenticated');

drop policy if exists "Admin update product-media" on storage.objects;
create policy "Admin update product-media"
  on storage.objects for update
  using (bucket_id = 'product-media' and auth.role() = 'authenticated');

drop policy if exists "Admin delete product-media" on storage.objects;
create policy "Admin delete product-media"
  on storage.objects for delete
  using (bucket_id = 'product-media' and auth.role() = 'authenticated');

-- datasheets
drop policy if exists "Public read datasheets" on storage.objects;
create policy "Public read datasheets"
  on storage.objects for select
  using (bucket_id = 'datasheets');

drop policy if exists "Admin insert datasheets" on storage.objects;
create policy "Admin insert datasheets"
  on storage.objects for insert
  with check (bucket_id = 'datasheets' and auth.role() = 'authenticated');

drop policy if exists "Admin update datasheets" on storage.objects;
create policy "Admin update datasheets"
  on storage.objects for update
  using (bucket_id = 'datasheets' and auth.role() = 'authenticated');

drop policy if exists "Admin delete datasheets" on storage.objects;
create policy "Admin delete datasheets"
  on storage.objects for delete
  using (bucket_id = 'datasheets' and auth.role() = 'authenticated');

-- resumes (private)
drop policy if exists "Public insert resumes" on storage.objects;
create policy "Public insert resumes"
  on storage.objects for insert
  with check (bucket_id = 'resumes');

drop policy if exists "Admin select resumes" on storage.objects;
create policy "Admin select resumes"
  on storage.objects for select
  using (bucket_id = 'resumes' and auth.role() = 'authenticated');

drop policy if exists "Admin delete resumes" on storage.objects;
create policy "Admin delete resumes"
  on storage.objects for delete
  using (bucket_id = 'resumes' and auth.role() = 'authenticated');

-- ---------------------------------------------------------------------------
-- Seed: categories + subcategories + products + jobs + dealers
-- ---------------------------------------------------------------------------
do $$
declare
  c1 uuid; c2 uuid; c3 uuid; c4 uuid; c5 uuid; c6 uuid;
  s_vsd uuid; s_fixed uuid; s_two uuid; s_ofscrew uuid; s_booster uuid; s_ref uuid; s_lube uuid;
begin
  if exists (select 1 from public.categories limit 1) then
    return;
  end if;

  insert into public.categories (id, name, slug, description, meta_title, meta_description, seo_keywords, sort_order)
  values
    (gen_random_uuid(), 'Rotary Screw Compressors', 'rotary-screw-compressors',
     'Energy-efficient rotary screw air compressors engineered in Ahmedabad for continuous industrial duty across Gujarat and India. Fixed speed and VSD options for factories, CNC shops, and process plants.',
     'Screw Air Compressors in Ahmedabad | Airmake',
     'Buy rotary screw air compressors in Ahmedabad from Airmake. Fixed speed & VSD models for Gujarat and India industries.',
     'screw air compressor Ahmedabad, rotary screw air compressor Gujarat, VSD screw compressor India', 1)
  returning id into c1;

  insert into public.categories (id, name, slug, description, meta_title, meta_description, seo_keywords, sort_order)
  values
    (gen_random_uuid(), 'Reciprocating / Piston Compressors', 'reciprocating-piston-compressors',
     'Robust reciprocating piston air compressors for workshops, garages, and intermittent industrial applications across Ahmedabad and Gujarat.',
     'Reciprocating Piston Air Compressors Ahmedabad | Airmake',
     'Single and two-stage piston air compressors from Airmake, Ahmedabad.',
     'reciprocating air compressor Ahmedabad, piston compressor Gujarat', 2)
  returning id into c2;

  insert into public.categories (id, name, slug, description, meta_title, meta_description, seo_keywords, sort_order)
  values
    (gen_random_uuid(), 'Oil-Free Compressors', 'oil-free-compressors',
     'Oil-free air compressors for pharmaceuticals, food & beverage, and critical processes requiring clean ISO 8573-1 focused air quality.',
     'Oil Free Air Compressors in Ahmedabad | Airmake',
     'Oil-free screw, scroll and piston compressors from Airmake Ahmedabad for clean air applications in India.',
     'oil free air compressor Ahmedabad, oil free screw compressor Gujarat', 3)
  returning id into c3;

  insert into public.categories (id, name, slug, description, meta_title, meta_description, seo_keywords, sort_order)
  values
    (gen_random_uuid(), 'High-Pressure & Centrifugal', 'high-pressure-centrifugal',
     'High-pressure boosters, centrifugal, and PET high-pressure solutions for specialty industrial air needs in India.',
     'High Pressure Air Compressors Ahmedabad | Airmake',
     'High-pressure and centrifugal air compressor solutions from Airmake, Gujarat.',
     'high pressure air compressor Ahmedabad, centrifugal compressor India', 4)
  returning id into c4;

  insert into public.categories (id, name, slug, description, meta_title, meta_description, seo_keywords, sort_order)
  values
    (gen_random_uuid(), 'Air Dryers & Line Filters', 'air-dryers-line-filters',
     'Refrigerated and desiccant dryers, line filters, and air receivers for dry, clean compressed air systems in Ahmedabad plants.',
     'Air Dryers & Line Filters Ahmedabad | Airmake',
     'Industrial air dryers and line filters from Airmake Ahmedabad.',
     'air dryer Ahmedabad, refrigerated air dryer Gujarat, line filter India', 5)
  returning id into c5;

  insert into public.categories (id, name, slug, description, meta_title, meta_description, seo_keywords, sort_order)
  values
    (gen_random_uuid(), 'Genuine Spare Parts & Lubricants', 'spare-parts-lubricants',
     'Genuine filters, separators, lubricants, service kits and consumables for Airmake compressors across Gujarat and India.',
     'Air Compressor Spare Parts Ahmedabad | Airmake',
     'OEM spare parts and lubricants for industrial air compressors from Airmake Ahmedabad.',
     'air compressor spare parts Ahmedabad, compressor lubricants Gujarat', 6)
  returning id into c6;

  -- Subcategories
  insert into public.subcategories (id, category_id, name, slug, description, meta_title, meta_description, seo_keywords, sort_order)
  values
    (gen_random_uuid(), c1, 'Fixed Speed', 'fixed-speed', 'Fixed speed rotary screw compressors for stable base-load duty.', 'Fixed Speed Screw Air Compressor Ahmedabad | Airmake', 'Fixed speed rotary screw compressors from Airmake Ahmedabad.', 'fixed speed screw compressor Ahmedabad', 1)
  returning id into s_fixed;

  insert into public.subcategories (id, category_id, name, slug, description, meta_title, meta_description, seo_keywords, sort_order)
  values
    (gen_random_uuid(), c1, 'VSD / Variable Speed', 'vsd-variable-speed', 'VSD screw compressors that cut energy use on variable demand.', 'VSD Screw Air Compressor Ahmedabad | Airmake', 'Variable speed drive screw compressors for energy savings in Gujarat industries.', 'VSD screw air compressor Ahmedabad, variable speed compressor Gujarat', 2)
  returning id into s_vsd;

  insert into public.subcategories (category_id, name, slug, description, meta_title, meta_description, sort_order) values
    (c1, 'Belt Drive', 'belt-drive', 'Belt-driven screw packages for flexible maintenance.', 'Belt Drive Screw Compressor Ahmedabad | Airmake', 'Belt drive rotary screw compressors from Airmake.', 3),
    (c1, 'Direct Drive', 'direct-drive', 'Direct-drive screw compressors for high efficiency.', 'Direct Drive Screw Compressor Gujarat | Airmake', 'Direct drive screw air compressors by Airmake.', 4);

  insert into public.subcategories (id, category_id, name, slug, description, meta_title, meta_description, sort_order)
  values
    (gen_random_uuid(), c2, 'Two Stage', 'two-stage', 'Two-stage piston compressors for higher pressures.', 'Two Stage Piston Air Compressor Ahmedabad | Airmake', 'Two-stage reciprocating compressors from Airmake.', 2)
  returning id into s_two;

  insert into public.subcategories (category_id, name, slug, description, meta_title, meta_description, sort_order) values
    (c2, 'Single Stage', 'single-stage', 'Single-stage piston compressors for general workshop use.', 'Single Stage Piston Compressor Ahmedabad | Airmake', 'Single-stage reciprocating air compressors.', 1),
    (c2, 'Oil-Lubricated Piston', 'oil-lubricated-piston', 'Oil-lubricated piston units for durability.', 'Oil Lubricated Piston Compressor Gujarat | Airmake', 'Oil-lubricated piston compressors from Airmake.', 3);

  insert into public.subcategories (id, category_id, name, slug, description, meta_title, meta_description, sort_order)
  values
    (gen_random_uuid(), c3, 'Oil-Free Screw', 'oil-free-screw', 'Oil-free screw for critical clean-air processes.', 'Oil Free Screw Compressor Ahmedabad | Airmake', 'Oil-free screw air compressors for pharma and F&B.', 1)
  returning id into s_ofscrew;

  insert into public.subcategories (category_id, name, slug, description, meta_title, meta_description, sort_order) values
    (c3, 'Oil-Free Scroll', 'oil-free-scroll', 'Quiet oil-free scroll compressors.', 'Oil Free Scroll Compressor India | Airmake', 'Oil-free scroll compressors from Airmake.', 2),
    (c3, 'Oil-Free Piston', 'oil-free-piston', 'Oil-free piston for lab and light industrial use.', 'Oil Free Piston Compressor Gujarat | Airmake', 'Oil-free piston compressors by Airmake.', 3);

  insert into public.subcategories (id, category_id, name, slug, description, meta_title, meta_description, sort_order)
  values
    (gen_random_uuid(), c4, 'High-Pressure Booster', 'high-pressure-booster', 'Boosters for elevated discharge pressures.', 'High Pressure Booster Compressor Ahmedabad | Airmake', 'High-pressure booster compressors from Airmake.', 1)
  returning id into s_booster;

  insert into public.subcategories (category_id, name, slug, description, meta_title, meta_description, sort_order) values
    (c4, 'Centrifugal', 'centrifugal', 'Centrifugal solutions for large flow.', 'Centrifugal Air Compressor India | Airmake', 'Centrifugal compressor solutions by Airmake.', 2),
    (c4, 'PET High Pressure', 'pet-high-pressure', 'PET bottle blowing high-pressure packages.', 'PET High Pressure Compressor Ahmedabad | Airmake', 'PET high-pressure air compressors.', 3);

  insert into public.subcategories (id, category_id, name, slug, description, meta_title, meta_description, sort_order)
  values
    (gen_random_uuid(), c5, 'Refrigerated Dryer', 'refrigerated-dryer', 'Refrigerated dryers for general plant air.', 'Refrigerated Air Dryer Ahmedabad | Airmake', 'Industrial refrigerated air dryers from Airmake Ahmedabad.', 1)
  returning id into s_ref;

  insert into public.subcategories (category_id, name, slug, description, meta_title, meta_description, sort_order) values
    (c5, 'Desiccant Dryer', 'desiccant-dryer', 'Desiccant dryers for low dew points.', 'Desiccant Air Dryer Gujarat | Airmake', 'Desiccant air dryers by Airmake.', 2),
    (c5, 'Line Filters', 'line-filters', 'Coalescing and particulate line filters.', 'Compressed Air Line Filters Ahmedabad | Airmake', 'Line filters for compressed air systems.', 3),
    (c5, 'Air Receivers', 'air-receivers', 'Air receiver tanks for system buffering.', 'Air Receiver Tank Ahmedabad | Airmake', 'Air receivers from Airmake.', 4);

  insert into public.subcategories (id, category_id, name, slug, description, meta_title, meta_description, sort_order)
  values
    (gen_random_uuid(), c6, 'Lubricants', 'lubricants', 'Compressor oils and lubricants.', 'Air Compressor Lubricants Ahmedabad | Airmake', 'Genuine compressor lubricants from Airmake.', 2)
  returning id into s_lube;

  insert into public.subcategories (category_id, name, slug, description, meta_title, meta_description, sort_order) values
    (c6, 'Filters & Separators', 'filters-separators', 'Oil separators and air filters.', 'Compressor Filters Ahmedabad | Airmake', 'Filters and separators for Airmake compressors.', 1),
    (c6, 'Service Kits', 'service-kits', 'Scheduled maintenance kits.', 'Compressor Service Kits Gujarat | Airmake', 'Service kits for Airmake compressors.', 3),
    (c6, 'Consumables', 'consumables', 'Belts, seals and routine consumables.', 'Compressor Consumables India | Airmake', 'Compressor consumables from Airmake.', 4);

  -- Products
  insert into public.products (
    name, slug, category_id, subcategory_id, oil_free, short_description, full_description,
    specs, features, is_featured, is_active, meta_title, meta_description, image_url
  ) values
  (
    'AM-Screw VSD 30',
    'am-screw-vsd-30',
    c1, s_vsd, false,
    '30 HP VSD rotary screw air compressor for energy-efficient plant air in Ahmedabad industries.',
    'The AM-Screw VSD 30 delivers variable-speed performance for fluctuating demand, reducing energy costs for CNC, packaging, and manufacturing facilities across Gujarat and India.',
    '{"Power (HP/kW)":"30 HP / 22 kW","Working Pressure (Bar/PSI)":"7–10 Bar / 100–145 PSI","Air Delivery (CFM)":"120 CFM","Motor Type":"IE3 VSD","Cooling Type":"Air-cooled","Noise Level dB(A)":"68","Dimensions":"1600 x 900 x 1400 mm"}'::jsonb,
    array['VSD energy savings','IE3 motor','Integrated cooler','Easy service access'],
    true, true,
    'AM-Screw VSD 30 | Screw Air Compressor Ahmedabad | Airmake',
    '30 HP VSD screw air compressor from Airmake Ahmedabad. Request a quote for Gujarat & India delivery.',
    'https://images.unsplash.com/photo-1581092918056-0c4c3faad2ba?w=1200&q=80'
  ),
  (
    'AM-Screw FS 20',
    'am-screw-fs-20',
    c1, s_fixed, false,
    '20 HP fixed-speed rotary screw compressor for continuous base-load duty.',
    'Reliable fixed-speed screw package designed for stable industrial demand with low maintenance and high uptime.',
    '{"Power (HP/kW)":"20 HP / 15 kW","Working Pressure (Bar/PSI)":"8 Bar / 116 PSI","Air Delivery (CFM)":"78 CFM","Motor Type":"IE3 Induction","Cooling Type":"Air-cooled","Noise Level dB(A)":"70","Dimensions":"1450 x 850 x 1300 mm"}'::jsonb,
    array['Stable base load','Compact footprint','Heavy-duty airend'],
    true, true,
    'AM-Screw FS 20 | Fixed Speed Screw Compressor | Airmake',
    '20 HP fixed speed screw air compressor manufactured for Ahmedabad and India markets.',
    'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=1200&q=80'
  ),
  (
    'AM-Piston TS 7.5',
    'am-piston-ts-75',
    c2, s_two, false,
    '7.5 HP two-stage reciprocating compressor for workshops and fabrication units.',
    'Two-stage piston design for higher pressure with durable cast components — ideal for automotive and fabrication shops in Gujarat.',
    '{"Power (HP/kW)":"7.5 HP / 5.5 kW","Working Pressure (Bar/PSI)":"12 Bar / 175 PSI","Air Delivery (CFM)":"24 CFM","Motor Type":"Induction","Cooling Type":"Air-cooled","Noise Level dB(A)":"78","Dimensions":"1200 x 500 x 950 mm"}'::jsonb,
    array['Two-stage compression','Cast iron pump','Tank mounted'],
    false, true,
    'AM-Piston TS 7.5 | Two Stage Compressor Ahmedabad | Airmake',
    'Two-stage piston air compressor from Airmake Ahmedabad.',
    'https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?w=1200&q=80'
  ),
  (
    'AM-OilFree Screw 15',
    'am-oilfree-screw-15',
    c3, s_ofscrew, true,
    '15 HP oil-free screw compressor for pharma and food-grade air.',
    'Designed for contamination-sensitive processes requiring oil-free compressed air with strong local service support in Ahmedabad.',
    '{"Power (HP/kW)":"15 HP / 11 kW","Working Pressure (Bar/PSI)":"7–8 Bar","Air Delivery (CFM)":"55 CFM","Motor Type":"IE3","Cooling Type":"Air-cooled","Noise Level dB(A)":"69","Dimensions":"1500 x 880 x 1350 mm"}'::jsonb,
    array['Oil-free airend','Clean process air','Low vibration'],
    true, true,
    'AM-OilFree Screw 15 | Oil Free Compressor Ahmedabad | Airmake',
    'Oil-free screw air compressor for pharma & F&B from Airmake Ahmedabad.',
    'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1200&q=80'
  ),
  (
    'AM-Booster HP 10',
    'am-booster-hp-10',
    c4, s_booster, false,
    'High-pressure booster for PET and specialty applications.',
    'Boost plant air to elevated pressures for PET blowing and specialty processes with Airmake engineering support.',
    '{"Power (HP/kW)":"10 HP / 7.5 kW","Working Pressure (Bar/PSI)":"40 Bar","Air Delivery (CFM)":"35 CFM","Motor Type":"IE3","Cooling Type":"Air-cooled","Noise Level dB(A)":"76","Dimensions":"1100 x 700 x 1200 mm"}'::jsonb,
    array['High discharge pressure','Compact booster skid','Industrial duty valves'],
    false, true,
    'AM-Booster HP 10 | High Pressure Compressor | Airmake',
    'High-pressure booster compressor from Airmake Gujarat.',
    'https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?w=1200&q=80'
  ),
  (
    'AM-Dry RFD 100',
    'am-dry-rfd-100',
    c5, s_ref, false,
    'Refrigerated air dryer for 100 CFM systems.',
    'Keep compressed air dry and protect tools, CNC machines, and pneumatic lines with Airmake refrigerated dryers.',
    '{"Power (HP/kW)":"1.5 kW","Working Pressure (Bar/PSI)":"16 Bar max","Air Delivery (CFM)":"100 CFM","Motor Type":"—","Cooling Type":"Refrigerated","Noise Level dB(A)":"62","Dimensions":"800 x 600 x 900 mm"}'::jsonb,
    array['Stable dew point','Low pressure drop','Easy drain'],
    false, true,
    'AM-Dry RFD 100 | Refrigerated Air Dryer Ahmedabad | Airmake',
    'Industrial refrigerated air dryer from Airmake Ahmedabad.',
    'https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?w=1200&q=80'
  ),
  (
    'AM-Lube Syn 46',
    'am-lube-syn-46',
    c6, s_lube, false,
    'Synthetic compressor lubricant ISO VG 46 for screw compressors.',
    'Genuine synthetic lubricant formulated for rotary screw airends — available with Airmake spare parts support in Ahmedabad.',
    '{"Power (HP/kW)":"—","Working Pressure (Bar/PSI)":"—","Air Delivery (CFM)":"—","Motor Type":"—","Cooling Type":"—","Noise Level dB(A)":"—","Dimensions":"20 L pack"}'::jsonb,
    array['Extended drain interval','Thermal stability','OEM recommended'],
    false, true,
    'AM-Lube Syn 46 | Compressor Lubricant Ahmedabad | Airmake',
    'Synthetic air compressor lubricant from Airmake Ahmedabad.',
    'https://images.unsplash.com/photo-1581092918056-0c4c3faad2ba?w=800&q=80'
  );

end $$;

insert into public.job_postings (title, slug, department, location, employment_type, experience, description, requirements, is_active)
values
(
  'Sales Executive — Industrial Compressors',
  'sales-executive-industrial-compressors',
  'Sales',
  'Ahmedabad, Gujarat',
  'Full-time',
  '2–5 years',
  'Drive B2B sales of Airmake air compressors and dryers across Gujarat. Engage OEMs, factories, and dealers.',
  array['B2B industrial sales experience','Strong communication in Gujarati/Hindi/English','Willingness to travel in Gujarat'],
  true
),
(
  'Service Engineer — Air Compressors',
  'service-engineer-air-compressors',
  'Service',
  'Ahmedabad / Field',
  'Full-time',
  '1–4 years',
  'Install, commission, and maintain screw and piston compressors. Support AMC customers across Ahmedabad and nearby districts.',
  array['Diploma/BE in Mechanical or Electrical','Hands-on compressor or rotating equipment experience','Valid two-wheeler license'],
  true
),
(
  'Production Supervisor',
  'production-supervisor',
  'Manufacturing',
  'Ahmedabad',
  'Full-time',
  '3–7 years',
  'Supervise assembly and testing of compressor packages at our Ahmedabad facility. Uphold quality and ISO process discipline.',
  array['Experience in capital equipment assembly','Team leadership','Quality documentation familiarity'],
  true
)
on conflict (slug) do update
set
  location = excluded.location,
  description = excluded.description;

insert into public.dealers (company_name, contact_person, email, phone, city, state, country, pincode, address, services, is_active)
select v.company_name, v.contact_person, v.email, v.phone, v.city, v.state, v.country, v.pincode, v.address, v.services, v.is_active
from (
  values
    ('Gujarat Pneumatics Traders', 'R. Patel', 'gujarat.pneumatics@example.com', '9876500001', 'Ahmedabad', 'Gujarat', 'India', '380015', 'Vatva GIDC, Ahmedabad', array['Sales','Spares','Service'], true),
    ('Saurashtra Air Systems', 'K. Mehta', 'saurashtra.air@example.com', '9876500002', 'Rajkot', 'Gujarat', 'India', '360002', 'Metoda GIDC, Rajkot', array['Sales','Service'], true),
    ('West India Compressors', 'A. Shah', 'westindia@example.com', '9876500003', 'Surat', 'Gujarat', 'India', '395003', 'Sachin GIDC, Surat', array['Sales','Spares'], true),
    ('North Gujarat Industrial Supply', 'M. Joshi', 'ngis@example.com', '9876500004', 'Mehsana', 'Gujarat', 'India', '384002', 'GIDC Mehsana', array['Sales','Spares','Service'], true)
) as v(company_name, contact_person, email, phone, city, state, country, pincode, address, services, is_active)
where not exists (
  select 1 from public.dealers d where d.company_name = v.company_name
);
