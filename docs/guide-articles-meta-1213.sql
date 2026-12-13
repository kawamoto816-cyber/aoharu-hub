-- 2026-12-13：表示は多いのにクリックが少ない3記事の、タイトルと説明文（検索結果に出る文）を直す。本文は変えない。
-- 根拠：Search Console（直近90日）で表示の多い検索語。
--   面接の呼び方：「御校」2,347・「御校とは」1,189・「貴学」577・「貴学とは」444（いずれも10位前後）→ 冒頭を「御校・貴学とは？」に
--   志願票：「志願票とは」861・「入学志願票とは」400・「志願書とは」359（4位前後でクリック率1%前後）→ 答えをタイトルに出す
--   佛教大学：「佛教大学 公募推薦」1,104（9.8位）・「〜 志望理由書」93（3.0位）・「〜 出願書類」「〜 評定平均」→ 出願書類・評定の条件を足す
-- Supabase の SQL Editor で1回実行する（何度実行しても同じ結果）。updated_at は本文を変えていないので触らない。
-- 注意：同じ記事を Google ドライブから取り込み直すと、ドライブ側のタイトル・説明文に戻る。

update public.guide_articles set
  title = '御校・貴学とは？読み方と違い｜大学の面接・志望理由書ではどっち？御学・本学も1表で',
  description = '御校（おんこう）は高校・専門学校など「学校」に、貴学（きがく）は大学に使う言い方です。大学の志望理由書では「貴学」、面接では「貴学」か大学名が無難。「御学」が聞き取りにくい理由、貴校・本学との違い、言い間違えた時の直し方も表で整理しました。'
where slug = 'mensetsu-daigaku-yobikata-kigaku';

update public.guide_articles set
  title = '志願票とは？願書の本体のこと｜入学志願票・志願書の違いと書く項目・記入見本・注意7つ',
  description = '志願票（入学志願票・志願書）とは、願書の中で氏名・志望学部学科・出身高校などを書いて大学に出す書類です。志願票・志願書・願書は同じものか、書く項目の一覧、欄ごとの記入見本、紙とWeb出願の違い、記入の注意7つを表で整理しました。'
where slug = 'nyugaku-shiganhyo-kakikata';

update public.guide_articles set
  title = '佛教大学 公募推薦2027｜出願書類・志望理由書300字の例文・評定の条件・日程と出願方法',
  description = '佛教大学の公募推薦（学校推薦型選抜・公募制）は、推薦書・調査書を郵送し、志望理由書はUCAROで200字以上〜300字程度を入力します。要項の出願資格に評定平均の数値条件の記載はありません。出願の手順、宛名ラベル、300字の例文、日程・判定方式・検定料を表で整理しました。'
where slug = 'bukkyo-daigaku-kobo-suisen-shorui';

select slug, title, char_length(description) as desc_len from public.guide_articles
where slug in ('mensetsu-daigaku-yobikata-kigaku','nyugaku-shiganhyo-kakikata','bukkyo-daigaku-kobo-suisen-shorui');
