-- アオハルパスポートの「見守る大人に見せるリンク」の鍵（2026-11-29）。
--   station_shares … 1人に1つのトークン。/station/staff/view/[token] を開く鍵になる。
-- マイページの「保護者と共有」（parent_shares。受験書類の進み具合）とは別の鍵にする。
-- 先生に学習の記録のリンクを渡しても、受験書類のページは開けないようにするため。
-- 本人以外の個人情報は持たせない。作り直すと同じ行を上書きし、前のトークンはその瞬間に無効になる。
-- 適用：Supabase（aoharu-os）の SQL エディタで実行。何度実行してもよい。

create table if not exists station_shares (
  user_id text primary key,
  token text not null unique,
  created_at timestamptz not null default now()
);

alter table public.station_shares enable row level security;
grant all on table public.station_shares to service_role;
