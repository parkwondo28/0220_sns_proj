-- Supabase Next.js 퀵스타트 데모용 instruments 테이블
-- 참고: https://supabase.com/docs/guides/getting-started/quickstarts/nextjs

-- 테이블 생성
create table if not exists public.instruments (
  id bigint primary key generated always as identity,
  name text not null
);

-- 샘플 데이터 삽입
insert into public.instruments (name)
values
  ('violin'),
  ('viola'),
  ('cello');

-- RLS 활성화
alter table public.instruments enable row level security;

-- anon 역할: 공개 읽기 허용 (퀵스타트 예시와 동일)
create policy "public can read instruments"
  on public.instruments
  for select
  to anon
  using (true);
