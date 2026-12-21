-- 이력서·자소서 클라우드 저장 테이블 (사용자 1명당 1행)
-- Supabase 대시보드 > SQL Editor 에 붙여 넣어 실행하세요.
create table if not exists public.resume_data (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- 본인 행만 읽고 쓸 수 있도록 RLS 로 보호합니다. (anon 키가 공개돼도 안전)
alter table public.resume_data enable row level security;

drop policy if exists "own select" on public.resume_data;
drop policy if exists "own insert" on public.resume_data;
drop policy if exists "own update" on public.resume_data;
drop policy if exists "own delete" on public.resume_data;

create policy "own select" on public.resume_data for select to authenticated
  using ((select auth.uid()) = user_id);
create policy "own insert" on public.resume_data for insert to authenticated
  with check ((select auth.uid()) = user_id);
create policy "own update" on public.resume_data for update to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "own delete" on public.resume_data for delete to authenticated
  using ((select auth.uid()) = user_id);
