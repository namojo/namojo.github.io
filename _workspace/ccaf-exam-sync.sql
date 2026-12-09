-- /ccaf-exam 기기 간 동기화 (Supabase SQL Editor에서 한 번 실행)
-- 페이지는 동기화 코드의 SHA-256 해시만 키로 보내고, 별표·푼 기록(JSON)만 저장한다.
-- anon은 테이블에 직접 접근할 수 없고(RLS on, 정책 없음) 아래 두 함수로만 읽고 쓴다.
-- ⚠ 일부만 선택해 실행하지 말고 전체를 한 번에 실행할 것(다시 실행해도 안전).

create table if not exists public.ccaf_progress (
  key_hash   text primary key check (key_hash ~ '^[0-9a-f]{64}$'),
  data       jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.ccaf_progress enable row level security;
revoke all on public.ccaf_progress from anon, authenticated;

create or replace function public.ccaf_get(p_key text)
returns jsonb
language sql
security definer
set search_path = public
stable
as $$
  select data from public.ccaf_progress where key_hash = p_key;
$$;

create or replace function public.ccaf_put(p_key text, p_data jsonb)
returns timestamptz
language plpgsql
security definer
set search_path = public
as $$
declare t timestamptz := now();
begin
  if p_key !~ '^[0-9a-f]{64}$' then raise exception 'bad key'; end if;
  if octet_length(p_data::text) > 32768 then raise exception 'payload too large'; end if;
  insert into public.ccaf_progress (key_hash, data, updated_at)
  values (p_key, p_data, t)
  on conflict (key_hash) do update set data = excluded.data, updated_at = t;
  return t;
end;
$$;

revoke all on function public.ccaf_get(text) from public;
revoke all on function public.ccaf_put(text, jsonb) from public;
grant execute on function public.ccaf_get(text) to anon;
grant execute on function public.ccaf_put(text, jsonb) to anon;

-- 확인: 두 줄(ccaf_get, ccaf_put)이 나오면 완료
select proname from pg_proc where proname in ('ccaf_get', 'ccaf_put');
