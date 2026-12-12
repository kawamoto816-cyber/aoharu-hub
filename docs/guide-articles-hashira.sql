-- 2026-12-13：/guide に、3つの柱（juku-nashi・manabi-doko・ai-manabi）とコラム（column）の記事を足すため、topic の決まりを広げる。
-- Supabase の SQL Editor で1回実行する（何度実行しても同じ結果）。実行するまでは、この4つの種類の記事は取り込みで失敗する。
alter table public.guide_articles drop constraint if exists guide_articles_topic_check;
alter table public.guide_articles add constraint guide_articles_topic_check
  check (topic in ('shibo-riyusho','shoronbun','mensetsu','nyushi-seido','es','tenshoku','manabinaoshi','katei','juku-nashi','manabi-doko','ai-manabi','column'));
