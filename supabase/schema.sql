create extension if not exists pgcrypto;

do $$
declare
  admin_email text := 'admin@admin.com';
  admin_password text := '1234';
  admin_user_id uuid;
begin
  select id
  into admin_user_id
  from auth.users
  where email = admin_email
  limit 1;

  if admin_user_id is null then
    admin_user_id := gen_random_uuid();

    insert into auth.users (
      instance_id,
      id,
      aud,
      role,
      email,
      encrypted_password,
      email_confirmed_at,
      raw_app_meta_data,
      raw_user_meta_data,
      created_at,
      updated_at
    )
    values (
      '00000000-0000-0000-0000-000000000000',
      admin_user_id,
      'authenticated',
      'authenticated',
      admin_email,
      crypt(admin_password, gen_salt('bf')),
      now(),
      '{"provider":"email","providers":["email"],"role":"admin"}'::jsonb,
      '{"name":"Administrador"}'::jsonb,
      now(),
      now()
    );
  else
    update auth.users
    set
      encrypted_password = coalesce(encrypted_password, crypt(admin_password, gen_salt('bf'))),
      email_confirmed_at = coalesce(email_confirmed_at, now()),
      raw_app_meta_data =
        coalesce(raw_app_meta_data, '{}'::jsonb)
        || '{"provider":"email","providers":["email"],"role":"admin"}'::jsonb,
      updated_at = now()
    where id = admin_user_id;
  end if;

  if not exists (
    select 1
    from auth.identities
    where user_id = admin_user_id
      and provider = 'email'
  ) then
    insert into auth.identities (
      id,
      user_id,
      provider_id,
      identity_data,
      provider,
      last_sign_in_at,
      created_at,
      updated_at
    )
    values (
      gen_random_uuid(),
      admin_user_id,
      admin_email,
      jsonb_build_object(
        'sub', admin_user_id::text,
        'email', admin_email,
        'email_verified', true,
        'phone_verified', false
      ),
      'email',
      now(),
      now(),
      now()
    );
  end if;
end $$;

create or replace function public.is_admin()
returns boolean
language sql
stable
as $$
  select coalesce(auth.jwt() -> 'app_metadata' ->> 'role', '') = 'admin';
$$;

create table if not exists public.landing_sections (
  section_key text primary key,
  content jsonb not null,
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users(id)
);

create table if not exists public.appointments (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  customer_email text not null,
  customer_phone text not null,
  service_id text not null,
  service_name text not null,
  barber_id text,
  barber_name text,
  appointment_date date not null,
  appointment_time time not null,
  notes text,
  status text not null default 'solicitada'
    check (status in ('solicitada', 'confirmada', 'completada', 'cancelada')),
  created_at timestamptz not null default now()
);

alter table public.appointments
  add column if not exists customer_name text,
  add column if not exists customer_email text,
  add column if not exists customer_phone text,
  add column if not exists service_id text,
  add column if not exists service_name text,
  add column if not exists barber_id text,
  add column if not exists barber_name text,
  add column if not exists appointment_date date,
  add column if not exists appointment_time time,
  add column if not exists notes text,
  add column if not exists status text default 'solicitada',
  add column if not exists created_at timestamptz default now();

update public.appointments
set
  customer_name = coalesce(nullif(trim(customer_name), ''), 'Cliente sin nombre'),
  customer_email = coalesce(nullif(trim(customer_email), ''), 'pendiente@example.com'),
  customer_phone = coalesce(nullif(trim(customer_phone), ''), 'Pendiente'),
  service_id = coalesce(nullif(trim(service_id), ''), 'pendiente'),
  service_name = coalesce(nullif(trim(service_name), ''), 'Servicio pendiente'),
  appointment_date = coalesce(appointment_date, current_date),
  appointment_time = coalesce(appointment_time, time '09:00'),
  status = case
    when status in ('solicitada', 'confirmada', 'completada', 'cancelada') then status
    else 'solicitada'
  end,
  created_at = coalesce(created_at, now());

alter table public.appointments
  alter column customer_name set not null,
  alter column customer_email set not null,
  alter column customer_phone set not null,
  alter column service_id set not null,
  alter column service_name set not null,
  alter column appointment_date set not null,
  alter column appointment_time set not null,
  alter column status set not null,
  alter column status set default 'solicitada',
  alter column created_at set not null,
  alter column created_at set default now();

do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'appointments_status_check'
      and conrelid = 'public.appointments'::regclass
  ) then
    alter table public.appointments
      add constraint appointments_status_check
      check (status in ('solicitada', 'confirmada', 'completada', 'cancelada'));
  end if;
end $$;

alter table public.landing_sections enable row level security;
alter table public.appointments enable row level security;

drop policy if exists "Public can read landing sections" on public.landing_sections;
create policy "Public can read landing sections"
on public.landing_sections
for select
to anon, authenticated
using (true);

drop policy if exists "Admins can manage landing sections" on public.landing_sections;
create policy "Admins can manage landing sections"
on public.landing_sections
for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

drop policy if exists "Clients can request appointments" on public.appointments;
create policy "Clients can request appointments"
on public.appointments
for insert
to anon, authenticated
with check (
  length(trim(customer_name)) > 1
  and customer_email ~* '^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$'
  and length(trim(customer_phone)) > 5
  and appointment_date >= current_date
);

drop policy if exists "Admins can manage appointments" on public.appointments;
create policy "Admins can manage appointments"
on public.appointments
for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

create index if not exists appointments_created_at_idx on public.appointments (created_at desc);
create index if not exists appointments_date_time_idx on public.appointments (appointment_date, appointment_time);
