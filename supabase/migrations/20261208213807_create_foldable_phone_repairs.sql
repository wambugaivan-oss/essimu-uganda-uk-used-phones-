-- ESSIMU Uganda: isolated Supabase catalogue for foldable phone repairs.
create table if not exists public.foldable_phone_repairs (
 id uuid primary key default gen_random_uuid(),
 brand text not null check (brand in ('Samsung','Google Pixel','iPhone')),
 series text not null,
 form_factor text not null check (form_factor in ('Fold','Flip')),
 model text not null,
 repair_type text not null default 'Screen replacement',
 part_name text not null default 'Display assembly',
 part_grade text not null,
 price_ugx integer not null check (price_ugx > 0),
 duration text,
 slug text not null unique,
 short_description text not null,
 service_description text not null,
 included_work text[] not null default '{}',
 common_symptoms text[] not null default '{}',
 meta_title text not null,
 meta_description text not null,
 active boolean not null default true,
 indexable boolean not null default true,
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);
alter table public.foldable_phone_repairs enable row level security;
grant select on public.foldable_phone_repairs to anon, authenticated;
drop policy if exists "Public can read active foldable repair listings" on public.foldable_phone_repairs;
create policy "Public can read active foldable repair listings" on public.foldable_phone_repairs for select to anon, authenticated using (active = true);
create index if not exists foldable_phone_repairs_brand_model_idx on public.foldable_phone_repairs(brand,form_factor,model);
create index if not exists foldable_phone_repairs_active_idx on public.foldable_phone_repairs(active,indexable);

insert into public.foldable_phone_repairs
(brand,series,form_factor,model,repair_type,part_name,part_grade,price_ugx,slug,short_description,service_description,included_work,common_symptoms,meta_title,meta_description)
values
('Samsung','Galaxy Z','Flip','Samsung Galaxy Z Flip 2','Screen replacement','Display assembly','Original AMOLED',450000,'samsung-galaxy-z-flip-2-screen-replacement','Original AMOLED screen replacement for Samsung Galaxy Z Flip 2. Listed price: UGX 450,000.','The Samsung Galaxy Z Flip 2 original AMOLED screen replacement listing covers the display assembly for this specific Flip generation. The listed price is UGX 450,000; confirm the exact unit and part availability with ESSIMU before visiting.',ARRAY['Model and display condition check before repair','Confirm the correct compatible display assembly','Display and touch-function checks after fitting'],ARRAY['Cracked or damaged display','Lines, flickering or display discoloration','Black or blank screen','Touch response problems'],'Samsung Galaxy Z Flip 2 Original AMOLED Screen Replacement in Kampala | ESSIMU Uganda','Samsung Galaxy Z Flip 2 original AMOLED screen replacement in Kampala, Uganda. Listed price UGX 450,000. Confirm part availability and book with ESSIMU Uganda.'),
('Samsung','Galaxy Z','Flip','Samsung Galaxy Z Flip 3','Screen replacement','Display assembly','Original AMOLED',550000,'samsung-galaxy-z-flip-3-screen-replacement','Original AMOLED screen replacement for Samsung Galaxy Z Flip 3. Listed price: UGX 550,000.','The Samsung Galaxy Z Flip 3 original AMOLED screen replacement listing is specific to the Z Flip 3. The listed price is UGX 550,000. ESSIMU can confirm the display assembly and inspect the phone before repair.',ARRAY['Model and display condition check before repair','Confirm the correct compatible display assembly','Display and touch-function checks after fitting'],ARRAY['Cracked or damaged display','Lines, flickering or display discoloration','Black or blank screen','Touch response problems'],'Samsung Galaxy Z Flip 3 Original AMOLED Screen Replacement in Kampala | ESSIMU Uganda','Samsung Galaxy Z Flip 3 original AMOLED screen replacement in Kampala, Uganda. Listed price UGX 550,000. Confirm part availability and book with ESSIMU Uganda.'),
('Samsung','Galaxy Z','Flip','Samsung Galaxy Z Flip 4','Screen replacement','Display assembly','Original AMOLED',650000,'samsung-galaxy-z-flip-4-screen-replacement','Original AMOLED screen replacement for Samsung Galaxy Z Flip 4. Listed price: UGX 650,000.','The Samsung Galaxy Z Flip 4 original AMOLED screen replacement listing is for the Z Flip 4 display assembly. The listed price is UGX 650,000; contact ESSIMU to confirm current part availability and arrange an inspection.',ARRAY['Model and display condition check before repair','Confirm the correct compatible display assembly','Display and touch-function checks after fitting'],ARRAY['Cracked or damaged display','Lines, flickering or display discoloration','Black or blank screen','Touch response problems'],'Samsung Galaxy Z Flip 4 Original AMOLED Screen Replacement in Kampala | ESSIMU Uganda','Samsung Galaxy Z Flip 4 original AMOLED screen replacement in Kampala, Uganda. Listed price UGX 650,000. Confirm part availability and book with ESSIMU Uganda.'),
('Samsung','Galaxy Z','Flip','Samsung Galaxy Z Flip 5','Screen replacement','Display assembly','Original AMOLED',680000,'samsung-galaxy-z-flip-5-screen-replacement','Original AMOLED screen replacement for Samsung Galaxy Z Flip 5. Listed price: UGX 680,000.','The Samsung Galaxy Z Flip 5 original AMOLED screen replacement listing is model-specific to the Z Flip 5. The listed price is UGX 680,000. Confirm the exact repair requirement and part availability with ESSIMU before booking.',ARRAY['Model and display condition check before repair','Confirm the correct compatible display assembly','Display and touch-function checks after fitting'],ARRAY['Cracked or damaged display','Lines, flickering or display discoloration','Black or blank screen','Touch response problems'],'Samsung Galaxy Z Flip 5 Original AMOLED Screen Replacement in Kampala | ESSIMU Uganda','Samsung Galaxy Z Flip 5 original AMOLED screen replacement in Kampala, Uganda. Listed price UGX 680,000. Confirm part availability and book with ESSIMU Uganda.'),
('Samsung','Galaxy Z','Flip','Samsung Galaxy Z Flip 6','Screen replacement','Display assembly','Original AMOLED',750000,'samsung-galaxy-z-flip-6-screen-replacement','Original AMOLED screen replacement for Samsung Galaxy Z Flip 6. Listed price: UGX 750,000.','The Samsung Galaxy Z Flip 6 original AMOLED screen replacement listing covers the Z Flip 6 display assembly. The listed price is UGX 750,000; ESSIMU will confirm the phone condition and compatible part before fitting.',ARRAY['Model and display condition check before repair','Confirm the correct compatible display assembly','Display and touch-function checks after fitting'],ARRAY['Cracked or damaged display','Lines, flickering or display discoloration','Black or blank screen','Touch response problems'],'Samsung Galaxy Z Flip 6 Original AMOLED Screen Replacement in Kampala | ESSIMU Uganda','Samsung Galaxy Z Flip 6 original AMOLED screen replacement in Kampala, Uganda. Listed price UGX 750,000. Confirm part availability and book with ESSIMU Uganda.'),
('Samsung','Galaxy Z','Flip','Samsung Galaxy Z Flip 7','Screen replacement','Display assembly','Original AMOLED',1050000,'samsung-galaxy-z-flip-7-screen-replacement','Original AMOLED screen replacement for Samsung Galaxy Z Flip 7. Listed price: UGX 1,050,000.','The Samsung Galaxy Z Flip 7 original AMOLED screen replacement listing is dedicated to the Z Flip 7. The listed price is UGX 1,050,000. Contact ESSIMU to confirm stock, inspect the device and arrange the screen replacement.',ARRAY['Model and display condition check before repair','Confirm the correct compatible display assembly','Display and touch-function checks after fitting'],ARRAY['Cracked or damaged display','Lines, flickering or display discoloration','Black or blank screen','Touch response problems'],'Samsung Galaxy Z Flip 7 Original AMOLED Screen Replacement in Kampala | ESSIMU Uganda','Samsung Galaxy Z Flip 7 original AMOLED screen replacement in Kampala, Uganda. Listed price UGX 1,050,000. Confirm part availability and book with ESSIMU Uganda.')
on conflict (slug) do nothing;
