-- Jalankan seluruh SQL ini di Supabase Dashboard > SQL Editor.
create extension if not exists pgcrypto;
create table if not exists public.profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 full_name text,
 role text not null default 'guru' check (role in ('admin','guru','bendahara','kepala_sekolah')),
 created_at timestamptz default now()
);
create table if not exists public.students (
 id uuid primary key default gen_random_uuid(), nis text unique not null, nisn text, full_name text not null,
 class_name text not null, gender text, status text default 'Aktif', created_at timestamptz default now()
);
create table if not exists public.classes (
 id uuid primary key default gen_random_uuid(), class_name text unique not null, homeroom_teacher text, created_at timestamptz default now()
);
create table if not exists public.subjects (
 id uuid primary key default gen_random_uuid(), subject_code text, subject_name text unique not null, created_at timestamptz default now()
);
create table if not exists public.payments (
 id uuid primary key default gen_random_uuid(), student_id text not null, payment_type text not null check(payment_type in ('OSIS','SPI','LKS')),
 amount numeric(14,2) not null check(amount >= 0), payment_date date not null, notes text, created_at timestamptz default now()
);
create table if not exists public.savings_transactions (
 id uuid primary key default gen_random_uuid(), student_id text not null,
 transaction_type text not null check(transaction_type in ('Setoran','Penarikan')),
 amount numeric(14,2) not null check(amount > 0), transaction_date date not null, notes text, created_at timestamptz default now()
);
create table if not exists public.grades (
 id uuid primary key default gen_random_uuid(), student_id text not null, subject text not null,
 semester text not null, academic_year text not null, knowledge_score numeric(5,2),
 skill_score numeric(5,2), final_score numeric(5,2), created_at timestamptz default now()
);
create table if not exists public.school_settings (
 id int primary key default 1, school_name text default 'SMP Negeri 2 Mijen',
 academic_year text default '2026/2027', semester text default '1'
);
insert into public.school_settings(id) values(1) on conflict do nothing;

create or replace function public.current_role()
returns text language sql stable security definer set search_path=public
as $$ select role from public.profiles where id=auth.uid() $$;

alter table public.profiles enable row level security;
alter table public.students enable row level security;
alter table public.classes enable row level security;
alter table public.subjects enable row level security;
alter table public.payments enable row level security;
alter table public.savings_transactions enable row level security;
alter table public.grades enable row level security;
alter table public.school_settings enable row level security;

-- Profiles: pengguna dapat membaca profil sendiri; admin mengelola profil melalui backend tepercaya.
create policy "profile read self" on public.profiles for select to authenticated using (id=auth.uid() or public.current_role()='admin');
-- Data sekolah: pengguna login dapat membaca; penulisan sesuai peran.
create policy "students read" on public.students for select to authenticated using (true);
create policy "students admin write" on public.students for all to authenticated using (public.current_role()='admin') with check (public.current_role()='admin');
create policy "classes read" on public.classes for select to authenticated using (true);
create policy "classes admin write" on public.classes for all to authenticated using (public.current_role()='admin') with check (public.current_role()='admin');
create policy "subjects read" on public.subjects for select to authenticated using (true);
create policy "subjects admin write" on public.subjects for all to authenticated using (public.current_role()='admin') with check (public.current_role()='admin');
create policy "payments read" on public.payments for select to authenticated using (public.current_role() in ('admin','bendahara','kepala_sekolah'));
create policy "payments write" on public.payments for all to authenticated using (public.current_role() in ('admin','bendahara')) with check (public.current_role() in ('admin','bendahara'));
create policy "savings read" on public.savings_transactions for select to authenticated using (public.current_role() in ('admin','bendahara','kepala_sekolah'));
create policy "savings write" on public.savings_transactions for all to authenticated using (public.current_role() in ('admin','bendahara')) with check (public.current_role() in ('admin','bendahara'));
create policy "grades read" on public.grades for select to authenticated using (public.current_role() in ('admin','guru','kepala_sekolah'));
create policy "grades teacher write" on public.grades for all to authenticated using (public.current_role() in ('admin','guru')) with check (public.current_role() in ('admin','guru'));
create policy "settings read" on public.school_settings for select to authenticated using (true);
create policy "settings admin write" on public.school_settings for all to authenticated using (public.current_role()='admin') with check (public.current_role()='admin');

-- Buat admin pertama:
-- 1) Buat user melalui Authentication > Users > Add user.
-- 2) Salin UUID user, lalu jalankan:
-- insert into public.profiles(id,full_name,role) values('UUID-USER','Administrator','admin');
-- PENTING: Jangan pernah menaruh SUPABASE_SERVICE_ROLE_KEY di kode browser atau repository publik.
