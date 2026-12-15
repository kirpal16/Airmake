-- Run once on existing Supabase projects to add product range columns.
alter table public.products
  add column if not exists hp_min numeric,
  add column if not exists hp_max numeric,
  add column if not exists pressure_bar_min numeric,
  add column if not exists pressure_bar_max numeric,
  add column if not exists cfm_min numeric,
  add column if not exists cfm_max numeric;

comment on column public.products.hp_min is 'Minimum motor power (HP)';
comment on column public.products.hp_max is 'Maximum motor power (HP)';
comment on column public.products.pressure_bar_min is 'Minimum working pressure (Bar)';
comment on column public.products.pressure_bar_max is 'Maximum working pressure (Bar)';
comment on column public.products.cfm_min is 'Minimum air delivery (CFM)';
comment on column public.products.cfm_max is 'Maximum air delivery (CFM)';
