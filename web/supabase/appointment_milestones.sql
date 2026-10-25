-- Chạy sau pregnancies.sql (hoặc migration riêng trên Supabase SQL Editor)
-- Nếu bảng pregnancies đã tồn tại: ALTER thêm cột trước, rồi tạo bảng mốc.

alter table public.pregnancies
  add column if not exists parity text not null default 'so'
    check (parity in ('so', 'da'));

alter table public.pregnancies
  add column if not exists summary_snapshot jsonb;

alter table public.pregnancies
  add column if not exists scroll_to_index integer not null default 0;

-- Bảng lưu từng mốc khám của thai kỳ
create table if not exists public.appointment_milestones (
  id uuid primary key default uuid_generate_v4(),
  pregnancy_id uuid not null references public.pregnancies(id) on delete cascade,
  week integer not null,
  milestone_key text not null,
  appointment_date date not null,
  title text not null,
  sort_order integer not null default 0,
  is_extra boolean not null default false,
  payload jsonb not null,
  created_at timestamp with time zone default now(),
  unique (pregnancy_id, milestone_key)
);

create index if not exists appointment_milestones_pregnancy_sort
  on public.appointment_milestones (pregnancy_id, sort_order);

-- Index để query nhanh khi gửi mail nhắc lịch
create index if not exists appointment_milestones_appointment_date
  on public.appointment_milestones (appointment_date);

alter table public.appointment_milestones enable row level security;

drop policy if exists "Users manage milestones of own pregnancy"
  on public.appointment_milestones;
