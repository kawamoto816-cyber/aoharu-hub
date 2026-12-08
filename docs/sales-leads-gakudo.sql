-- 民間の学童・放課後の教室（gakudo）を見込み先リストに入れられるようにする（Supabase SQL Editor で実行）。
-- 2026-12-09。これを実行してから、Vercel の環境変数 SALES_HARVEST_GAKUDO=1 を入れると、学童を拾いはじめる。
-- 実行しないあいだは、いままでどおり（学童は拾わない）。

alter table public.sales_leads drop constraint if exists sales_leads_pattern_key_check;
alter table public.sales_leads add constraint sales_leads_pattern_key_check
  check (pattern_key in ('club','juku','school_support','high_school','gakudo'));
