-- 뽑기 기록 테이블 (익명 사용자는 기록 추가만 가능)
create table if not exists public.pulls (
  id bigint generated always as identity primary key,
  sport_id text not null,
  rarity text not null,
  created_at timestamptz not null default now()
);
alter table public.pulls enable row level security;
create policy "anyone can insert pulls" on public.pulls for insert to anon with check (true);
create policy "anyone can read pulls" on public.pulls for select to anon using (true);
