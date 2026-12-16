// 公立高校入試の県別ガイド（2026-12-16 戦略キュー S31）。
// 決まり：各教育委員会の令和9年度入学者選抜の実施要綱・要項（公式）を開いて、確かめた項目だけを書く。
// 確かめられなかった項目は書かない（checkedNote に「未確認」と残す）。出典と確かめた日を必ず入れる。

export interface KokoGuideRow {
  label: string;
  value: string;
}

export interface KokoGuide {
  /** URL に使う id（例：tokyo） */
  id: string;
  pref: string;
  /** 過去問チャレンジ（lib/koko）の univ 名。同じ名前の問題を下に並べる */
  kokoUniv: string;
  year: string;
  lead: string;
  schedule: KokoGuideRow[];
  exam: KokoGuideRow[];
  report: KokoGuideRow[];
  notes: string[];
  /** 確かめられなかった・読んでいない項目 */
  unchecked: string[];
  sources: { label: string; url: string }[];
  /** 確かめた日 YYYY-MM-DD */
  checked: string;
}

export const KOKO_GUIDES: KokoGuide[] = [
  {
    id: "tokyo",
    pref: "東京都",
    kokoUniv: "東京都立高校",
    year: "令和9年度（2027年4月入学）",
    lead: "都立高校（全日制）の令和9年度入学者選抜の日程と、学力検査・調査書・英語スピーキングテストの点の扱いを、東京都教育委員会の実施要綱から整理しました。学校ごとの細かい扱い（傾斜配点など）は、要綱の別表で各校を確かめてください。",
    schedule: [
      { label: "推薦に基づく選抜", value: "検査日 2027年1月26日（火）・27日（水）／合格発表 2月2日（火）" },
      { label: "第一次募集・分割前期募集 出願", value: "入力 2026年12月18日（金）〜2027年2月4日（木）午後5時／書類 1月29日（金）〜2月4日（木）必着" },
      { label: "第一次募集・分割前期募集 学力検査", value: "2027年2月21日（日）" },
      { label: "第一次募集・分割前期募集 合格発表", value: "2027年3月1日（月）" },
      { label: "分割後期募集・第二次募集 学力検査", value: "2027年3月9日（火）／合格発表 3月12日（金）" },
    ],
    exam: [
      { label: "教科（第一次・分割前期）", value: "国語・数学・英語・社会・理科の5教科（芸術・体育の学科は国語・数学・英語の3教科）" },
      { label: "時間と点", value: "各教科50分・100点（英語ははじめの約10分がリスニング）" },
      { label: "時間割", value: "国語 9:00〜9:50／数学 10:10〜11:00／英語 11:20〜12:10／社会 13:10〜14:00／理科 14:20〜15:10" },
      { label: "第二次・分割後期", value: "国語・数学・英語の3教科" },
    ],
    report: [
      { label: "学力検査と調査書の比率", value: "原則 7：3（芸術・体育の学科は 6：4。第二次は原則 6：4）" },
      { label: "調査書の評定の数え方", value: "学力検査をする教科は評定×1、学力検査をしない教科は評定×2" },
      { label: "合計", value: "学力検査の得点と調査書点で1000点" },
      { label: "英語スピーキングテスト（ESAT-J）", value: "A 20点・B 16点・C 12点・D 8点・E 4点・F 0点を加え、総合得点は1020点満点（英語の学力検査をする学校で使う。第二次では使わない）" },
    ],
    notes: [
      "7：3 と 10：0 の両方で計算して高いほうを使う学校や、傾斜配点の学校があります。どの学校かは、実施要綱の別表で確かめてください。",
      "出願はインターネットでの入力と、書類の提出の2つです。日付と時刻は、かならず東京都教育委員会の最新の資料で確かめてください。",
    ],
    unchecked: ["学校ごとの傾斜配点・10：0の対象校（実施要綱の別表4）は、このページでは確かめていません。", "追検査の日程は、このページでは確かめていません。"],
    sources: [
      { label: "東京都教育委員会「令和9年度東京都立高等学校入学者選抜実施要綱・同細目について」（2026年9月17日）", url: "https://www.kyoiku.metro.tokyo.lg.jp/information/press/2026/09/2026091703" },
      { label: "東京都教育委員会「東京都立高等学校入学者選抜実施要綱（令和9年度）」PDF", url: "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/20260916_r9_01" },
      { label: "東京都教育委員会「令和9年度東京都立高等学校入学者選抜の日程について」", url: "https://www.kyoiku.metro.tokyo.lg.jp/ja/admission/high_school/exam/nyuusenn_9_20260528" },
    ],
    checked: "2026-12-16",
  },
];

export const findKokoGuide = (id: string) => KOKO_GUIDES.find((g) => g.id === id);
