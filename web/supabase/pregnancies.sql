-- Thai kỳ theo số điện thoại (không dùng Supabase Auth / Google).
-- Chạy file này trước, rồi appointment_milestones.sql.
-- RLS bật và không có policy cho anon: chỉ server (service_role) đọc/ghi.

create extension if not exists "uuid-ossp";

create table if not exists public.pregnancies (
  id uuid primary key default uuid_generate_v4(),
  phone text not null,
  edd date not null,
  pregnancy_type text check (
    pregnancy_type in ('single', 'DCDA', 'MCDA', 'MCMA')
  ) default 'single',
  parity text not null default 'so' check (parity in ('so', 'da')),
  summary_snapshot jsonb,
  scroll_to_index integer not null default 0,
  created_at timestamp with time zone default now()
);

-- Bản cũ dùng user_id + Google. Câu dưới an toàn nếu chạy lại trên project trống hoặc schema cũ.
alter table public.pregnancies add column if not exists phone text;

drop policy if exists "Users can manage their own pregnancy" on public.pregnancies;

do $$
begin
  if to_regclass('public.appointment_milestones') is not null then
    execute 'drop policy if exists "Users manage milestones of own pregnancy" on public.appointment_milestones';
  end if;
end $$;

alter table public.pregnancies drop constraint if exists pregnancies_user_id_fkey;
drop index if exists public.one_pregnancy_per_user;
alter table public.pregnancies drop column if exists user_id;
alter table public.pregnancies drop column if exists email;

create unique index if not exists one_pregnancy_per_phone
  on public.pregnancies (phone);

alter table public.pregnancies enable row level security;
