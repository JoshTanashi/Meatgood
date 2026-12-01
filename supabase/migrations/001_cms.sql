-- Meat Good staff-editable content: weekly flyers, store hours, WhatsApp number.
-- Run once in the Supabase SQL editor (or `supabase db push`).
-- Public visitors can read; only signed-in staff can write.

create table if not exists public.specials (
  id bigint generated always as identity primary key,
  store_id text not null check (store_id in ('ga-rankuwa', 'cosmo-city')),
  title text not null default 'Weekly specials',
  valid_until date,
  image_path text not null,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.store_hours (
  id bigint generated always as identity primary key,
  store_id text not null check (store_id in ('ga-rankuwa', 'cosmo-city')),
  label text not null,
  hours text not null,
  sort int not null default 0
);

create table if not exists public.site_settings (
  id int primary key default 1 check (id = 1),
  whatsapp text
);
insert into public.site_settings (id) values (1) on conflict do nothing;

alter table public.specials enable row level security;
alter table public.store_hours enable row level security;
alter table public.site_settings enable row level security;

create policy "public read published specials" on public.specials for select using (published or auth.role() = 'authenticated');
create policy "staff write specials" on public.specials for all to authenticated using (true) with check (true);
create policy "public read hours" on public.store_hours for select using (true);
create policy "staff write hours" on public.store_hours for all to authenticated using (true) with check (true);
create policy "public read settings" on public.site_settings for select using (true);
create policy "staff write settings" on public.site_settings for all to authenticated using (true) with check (true);

-- Public bucket for flyer images (max 5 MB, images only).
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('flyers', 'flyers', true, 5242880, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do nothing;

create policy "staff upload flyers" on storage.objects for insert to authenticated with check (bucket_id = 'flyers');
create policy "staff update flyers" on storage.objects for update to authenticated using (bucket_id = 'flyers');
create policy "staff delete flyers" on storage.objects for delete to authenticated using (bucket_id = 'flyers');

-- IMPORTANT: in Authentication > Providers > Email, turn OFF "Allow new users to sign up",
-- then create each staff login under Authentication > Users > Add user.
