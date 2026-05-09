create table if not exists public.members (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  date_of_birth date not null,
  role text not null check (role in ('Member', 'Administrator', 'Class Facilitator', 'Follow-up Team')),
  class_name text,
  created_at timestamptz not null default now()
);

create table if not exists public.attendance (
  id bigint generated always as identity primary key,
  service text not null check (service in ('service1', 'service2')),
  member_id uuid not null references public.members(id) on delete cascade,
  status text not null check (status in ('Present', 'Absent')),
  updated_at timestamptz not null default now(),
  unique (service, member_id)
);

alter table public.members enable row level security;
alter table public.attendance enable row level security;

drop policy if exists "allow all members" on public.members;
create policy "allow all members"
  on public.members
  for all
  using (true)
  with check (true);

drop policy if exists "allow all attendance" on public.attendance;
create policy "allow all attendance"
  on public.attendance
  for all
  using (true)
  with check (true);
