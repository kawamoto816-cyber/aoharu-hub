-- アオハルスタンプラリー（京都観光の技法）。登録した人のスタンプをアカウントに置く。無料。
-- 1行 = ある人が、ある寺社の、ある現場ミッションに正解した記録。
-- 写真・位置情報・名前は入れない（利用者が撮った写真は端末の中だけ）。
-- 適用：Supabase（aoharu-os）の SQL エディタで実行。何度実行してもよい。
-- 適用するまでは、スタンプは端末の中（localStorage）だけに残る。

create table if not exists kyoto_stamps (
  user_id text not null,
  spot text not null,
  mission text not null,
  at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  primary key (user_id, spot, mission)
);
create index if not exists kyoto_stamps_user_idx on kyoto_stamps (user_id);

alter table public.kyoto_stamps enable row level security;
grant all on table public.kyoto_stamps to service_role;
